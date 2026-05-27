-- ═══════════════════════════════════════════════════════════════
--  PawHome – database.sql  (MySQL schema)
--  For use with MySQL/MariaDB.
--  For SQLite: api.php handles schema creation automatically.
--  Run: mysql -u root -p < database.sql
-- ═══════════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS pawhome CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pawhome;

-- ── Users ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    email         VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone         VARCHAR(30)  DEFAULT '',
    city          VARCHAR(80)  DEFAULT '',
    role          ENUM('user','admin') DEFAULT 'user',
    created_at    DATE         DEFAULT (CURDATE())
) ENGINE=InnoDB;

-- Admin seed (password: admin123)
INSERT IGNORE INTO users (name, email, password_hash, phone, city, role)
VALUES ('Admin', 'admin@pawhome.dz', '$2y$10$xzMfIdCzPWVEBQEMiMn6bOZ8nTFMhFR.RDxaEBzN4Rz2pHJKRQZ8S', '+213 555 0000', 'Sétif', 'admin');
-- NOTE: Regenerate the hash with: echo password_hash('admin123', PASSWORD_DEFAULT);

-- ── Animals ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS animals (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(80)  NOT NULL,
    type           ENUM('Cat','Dog','Bird','Rabbit') NOT NULL,
    breed          VARCHAR(80)  NOT NULL,
    gender         ENUM('Male','Female','Unknown') DEFAULT 'Unknown',
    age            TINYINT UNSIGNED DEFAULT 0,
    color          VARCHAR(80)  DEFAULT '',
    weight         DECIMAL(6,2) DEFAULT 0,
    vaccinated     TINYINT(1)   DEFAULT 0,
    health         ENUM('Excellent','Good','Fair') DEFAULT 'Good',
    behavior       ENUM('Calm','Playful','Independent','Shy','Energetic') DEFAULT 'Calm',
    good_with_kids TINYINT(1)   DEFAULT 0,
    city           VARCHAR(80)  NOT NULL,
    owner_name     VARCHAR(100) DEFAULT '',
    owner_phone    VARCHAR(30)  DEFAULT '',
    owner_email    VARCHAR(150) DEFAULT '',
    description    TEXT         DEFAULT '',
    photo_url      VARCHAR(500) DEFAULT '',
    emoji          VARCHAR(10)  DEFAULT '🐾',
    featured       TINYINT(1)   DEFAULT 0,
    likes          JSON,
    dislikes       JSON,
    created_at     DATE         DEFAULT (CURDATE()),
    INDEX idx_type (type),
    INDEX idx_city (city),
    INDEX idx_featured (featured)
) ENGINE=InnoDB;

-- Sample animals
INSERT INTO animals (name,type,breed,gender,age,color,weight,vaccinated,health,behavior,good_with_kids,city,owner_name,owner_phone,owner_email,description,emoji,featured,likes,dislikes) VALUES
('Luna',   'Cat',   'Persian',          'Female',2,'White',       3.5, 1,'Excellent','Calm',       1,'Algiers','Fatima B.','+213 555 0101','fatima@email.com','Luna is a gentle, affectionate Persian who loves quiet afternoons.','🐱',1,'["Sunny windowsills","Gentle pets","Wet food"]','["Loud noises","Other pets"]'),
('Rex',    'Dog',   'German Shepherd',  'Male',  4,'Brown & Black',32, 1,'Good',     'Playful',    1,'Oran',   'Karim M.','+213 555 0202','karim@email.com', 'Rex is a loyal, energetic German Shepherd.','🐕',1,'["Fetch","Long walks","Swimming"]','["Thunder","Being left alone"]'),
('Kiwi',   'Bird',  'Budgerigar',       'Male',  1,'Green & Yellow',0.03,0,'Excellent','Playful',  1,'Constantine','Sara H.','+213 555 0303','sara@email.com','Kiwi is a cheerful budgie who sings all day.','🦜',1,'["Singing","Mirrors"]','["Drafty rooms"]'),
('Bruno',  'Dog',   'Golden Retriever', 'Male',  3,'Golden',      28,  1,'Excellent','Playful',    1,'Sétif', 'Ahmed T.','+213 555 0505','ahmed@email.com','Bruno is pure sunshine.','🐶',1,'["Fetch","Cuddles","Water"]','["Being ignored"]'),
('Pebble', 'Rabbit','Holland Lop',      'Female',1,'White & Brown',1.8,0,'Good',     'Calm',       1,'Annaba','Lena S.','+213 555 0606','lena@email.com', 'Pebble is an adorable lop-eared rabbit.','🐰',0,'["Fresh hay","Gentle pets"]','["Being carried"]');

-- ── Adoption Requests ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS adoption_requests (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT NOT NULL,
    animal_id  INT NOT NULL,
    message    TEXT NOT NULL,
    status     ENUM('pending','accepted','rejected') DEFAULT 'pending',
    created_at DATE DEFAULT (CURDATE()),
    FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
    FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE CASCADE,
    INDEX idx_user   (user_id),
    INDEX idx_animal (animal_id),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- ── Donations ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS donations (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT NOT NULL,
    amount     DECIMAL(10,2) NOT NULL,
    message    VARCHAR(255) DEFAULT '',
    created_at DATE DEFAULT (CURDATE()),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────────────────────
-- USEFUL QUERIES
-- ─────────────────────────────────────────────────────────────

-- All animals with filters:
-- SELECT * FROM animals WHERE type='Cat' AND city='Algiers';

-- Adoption requests with user and animal names:
-- SELECT r.*, u.name AS user_name, a.name AS animal_name
-- FROM adoption_requests r
-- JOIN users u ON u.id = r.user_id
-- JOIN animals a ON a.id = r.animal_id
-- WHERE r.status = 'pending';

-- Total donations per user:
-- SELECT u.name, SUM(d.amount) AS total
-- FROM donations d JOIN users u ON u.id = d.user_id
-- GROUP BY u.id ORDER BY total DESC;

-- Platform stats:
-- SELECT
--   (SELECT COUNT(*) FROM animals)  AS total_animals,
--   (SELECT COUNT(*) FROM users)    AS total_users,
--   (SELECT COUNT(*) FROM adoption_requests WHERE status='accepted') AS accepted,
--   (SELECT COALESCE(SUM(amount),0) FROM donations) AS total_donations;
