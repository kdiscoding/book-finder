import axios from "axios";

export const searchBooks = async (query) => {
  const { data } = await axios.get(
    "https://openlibrary.org/search.json",
    {
      params: {
        q: query,
        limit: 12,
        fields: "key,title,author_name,first_publish_year",
      },
      timeout: 8000,
    }
  );

  if (!Array.isArray(data?.docs)) {
    throw new Error("Unexpected response from the book API");
  }

  return data.docs.map((book) => {
    const validKey =
      typeof book.key === "string" &&
      /^\/works\/OL\d+W$/.test(book.key);

    const authors = Array.isArray(book.author_name)
      ? book.author_name.filter(
          (author) => typeof author === "string"
        )
      : [];

    return {
      title:
        typeof book.title === "string"
          ? book.title
          : "Untitled book",

      author: authors.length
        ? authors.join(", ")
        : "Unknown author",

      year: Number.isInteger(book.first_publish_year)
        ? book.first_publish_year
        : null,

      url: validKey
        ? `https://openlibrary.org${book.key}`
        : null,
    };
  });
};