const express = require("express");
const router = express.Router();
const products = require("../data/products");

// Helper to generate next ID
const getNextId = () =>
  products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

// GET /api/products — get all products (supports ?category= filter)
router.get("/", (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json({ count: filtered.length, products: filtered });
  }

  res.json({ count: products.length, products });
});

// GET /api/products/:id — get a single product by ID
router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

// POST /api/products — create a new product
router.post("/", (req, res) => {
  const { name, category, price, stock, brand } = req.body;

  // Basic validation
  if (!name || !category || !price) {
    return res
      .status(400)
      .json({ error: "name, category, and price are required" });
  }

  const newProduct = {
    id: getNextId(),
    name,
    category,
    price,
    stock: stock || 0,
    brand: brand || "Unknown",
  };

  products.push(newProduct);
  res.status(201).json({ message: "Product created", product: newProduct });
});

// PUT /api/products/:id — update an existing product
router.put("/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const updatedProduct = { ...products[index], ...req.body, id: products[index].id };
  products[index] = updatedProduct;

  res.json({ message: "Product updated", product: updatedProduct });
});

// DELETE /api/products/:id — delete a product
router.delete("/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted[0] });
});

module.exports = router;
