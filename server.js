const express = require("express");
const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(express.json()); // parse incoming JSON bodies
app.use(logger);         // log every request

// --- Routes ---
app.use("/api/products", productRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Product Catalog API",
    endpoints: {
      getAllProducts: "GET /api/products",
      filterByCategory: "GET /api/products?category=sneakers",
      getProduct: "GET /api/products/:id",
      createProduct: "POST /api/products",
      updateProduct: "PUT /api/products/:id",
      deleteProduct: "DELETE /api/products/:id",
    },
  });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
