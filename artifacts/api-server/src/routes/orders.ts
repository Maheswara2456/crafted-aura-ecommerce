import { Router } from "express";
import { db, ordersTable, orderItemsTable, cartTable, productsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAuth, requireAdmin } from "../lib/auth.js";

const router = Router();

function formatProduct(p: any) {
  return {
    id: p.id, name: p.name, description: p.description,
    price: parseFloat(p.price), originalPrice: p.originalPrice ? parseFloat(p.originalPrice) : null,
    category: p.category, subcategory: p.subcategory ?? null,
    images: p.images ?? [], stock: p.stock,
    rating: parseFloat(p.rating ?? "0"), reviewCount: p.reviewCount,
    featured: p.featured, tags: p.tags ?? [],
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  };
}

async function buildOrder(order: any) {
  const rawItems = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
  const items = [];
  for (const item of rawItems) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId)).limit(1);
    items.push({ id: item.id, productId: item.productId, quantity: item.quantity, price: parseFloat(item.price), product: formatProduct(product!) });
  }
  return {
    id: order.id, userId: order.userId, status: order.status,
    total: parseFloat(order.total), shippingAddress: order.shippingAddress,
    items,
    createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
    updatedAt: order.updatedAt instanceof Date ? order.updatedAt.toISOString() : order.updatedAt,
  };
}

// GET /api/orders — user's orders
router.get("/", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const orders = await db.select().from(ordersTable).where(eq(ordersTable.userId, userId)).orderBy(ordersTable.createdAt);
  res.json(await Promise.all(orders.map(buildOrder)));
});

// POST /api/orders — place order from cart
router.post("/", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const { shippingAddress } = req.body;
  if (!shippingAddress) { res.status(400).json({ error: "shippingAddress required" }); return; }
  const cartItems = await db.select().from(cartTable).where(eq(cartTable.userId, userId));
  if (cartItems.length === 0) { res.status(400).json({ error: "Cart is empty" }); return; }
  let total = 0;
  const orderItemsData: any[] = [];
  for (const item of cartItems) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId)).limit(1);
    if (!product) continue;
    const price = parseFloat(product.price);
    total += price * item.quantity;
    orderItemsData.push({ productId: item.productId, quantity: item.quantity, price: String(price) });
  }
  const [order] = await db.insert(ordersTable).values({ userId, status: "pending", total: String(total), shippingAddress }).returning();
  await db.insert(orderItemsTable).values(orderItemsData.map(i => ({ ...i, orderId: order.id })));
  await db.delete(cartTable).where(eq(cartTable.userId, userId));
  res.status(201).json(await buildOrder(order));
});

// POST /api/orders/buy-now
router.post("/buy-now", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;

  const {
    productId,
    quantity,
    shippingAddress,
  } = req.body;

  if (!productId || !quantity || !shippingAddress) {
    res.status(400).json({
      error: "productId, quantity and shippingAddress required",
    });
    return;
  }

  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, productId))
    .limit(1);

  if (!product) {
    res.status(404).json({
      error: "Product not found",
    });
    return;
  }

  const total = parseFloat(product.price) * quantity;

  const [order] = await db
    .insert(ordersTable)
    .values({
      userId,
      status: "pending",
      total: String(total),
      shippingAddress,
    })
    .returning();

  await db.insert(orderItemsTable).values({
    orderId: order.id,
    productId,
    quantity,
    price: String(product.price),
  });

  res.status(201).json(await buildOrder(order));
});

// GET /api/orders/admin — all orders (admin)
router.get("/admin", requireAdmin, async (_req, res) => {
  const orders = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
  res.json(await Promise.all(orders.map(buildOrder)));
});

// GET /api/orders/:id — single order
router.get("/:id", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const idParam = Array.isArray(req.params.id)
  ? req.params.id[0]
  : req.params.id;

const id = parseInt(idParam, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const where = (req as any).user.role === "admin"
    ? eq(ordersTable.id, id)
    : and(eq(ordersTable.id, id), eq(ordersTable.userId, userId));
  const [order] = await db.select().from(ordersTable).where(where).limit(1);
  if (!order) { res.status(404).json({ error: "Order not found" }); return; }
  res.json(await buildOrder(order));
});

// PATCH /api/orders/:id/status — update status (admin)
router.patch("/:id/status", requireAdmin, async (req, res) => {
  const idParam = Array.isArray(req.params.id)
  ? req.params.id[0]
  : req.params.id;

const id = parseInt(idParam, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const { status } = req.body;
  const [order] = await db.update(ordersTable).set({ status, updatedAt: new Date() }).where(eq(ordersTable.id, id)).returning();
  if (!order) { res.status(404).json({ error: "Order not found" }); return; }
  res.json(await buildOrder(order));
});

export default router;
