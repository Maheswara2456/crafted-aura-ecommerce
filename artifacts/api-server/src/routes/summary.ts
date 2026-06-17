import { Router } from "express";
import { db, productsTable } from "@workspace/db";
import { sql, avg } from "drizzle-orm";

const router = Router();

const testimonials = [
  { name: "Priya Sharma", location: "Mumbai", rating: 5, comment: "Absolutely stunning craftsmanship. The teak dining table has become the centerpiece of our home. Every guest asks where we got it.", avatar: "PS" },
  { name: "Arjun Mehta", location: "Bangalore", rating: 5, comment: "Ordered the Lounge Armchair and it arrived beautifully packaged. The quality of the fabric and joinery is exceptional — worth every rupee.", avatar: "AM" },
  { name: "Kavita Nair", location: "Delhi", rating: 5, comment: "CraftedAura transformed our living room. The olive linen sofa is exactly as described — plush, elegant, and incredibly comfortable.", avatar: "KN" },
  { name: "Rohit Verma", location: "Pune", rating: 4, comment: "The Terracotta Vase collection is breathtaking. Each piece is unique — you can tell it's truly handcrafted. Delivery was fast too.", avatar: "RV" },
  { name: "Sunita Patel", location: "Chennai", rating: 5, comment: "I've bought from many furniture stores online, but CraftedAura is on another level. The wood grain on my coffee table is beautiful.", avatar: "SP" },
];

router.get("/store", async (_req, res) => {
  const [{ total }] = await db.select({ total: sql<number>`count(*)::int` }).from(productsTable);
  const [{ cats }] = await db.select({ cats: sql<number>`count(distinct category)::int` }).from(productsTable);
  const [{ avgRating }] = await db.select({ avgRating: avg(productsTable.rating) }).from(productsTable);

  res.json({
    totalProducts: total,
    totalCategories: cats,
    avgRating: parseFloat(parseFloat(avgRating ?? "0").toFixed(1)),
    testimonials,
  });
});

export default router;
