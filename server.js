const express = require("express");
const path = require("path");
const cors = require("cors");
const entriesRouter = require("./src/routes/entries");

const app = express();
app.use(cors());
app.use(express.json());

// Static frontend
app.use("/", express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/entries", entriesRouter);

app.get("/api/ping", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
