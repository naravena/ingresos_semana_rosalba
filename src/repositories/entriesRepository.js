const db = require("../db");

module.exports = {
  async upsert(entry) {
    const existing = await db.get(
      `SELECT id FROM ingresos WHERE fecha_inicio = ? AND fecha_fin = ?`,
      [entry.fecha_inicio, entry.fecha_fin]
    );

    if (existing) {
      await db.run(
        `UPDATE ingresos 
         SET total = ?, base = ?, iva = ?, notes = ?, updated_at = CURRENT_TIMESTAMP 
         WHERE id = ?`,
        [entry.total, entry.base, entry.iva, entry.notes || null, existing.id]
      );
      return { updated: true };
    } else {
      await db.run(
        `INSERT INTO ingresos (fecha_inicio, fecha_fin, total, base, iva, notes) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [entry.fecha_inicio, entry.fecha_fin, entry.total, entry.base, entry.iva, entry.notes || null]
      );
      return { inserted: true };
    }
  },

  async getMonthEntries(year, month) {
    const start = `${year}-${String(month).padStart(2, "0")}-01`;
    const end = `${year}-${String(month).padStart(2, "0")}-31`;
    return db.all(
      `SELECT * FROM ingresos WHERE fecha_inicio BETWEEN ? AND ? ORDER BY fecha_inicio DESC`,
      [start, end]
    );
  },

  async getAllHistory() {
    return db.all(`SELECT * FROM ingresos ORDER BY fecha_inicio DESC`);
  }
};
