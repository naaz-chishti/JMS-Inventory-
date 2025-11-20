// CREATE TABLE users (
//     id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
//     tenant_id INT UNSIGNED NOT NULL, -- it will be a common number for a particular vendor(admin), his staff
//     name VARCHAR(100) NOT NULL,
//     email VARCHAR(150) NOT NULL UNIQUE,
//     password VARCHAR(322) NOT NULL, -- use varchar instead of text (hashed passwords have fixed length)
//     role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
//     auth_token VARCHAR(600) DEFAULT NULL, -- allow null, avoid forcing on registration
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
//     INDEX idx_tenant_id (tenant_id) -- improves queries by tenant
// );

import pool from "./db.js";


export default async function db_init(){
    await pool.execute(`CREATE TABLE IF NOT EXISTS inventory (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    tenant_id INT UNSIGNED NOT NULL,              -- multi-tenant isolation
    name VARCHAR(255) NOT NULL,                   -- item name (e.g., Gold Ring)
    category VARCHAR(100) NOT NULL,               -- e.g., Ring, Necklace
    weight DECIMAL(10,3) NOT NULL,                -- total weight (in grams)
    purity DECIMAL(5,2) NOT NULL,                 -- e.g., 91.6 (22K)
    quantity INT UNSIGNED DEFAULT 1,                       -- total stock quantity
    price DECIMAL(12,2) DEFAULT 0.00,             -- calculated retail price only positive values
    low_stock_threshold INT UNSIGNED DEFAULT 0,            -- low-stock alert limit
    status ENUM('active','sold','damaged','lost') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);`);
}