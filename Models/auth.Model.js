CREATE TABLE users (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    tenant_id INT UNSIGNED NOT NULL, -- it will be a common number for a particular vendor(admin), his staff
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(322) NOT NULL, -- use varchar instead of text (hashed passwords have fixed length)
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    auth_token VARCHAR(600) DEFAULT NULL, -- allow null, avoid forcing on registration
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tenant_id (tenant_id) -- improves queries by tenant
);
