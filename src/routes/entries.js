const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/entriesController");

router.post("/", ctrl.create);
router.get("/month", ctrl.forMonth);
router.get("/history", ctrl.history);

module.exports = router;
