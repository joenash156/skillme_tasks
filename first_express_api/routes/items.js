import express from "express";

const router = express.Router();

const items = [
  {
    id: 1,
    title: "Linux File Permissions Cheat Sheet",
    type: "note",
    content: "chmod 755 sets rwxr-xr-x. Use chmod +x to make a script executable."
  },
  {
    id: 2,
    title: "Docker Basics",
    type: "link",
    content: "https://docs.docker.com/get-started/"
  },
  {
    id: 3,
    title: "Project Setup Checklist",
    type: "note",
    content: "Initialize git repository, configure linter, and set up environment variables."
  },
  {
    id: 4,
    title: "OWASP Top 10",
    type: "link",
    content: "https://owasp.org"
  },
  {
    id: 5,
    title: "SSH Key Generation",
    type: "note",
    content: "Run ssh-keygen -t ed25519 to generate a new secure SSH key pair."
  }
];

const validateItem = (body) => {
  const { title, type, content } = body ?? {};

  if (!title || title.length > 100) {
    return "Title is required and must be under 100 characters";
  }

  if (type !== "note" && type !== "link") {
    return "Type must be either 'note' or 'link'";
  }

  if (type === "link" && !content?.startsWith("http")) {
    return "Link content must start with 'http'";
  }

  return null;
};

router.get("/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const item = items.find(i => i.id === itemId);

  if (item) {
    res.status(200).json({
      item
    });
  } else {
    res.status(404).json({ error: "Item not found" });
  }
});

router.get("/", (req, res) => {
  const { type } = req.query;
  const filteredItems = type
    ? items.filter(item => item.type === type)
    : items;

  res.status(200).json({
    items: filteredItems
  });
});

router.post("/", (req, res) => {
  const error = validateItem(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { title, type, content } = req.body;

  const newItem = {
    id: items.length + 1,
    title,
    type,
    content
  };

  items.push(newItem);
  res.status(201).json({ item: newItem });
});

router.put("/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const item = items.find(i => i.id === itemId);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const error = validateItem(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { title, type, content } = req.body;

  item.title = title;
  item.type = type;
  item.content = content;

  res.status(200).json({ item });
});

router.delete("/:id", (req, res) => {
  const itemId = Number(req.params.id);
  const itemIndex = items.findIndex(i => i.id === itemId);

  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found" });
  }

  items.splice(itemIndex, 1);
  res.status(200).json({ message: "Item deleted successfully" });
});

export default router;
