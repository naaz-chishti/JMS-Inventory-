import db from "../Models/db.js";

// CREATE
export const createInventory = async (req, res) => {
  try {
    const { tenant_id, name, category, weight, purity, quantity, price, low_stock_threshold, status } = req.body;

    const [result] = await db.execute(
      `INSERT INTO inventory (tenant_id, name, category, weight, purity, quantity, price, low_stock_threshold, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [tenant_id, name, category, weight, purity, quantity || 1, price || 0.0, low_stock_threshold || 0, status || "active"]
    );

    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// READ ALL
export const getAllInventory = async (req, res) => {
  try {
    const [rows] = await db.execute(`SELECT * FROM inventory`);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// READ SINGLE
export const getInventoryById = async (req, res) => {
  try {
    const [rows] = await db.execute(`SELECT * FROM inventory WHERE id = ?`, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// UPDATE
export const updateInventory = async (req, res) => {
  try {
    const { tenant_id, name, category, weight, purity, quantity, price, low_stock_threshold, status } = req.body;

    const [result] = await db.execute(
      `UPDATE inventory SET tenant_id=?, name=?, category=?, weight=?, purity=?, quantity=?, price=?, low_stock_threshold=?, status=? WHERE id=?`,
      [tenant_id, name, category, weight, purity, quantity, price, low_stock_threshold, status, req.params.id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, message: "Updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE
export const deleteInventory = async (req, res) => {
  try {
    const [result] = await db.execute(`DELETE FROM inventory WHERE id = ?`, [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
