import { Router } from "express";
import { searchBooks } from "../services/bookService.js";

const router = Router();

router.get("/", async (req, res) => {
  const query =
    typeof req.query.q === "string"
      ? req.query.q.trim()
      : "";

  const viewData = {
    query,
    books: [],
    error: null,
    searched: false,
  };

  // Initial page visit
  if (req.query.q === undefined) {
    return res.render("index", viewData);
  }

  // Input validation
  if (!query) {
    return res.status(400).render("index", {
      ...viewData,
      error: "Please enter a book title or author.",
    });
  }

  if (query.length > 100) {
    return res.status(400).render("index", {
      ...viewData,
      error: "Please use 100 characters or fewer.",
    });
  }

  try {
    const books = await searchBooks(query);

    return res.render("index", {
      ...viewData,
      books,
      searched: true,
    });
  } catch (error) {
    console.error("Book search failed:", error.message);

    const rateLimited = error.response?.status === 429;

    return res.status(rateLimited ? 503 : 502).render("index", {
      ...viewData,
      error: rateLimited
        ? "The book service is busy. Please try again shortly."
        : "Couldn't load the books. Please try again.",
    });
  }
});

export default router;