import { Router } from "express";
import { db, cartTable, productsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { requireAuth } from "../lib/auth.js";

const router = Router();

function formatProduct(p: any) {
  return {
    id: p.id, name: p.name, description: p.description,
    price: parseFloat(p.price),
    originalPrice: p.originalPrice ? parseFloat(p.originalPrice) : null,
    category: p.category, subcategory: p.subcategory ?? null,
    images: p.images ?? [], stock: p.stock,
    rating: parseFloat(p.rating ?? "0"), reviewCount: p.reviewCount,
    featured: p.featured, tags: p.tags ?? [],
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  };
}

async function getCartWithProducts(userId: number) {
  const items = await db.select().from(cartTable).where(eq(cartTable.userId, userId));
  const result = [];
  for (const item of items) {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId)).limit(1);
    if (product) result.push({ id: item.id, productId: item.productId, quantity: item.quantity, product: formatProduct(product) });
  }
  return result;
}

router.get("/", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const items = await getCartWithProducts(userId);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = subtotal > 0 && subtotal < 5000 ? 499 : 0;
  res.json({ items, subtotal, shipping, total: subtotal + shipping });
});

router.post("/", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const { productId, quantity } = req.body;
  if (!productId || !quantity) { res.status(400).json({ error: "productId and quantity required" }); return; }
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, productId)).limit(1);
  if (!product) { res.status(404).json({ error: "Product not found" }); return; }
  const [existing] = await db.select().from(cartTable).where(and(eq(cartTable.userId, userId), eq(cartTable.productId, productId))).limit(1);
  if (existing) {
    const [updated] = await db.update(cartTable).set({ quantity: existing.quantity + quantity }).where(eq(cartTable.id, existing.id)).returning();
    res.status(201).json({ id: updated.id, productId: updated.productId, quantity: updated.quantity, product: formatProduct(product) });
    return;
  }
  const [item] = await db.insert(cartTable).values({ userId, productId, quantity }).returning();
  res.status(201).json({ id: item.id, productId: item.productId, quantity: item.quantity, product: formatProduct(product) });
});

router.patch("/:id", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const idParam = Array.isArray(req.params.id)
  ? req.params.id[0]
  : req.params.id;

const id = parseInt(idParam, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const { quantity } = req.body;
  const [item] = await db.update(cartTable).set({ quantity }).where(and(eq(cartTable.id, id), eq(cartTable.userId, userId))).returning();
  if (!item) { res.status(404).json({ error: "Cart item not found" }); return; }
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId)).limit(1);
  res.json({ id: item.id, productId: item.productId, quantity: item.quantity, product: formatProduct(product!) });
});

router.delete("/:id", requireAuth, async (req, res) => {
  const userId = (req as any).user.id;
  const idParam = Array.isArray(req.params.id)
  ? req.params.id[0]
  : req.params.id;

const id = parseInt(idParam, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  await db.delete(cartTable).where(and(eq(cartTable.id, id), eq(cartTable.userId, userId)));
  res.status(204).send();
});

export default router;
