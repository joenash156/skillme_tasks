// Import express from "express";
import express from "express";
import itemsRouter from "./routes/items.js";

// Create an instance of the Express application
const app = express();
app.disable("x-powered-by");

// Define the port for the server to listen on
const PORT = 3000;

app.use(express.json());

// Define a route for the root URL
app.get("/", (req, res) => {
  res.status(200).json({ message: "CloudVault API is running" });
});

app.use("/api/items", itemsRouter);

// Middleware to log incoming requests with timestamp, method, and URL
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp} - ${req.method} ${req.url}`);
  next();
};

app.use(logger);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
