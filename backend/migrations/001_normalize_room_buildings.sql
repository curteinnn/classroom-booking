-- Run once after taking a database backup.
-- This converts free-text rooms.lokasi into a buildings master table.

CREATE TABLE `buildings` (
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `nama_gedung` varchar(150) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_buildings_name` (`nama_gedung`),
  KEY `idx_buildings_active` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO `buildings` (`nama_gedung`)
SELECT DISTINCT COALESCE(NULLIF(TRIM(`lokasi`), ''), 'Belum ditentukan')
FROM `rooms`;

ALTER TABLE `rooms`
  ADD COLUMN `building_id` int UNSIGNED NULL AFTER `nama_ruangan`;

UPDATE `rooms` AS r
JOIN `buildings` AS b
  ON LOWER(TRIM(b.`nama_gedung`)) =
     LOWER(TRIM(COALESCE(NULLIF(TRIM(r.`lokasi`), ''), 'Belum ditentukan')))
SET r.`building_id` = b.`id`;

ALTER TABLE `rooms`
  MODIFY COLUMN `building_id` int UNSIGNED NOT NULL,
  ADD KEY `idx_rooms_building` (`building_id`),
  ADD CONSTRAINT `fk_rooms_building`
    FOREIGN KEY (`building_id`) REFERENCES `buildings` (`id`)
    ON DELETE RESTRICT ON UPDATE RESTRICT,
  DROP COLUMN `lokasi`;
