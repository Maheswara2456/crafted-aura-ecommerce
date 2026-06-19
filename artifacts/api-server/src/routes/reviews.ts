import { Router } from "express";
import { db, reviewsTable, usersTable, productsTable } from "@workspace/db";
import { eq, avg, sql } from "drizzle-orm";
import { requireAuth } from "../lib/auth.js";

const router = Router();

router.get("/:id/reviews", async (req, res) => {
  const productId = parseInt(req.params.id);
  if (isNaN(productId)) { res.status(400).json({ error: "Invalid id" }); return; }
  const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.productId, productId)).orderBy(reviewsTable.createdAt);
  const withNames = await Promise.all(reviews.map(async (r) => {
    const [user] = await db.select({ name: usersTable.name }).from(usersTable).where(eq(usersTable.id, r.userId)).limit(1);
    return { id: r.id, productId: r.productId, userId: r.userId, rating: r.rating, comment: r.comment, userName: user?.name ?? "Anonymous", createdAt: r.createdAt.toISOString() };
  }));
  res.json(withNames);
});

router.post("/:id/reviews", requireAuth, async (req, res) => {
   const productId = parseInt(String(req.params.id));
  if (isNaN(productId)) { res.status(400).json({ error: "Invalid id" }); return; }
  const userId = (req as any).user.id;
  const { rating, comment } = req.body;
  if (!rating || !comment) { res.status(400).json({ error: "rating and comment required" }); return; }

  const [review] = await db.insert(reviewsTable).values({ productId, userId, rating: parseInt(rating), comment }).returning();

  const [{ avgRating, count }] = await db.select({
    avgRating: avg(reviewsTable.rating),
    count: sql<number>`count(*)::int`,
  }).from(reviewsTable).where(eq(reviewsTable.productId, productId));

  await db.update(productsTable).set({
    rating: String(parseFloat(avgRating ?? "0").toFixed(2)),
    reviewCount: count,
  }).where(eq(productsTable.id, productId));

  const [user] = await db.select({ name: usersTable.name }).from(usersTable).where(eq(usersTable.id, userId)).limit(1);
  res.status(201).json({ id: review.id, productId: review.productId, userId: review.userId, rating: review.rating, comment: review.comment, userName: user?.name ?? "Anonymous", createdAt: review.createdAt.toISOString() });
});

export default router;
