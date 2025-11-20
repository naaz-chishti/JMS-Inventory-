import express from "express";
import {
  createInventory,
  getAllInventory,
  getInventoryById,
  updateInventory,
  deleteInventory,
} from "../Controllers/inventoryController.js";

const router = express.Router();

router.post("/", createInventory);          // POST /api/inventory
router.get("/", getAllInventory);          // GET /api/inventory
router.get("/:id", getInventoryById);      // GET /api/inventory/:id
router.put("/:id", updateInventory);       // PUT /api/inventory/:id
router.delete("/:id", deleteInventory);    // DELETE /api/inventory/:id

export default router;
