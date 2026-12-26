import Database from "better-sqlite3";

const db = new Database("vault.db");

const itemsTableExists = db.prepare(
  "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?"
).get("items");

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    content TEXT
  )
`);

const initialItems = [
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

if (!itemsTableExists) {
  const insertItem = db.prepare(
    "INSERT INTO items (id, title, type, content) VALUES (?, ?, ?, ?)"
  );
  const seedItems = db.transaction(() => {
    for (const item of initialItems) {
      insertItem.run(item.id, item.title, item.type, item.content);
    }
  });

  seedItems();
}

export default db;
