// Import express from "express";
import express from "express";

// Create an instance of the Express application
const app = express();
app.disable("x-powered-by");

// Define the port for the server to listen on
const PORT = 3000;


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

// Define a route for the root URL
app.get("/", (req, res) => {
  res.status(200).json({ message: "CloudVault API is running" });
});


// Define a route to get a specific item by its ID
app.get("/api/items/:id", (req, res) => {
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

// Define a route to get and filter the list of items
app.get("/api/items", (req, res) => {
  const { type } = req.query;
  const filteredItems = type
    ? items.filter(item => item.type === type)
    : items;

  res.status(200).json({
    items: filteredItems
  });
});


// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
