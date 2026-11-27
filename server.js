import express from "express";
import { fileURLToPath } from "node:url";
import booksRouter from "./routes/books.js";

const app = express();
const PORT = process.env.PORT || 3000;

const viewsDirectory = fileURLToPath(
  new URL("./views/", import.meta.url)
);

const publicDirectory = fileURLToPath(
  new URL("./public/", import.meta.url)
);

// EJS setup
app.set("view engine", "ejs");
app.set("views", viewsDirectory);

// Static assets
app.use(express.static(publicDirectory));

// Routes
app.use("/", booksRouter);

// 404
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Server running at https://localhost:${PORT}`);
});