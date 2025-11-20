import app from "./Utils/app.js";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import db from "./Models/db.js";
import express from "express";
import inventoryRoutes from './Routes/inventoryRoutes.js';
import db_init from "./Models/auth.Model.js";

dotenv.config({ 
  path:[ 
    './.env.dev',
    './.env.test',
    './.env.staging',
    './.env.production',
  ]
});

// ✅ JSON middleware (must come before routes)
app.use(express.json());

// ✅ Apply rate limiter if needed
// Example: limit each IP to 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

// ✅ Mount inventory routes
app.use("/api/inventory", inventoryRoutes);

// Test root route
app.get('/', (req, res) => {
  res.send('🚀 Server is running and MySQL is connected ✅');
});

// Serve static files
app.use(express.static("public"));

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ✅ Start server after DB connection
try {
  const conn = await db.getConnection();
  conn.release();
  await db_init();
  console.log("✅ MySQL Database Connected Successfully");

  // PORT from .env or default
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });

} catch (err) {
  console.error("❌ MySQL Connection Failed:", err);
  process.exit(1); // Stop server if DB fails
}
