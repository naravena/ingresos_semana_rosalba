const repo = require("../repositories/entriesRepository");

function compute(total) {
  const t = Number(total);
  const base = +(t / 1.21).toFixed(2);
  const iva = +(t - base).toFixed(2);
  return { base, iva };
}

module.exports = {
  async saveEntry(payload) {
    const { fecha_inicio, fecha_fin, total, notes } = payload;
    if (!fecha_inicio || !fecha_fin) throw new Error("Fechas requeridas");
    if (isNaN(Number(total))) throw new Error("Total inválido");

    const { base, iva } = compute(total);

    return repo.upsert({
      fecha_inicio,
      fecha_fin,
      total: Number(total).toFixed(2),
      base,
      iva,
      notes
    });
  },

  async getMonthEntries(year, month) {
    return repo.getMonthEntries(year, month);
  },

  async getHistory() {
    return repo.getAllHistory();
  }
};
