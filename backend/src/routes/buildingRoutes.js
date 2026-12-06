const express = require("express");
const db = require("../config/database");
const requireAuth = require("../middleware/requireAuth");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    const [buildings] = await db.execute(
      `SELECT id, nama_gedung
       FROM buildings
       WHERE is_active = 1
       ORDER BY nama_gedung ASC`,
    );
    return res.status(200).json({ buildings });
  } catch (error) {
    console.error("Get active buildings failed:", error.message);
    return res.status(500).json({ message: "Gagal mengambil data gedung." });
  }
});

router.get("/admin", requireAuth, requireAdmin, async (req, res) => {
  try {
    const [buildings] = await db.execute(
      `SELECT b.id, b.nama_gedung, b.is_active, b.created_at, b.updated_at,
              (SELECT COUNT(*) FROM rooms r WHERE r.building_id = b.id) AS room_count
       FROM buildings b
       ORDER BY b.nama_gedung ASC`,
    );
    return res.status(200).json({ buildings });
  } catch (error) {
    console.error("Get admin buildings failed:", error.message);
    return res.status(500).json({ message: "Gagal mengambil data gedung." });
  }
});

router.post("/", requireAuth, requireAdmin, async (req, res) => {
  const namaGedung =
    typeof req.body?.nama_gedung === "string"
      ? req.body.nama_gedung.trim()
      : "";
  if (!namaGedung || namaGedung.length > 150) {
    return res.status(400).json({
      message: "Nama gedung wajib diisi dan maksimal 150 karakter.",
    });
  }

  try {
    const [result] = await db.execute(
      "INSERT INTO buildings (nama_gedung) VALUES (?)",
      [namaGedung],
    );
    return res.status(201).json({
      message: "Gedung berhasil ditambahkan.",
      building: { id: result.insertId, nama_gedung: namaGedung, is_active: 1 },
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Nama gedung sudah terdaftar." });
    }
    console.error("Create building failed:", error.message);
    return res.status(500).json({ message: "Gagal menambahkan gedung." });
  }
});

router.put("/:id", requireAuth, requireAdmin, async (req, res) => {
  const buildingId = Number(req.params.id);
  const namaGedung =
    typeof req.body?.nama_gedung === "string"
      ? req.body.nama_gedung.trim()
      : "";
  if (!Number.isSafeInteger(buildingId) || buildingId < 1) {
    return res.status(400).json({ message: "ID gedung tidak valid." });
  }
  if (!namaGedung || namaGedung.length > 150) {
    return res.status(400).json({
      message: "Nama gedung wajib diisi dan maksimal 150 karakter.",
    });
  }

  try {
    const [result] = await db.execute(
      "UPDATE buildings SET nama_gedung = ? WHERE id = ?",
      [namaGedung, buildingId],
    );
    if (result.affectedRows === 0) {
      const [rows] = await db.execute("SELECT id FROM buildings WHERE id = ?", [
        buildingId,
      ]);
      if (rows.length === 0) {
        return res.status(404).json({ message: "Gedung tidak ditemukan." });
      }
    }
    return res.status(200).json({ message: "Data gedung berhasil diperbarui." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Nama gedung sudah terdaftar." });
    }
    console.error("Update building failed:", error.message);
    return res.status(500).json({ message: "Gagal memperbarui data gedung." });
  }
});

router.patch("/:id/status", requireAuth, requireAdmin, async (req, res) => {
  const buildingId = Number(req.params.id);
  const { is_active: isActive } = req.body || {};
  if (!Number.isSafeInteger(buildingId) || buildingId < 1) {
    return res.status(400).json({ message: "ID gedung tidak valid." });
  }
  if (![0, 1, true, false].includes(isActive)) {
    return res.status(400).json({ message: "Status gedung tidak valid." });
  }

  const activeStatus = Number(isActive);
  try {
    if (!activeStatus) {
      const [activeRooms] = await db.execute(
        `SELECT id FROM rooms
         WHERE building_id = ? AND is_active = 1
         LIMIT 1`,
        [buildingId],
      );
      if (activeRooms.length > 0) {
        return res.status(409).json({
          message: "Nonaktifkan ruang di gedung ini sebelum menonaktifkan gedung.",
        });
      }
    }

    const [result] = await db.execute(
      "UPDATE buildings SET is_active = ? WHERE id = ?",
      [activeStatus, buildingId],
    );
    if (result.affectedRows === 0) {
      const [rows] = await db.execute("SELECT id FROM buildings WHERE id = ?", [
        buildingId,
      ]);
      if (rows.length === 0) {
        return res.status(404).json({ message: "Gedung tidak ditemukan." });
      }
    }
    return res.status(200).json({ message: "Status gedung berhasil diubah." });
  } catch (error) {
    console.error("Update building status failed:", error.message);
    return res.status(500).json({ message: "Gagal mengubah status gedung." });
  }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
  const buildingId = Number(req.params.id);
  if (!Number.isSafeInteger(buildingId) || buildingId < 1) {
    return res.status(400).json({ message: "ID gedung tidak valid." });
  }

  try {
    const [rooms] = await db.execute(
      "SELECT id FROM rooms WHERE building_id = ? LIMIT 1",
      [buildingId],
    );
    if (rooms.length > 0) {
      return res.status(409).json({
        message: "Gedung masih memiliki data ruang. Pindahkan atau hapus ruang terlebih dahulu.",
      });
    }

    const [result] = await db.execute("DELETE FROM buildings WHERE id = ?", [
      buildingId,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Gedung tidak ditemukan." });
    }
    return res.status(200).json({ message: "Gedung berhasil dihapus." });
  } catch (error) {
    console.error("Delete building failed:", error.message);
    return res.status(500).json({ message: "Gagal menghapus gedung." });
  }
});

module.exports = router;
