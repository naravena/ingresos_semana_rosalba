const service = require("../services/entriesService");

exports.create = async (req, res) => {
  try {
    await service.saveEntry(req.body);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.forMonth = async (req, res) => {
  try {
    const year = parseInt(req.query.year);
    const month = parseInt(req.query.month);
    if (!year || !month) return res.status(400).json({ error: "year & month required" });

    const rows = await service.getMonthEntries(year, month);
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.history = async (req, res) => {
  try {
    const rows = await service.getHistory();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
