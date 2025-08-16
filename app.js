import express from "express";
import { config } from "dotenv";
import cors from "cors";
import users from "./users.js";

const app = express();

// Enable CORS (important for React to connect)
app.use(cors());
app.use(express.json());

// Load env variables
config();

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/api/movies", (req, res) => {
  res.json(users); // send movies JSON
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
