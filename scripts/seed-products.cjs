require("dotenv").config({
  path: "./artifacts/api-server/.env",
});

const { Client } = require("pg");

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function seed() {
  await client.connect();

  await client.query(`
    INSERT INTO products (
      name,
      description,
      price,
      original_price,
      category,
      subcategory,
      images,
      stock,
      rating,
      review_count,
      featured,
      tags
    )
    VALUES
    (
      'Royal Velvet Chesterfield Sofa',
      'Elegant handcrafted Chesterfield sofa upholstered in premium velvet with deep button tufting and luxurious comfort.',
      98500,
      120000,
      'furniture',
      'sofas',
      '["https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e"]',
      6,
      4.9,
      42,
      true,
      '["sofa","velvet","luxury"]'
    ),

    (
      'Scandinavian Oak Lounge Sofa',
      'Minimalist Scandinavian sofa crafted with solid oak frame and premium fabric upholstery.',
      82500,
      98000,
      'furniture',
      'sofas',
      '["https://images.unsplash.com/photo-1555041469-a586c61ea9bc"]',
      8,
      4.8,
      37,
      true,
      '["sofa","oak","modern"]'
    ),

    (
      'Italian Leather Sectional Sofa',
      'Premium Italian leather sectional sofa designed for spacious luxury living rooms.',
      135000,
      160000,
      'furniture',
      'sofas',
      '["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"]',
      4,
      5.0,
      29,
      true,
      '["sofa","leather","sectional"]'
    ),

    (
      'Heritage Walnut Frame Sofa',
      'Handcrafted walnut wood frame sofa featuring timeless design and superior comfort.',
      89900,
      108000,
      'furniture',
      'sofas',
      '["https://images.unsplash.com/photo-1549187774-b4e9b0445b41"]',
      7,
      4.8,
      33,
      true,
      '["sofa","walnut","premium"]'
    );
  `);

  console.log("Products seeded successfully!");

  await client.end();
}

seed().catch(console.error);