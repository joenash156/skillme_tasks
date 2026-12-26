import express from "express";
import db from "../db.js";

const router = express.Router();

const validateItem = (body) => {
  const { title, type, content } = body ?? {};

  if (typeof title !== "string" || title.length === 0 || title.length > 100) {
    return "Title is required and must be under 100 characters";
  }

  if (type !== "note" && type !== "link") {
    return "Type must be either 'note' or 'link'";
  }

  if (content !== undefined && content !== null && typeof content !== "string") {
    return "Content must be a string";
  }

  if (type === "link" && (typeof content !== "string" || !content.startsWith("http"))) {
    return "Link content must start with 'http'";
  }

  return null;
};

const findItem = (id) => {
  const itemId = Number(id);
  if (!Number.isSafeInteger(itemId) || itemId < 1) {
    return null;
  }

  return db.prepare("SELECT * FROM items WHERE id = ?").get(itemId) ?? null;
};

router.get("/:id", (req, res) => {
  const item = findItem(req.params.id);

  if (item) {
    res.status(200).json({ item });
  } else {
    res.status(404).json({ error: "Item not found" });
  }
});

router.get("/", (req, res) => {
  const rawPage = req.query.page ?? "1";
  const rawLimit = req.query.limit ?? "10";
  const page = Number(rawPage);
  const requestedLimit = Number(rawLimit);

  if (
    typeof rawPage !== "string" ||
    !Number.isSafeInteger(page) ||
    page < 1 ||
    typeof rawLimit !== "string" ||
    !Number.isSafeInteger(requestedLimit) ||
    requestedLimit < 1
  ) {
    return res.status(400).json({ error: "Page and limit must be positive integers" });
  }

  const limit = Math.min(requestedLimit, 50);
  const offset = (page - 1) * limit;
  if (!Number.isSafeInteger(offset)) {
    return res.status(400).json({ error: "Page is too large" });
  }

  const conditions = [];
  const values = [];

  if (req.query.type) {
    if (typeof req.query.type !== "string") {
      return res.status(400).json({ error: "Type must be a single value" });
    }
    conditions.push("type = ?");
    values.push(req.query.type);
  }

  if (req.query.search !== undefined) {
    if (typeof req.query.search !== "string") {
      return res.status(400).json({ error: "Search must be a single value" });
    }
    conditions.push("title LIKE ?");
    values.push(`%${req.query.search}%`);
  }

  const whereClause = conditions.length > 0
    ? `WHERE ${conditions.join(" AND ")}`
    : "";
  const total = db.prepare(`SELECT COUNT(*) AS total FROM items ${whereClause}`)
    .get(...values).total;
  const items = db.prepare(
    `SELECT * FROM items ${whereClause} ORDER BY id LIMIT ? OFFSET ?`
  ).all(...values, limit, offset);

  res.status(200).json({ page, limit, total, items });
});

router.post("/", (req, res) => {
  const error = validateItem(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { title, type, content } = req.body;
  const result = db.prepare(
    "INSERT INTO items (title, type, content) VALUES (?, ?, ?)"
  ).run(title, type, content ?? null);
  const newItem = findItem(result.lastInsertRowid);
  res.status(201).json({ item: newItem });
});

router.put("/:id", (req, res) => {
  const item = findItem(req.params.id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const error = validateItem(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { title, type, content } = req.body;
  db.prepare(
    "UPDATE items SET title = ?, type = ?, content = ? WHERE id = ?"
  ).run(title, type, content ?? null, item.id);
  res.status(200).json({ item: findItem(item.id) });
});

router.delete("/:id", (req, res) => {
  const item = findItem(req.params.id);
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  db.prepare("DELETE FROM items WHERE id = ?").run(item.id);
  res.status(200).json({ message: "Item deleted successfully" });
});

export default router;
