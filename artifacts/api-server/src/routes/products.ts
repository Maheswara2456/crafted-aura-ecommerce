import { Router } from "express";
import { db, productsTable } from "@workspace/db";
import { eq, ilike, and, sql, asc, desc } from "drizzle-orm";
import { requireAdmin } from "../lib/auth.js";

const router = Router();

function formatProduct(p: any) {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: parseFloat(p.price),
    originalPrice: p.originalPrice ? parseFloat(p.originalPrice) : null,
    category: p.category,
    subcategory: p.subcategory ?? null,
    images: p.images ?? [],
    stock: p.stock,
    rating: parseFloat(p.rating ?? "0"),
    reviewCount: p.reviewCount,
    featured: p.featured,
    tags: p.tags ?? [],
    createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  };
}
router.get("/", async (req, res) => {
  const {
    category,
    subcategory,
    search,
    sort,
    page = "1",
    limit = "12",
  } = req.query as Record<string, string>;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(48, Math.max(1, Number(limit)));
  const offset = (pageNum - 1) * limitNum;

  const conditions: any[] = [];

  // Category filter
  if (category) {
    conditions.push(eq(productsTable.category, category));
  }

  // Subcategory filter
  if (subcategory) {
    conditions.push(eq(productsTable.subcategory, subcategory));
  }

  // Search filter
  if (search) {
    conditions.push(
      ilike(productsTable.name, `%${search}%`)
    );
  }

  let orderBy: any;

  switch (sort) {
    case "price_asc":
      orderBy = asc(productsTable.price);
      break;

    case "price_desc":
      orderBy = desc(productsTable.price);
      break;

    case "popular":
      orderBy = desc(productsTable.reviewCount);
      break;

    default:
      orderBy = desc(productsTable.createdAt);
      break;
  }

  const where =
    conditions.length > 0
      ? and(...conditions)
      : undefined;

  const [products, [{ count }]] = await Promise.all([
    db
      .select()
      .from(productsTable)
      .where(where)
      .orderBy(orderBy)
      .limit(limitNum)
      .offset(offset),

    db
      .select({
        count: sql<number>`count(*)::int`,
      })
      .from(productsTable)
      .where(where),
  ]);

  res.json({
    products: products.map(formatProduct),
    total: count,
    page: pageNum,
    limit: limitNum,
  });
});

router.get("/featured", async (_req, res) => {
  const products = await db.select().from(productsTable).where(eq(productsTable.featured, true)).orderBy(desc(productsTable.rating)).limit(8);
  res.json(products.map(formatProduct));
});

router.get("/categories", async (_req, res) => {
  const rows = await db.select({
    category: productsTable.category,
    count: sql<number>`count(*)::int`,
    imageUrl: sql<string>`min(cast(${productsTable.images} as text))`,
  }).from(productsTable).groupBy(productsTable.category);

  const categoryImages: Record<string, string> = {
    furniture: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    decor: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
    sofas: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    chairs: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80",
    tables: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    lighting: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80",
    beds: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=400&q=80",
  };

  res.json(rows.map(r => ({
    name: r.category,
    count: r.count,
    imageUrl: categoryImages[r.category.toLowerCase()] ?? "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
  })));
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
  if (!product) { res.status(404).json({ error: "Product not found" }); return; }
  res.json(formatProduct(product));
});

router.post("/", requireAdmin, async (req, res) => {
  const { name, description, price, originalPrice, category, subcategory, images, stock, featured, tags } = req.body;
  if (!name || !description || !price || !category) {
    res.status(400).json({ error: "name, description, price, category are required" });
    return;
  }
  const [product] = await db.insert(productsTable).values({
    name, description, price: String(price),
    originalPrice: originalPrice ? String(originalPrice) : undefined,
    category, subcategory: subcategory ?? null,
    images: images ?? [],
    stock: stock ?? 0,
    featured: featured ?? false,
    tags: tags ?? [],
  }).returning();
  res.status(201).json(formatProduct(product));
});

router.patch("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(String(req.params.id));
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  const updates: any = {};
  const fields = ["name", "description", "price", "originalPrice", "category", "subcategory", "images", "stock", "featured", "tags"];
  for (const f of fields) {
    if (req.body[f] !== undefined) {
      if (f === "price" || f === "originalPrice") updates[f] = String(req.body[f]);
      else updates[f] = req.body[f];
    }
  }
  const [product] = await db.update(productsTable).set(updates).where(eq(productsTable.id, id)).returning();
  if (!product) { res.status(404).json({ error: "Not found" }); return; }
  res.json(formatProduct(product));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(String(req.params.id));
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  await db.delete(productsTable).where(eq(productsTable.id, id));
  res.status(204).send();
});

export default router;
