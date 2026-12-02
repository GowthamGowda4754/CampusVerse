import API_BASE_URL from "./api";

import { useEffect, useState } from "react";
import {
  Search,
  BookOpen,
  BookCheck,
  RotateCcw,
  Library,
  Clock,
  IndianRupee,
} from "lucide-react";
import "./DigitalLibrary.css";

const API_URL = `${API_BASE_URL}/api/library`;

const initialBooks = [
  {
    id: 1,
    title: "Java: The Complete Reference",
    author: "Herbert Schildt",
    category: "Programming",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 2,
    title: "Data Structures Using C",
    author: "Reema Thareja",
    category: "Programming",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 3,
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    category: "Computer Science",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 4,
    title: "Database System Concepts",
    author: "Henry Korth",
    category: "Computer Science",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 5,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 6,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "General",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 7,
    title: "Computer Networks",
    author: "Andrew Tanenbaum",
    category: "Computer Science",
    borrowed: false,
    dueDate: null,
  },
  {
    id: 8,
    title: "Atomic Habits",
    author: "James Clear",
    category: "General",
    borrowed: false,
    dueDate: null,
  },
];

export default function DigitalLibrary() {
  const [books, setBooks] = useState(initialBooks);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [simulatedDays, setSimulatedDays] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busyBookId, setBusyBookId] = useState(null);

  // Load books from Spring Boot backend
  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
          throw new Error("Unable to load books from the server.");
        }

        const data = await response.json();
        setBooks(data);
        setMessage("");
      } catch (error) {
        setMessage(
          `${error.message} Please check whether the backend is running.`,
        );
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  const borrowedBooks = books.filter((book) => book.borrowed);
  const availableBooks = books.filter((book) => !book.borrowed);

  const categories = [
    "All",
    "Programming",
    "Computer Science",
    "General",
  ];

  const visibleBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || book.category === filter;

    return matchesSearch && matchesFilter;
  });

  // Borrow book through backend
  async function borrowBook(id) {
    setBusyBookId(id);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/books/${id}/borrow`,
        {
          method: "POST",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to borrow this book.");
      }

      setBooks((current) =>
        current.map((book) =>
          book.id === id ? data.book : book,
        ),
      );

      setMessage(
        "Book borrowed successfully! Return it within 7 days.",
      );
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusyBookId(null);
    }
  }

  // Return book through backend and calculate fine
  async function returnBook(id) {
    setBusyBookId(id);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/books/${id}/return`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            simulatedDays: simulatedDays,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to return this book.");
      }

      setBooks((current) =>
        current.map((book) =>
          book.id === id ? data.book : book,
        ),
      );

      setMessage(
        data.fine > 0
          ? `Book returned successfully! ${data.lateDays} late day(s). Fine: ₹${data.fine}.`
          : "Book returned successfully. No fine!",
      );
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusyBookId(null);
    }
  }

  // Format backend date
  function formatDate(date) {
    if (!date) return "";

    const safeDate = date.includes("T")
      ? new Date(date)
      : new Date(`${date}T00:00:00`);

    return safeDate.toLocaleDateString("en-IN");
  }

  return (
    <div className="library-page">
      <div className="library-banner">
        <div>
          <span className="library-tag">
            CAMPUSVERSE SMART SYSTEM
          </span>
          <h1>Digital Library</h1>
          <p>
            Discover books. Borrow knowledge. Return on time.
          </p>
        </div>

        <div className="library-banner-icon">📚</div>
      </div>

      {message && (
        <div className="library-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <div className="library-stats">
        <div className="library-stat">
          <BookOpen />
          <div>
            <span>Total Books</span>
            <strong>{books.length}</strong>
          </div>
        </div>

        <div className="library-stat">
          <BookCheck />
          <div>
            <span>Available</span>
            <strong>{availableBooks.length}</strong>
          </div>
        </div>

        <div className="library-stat">
          <Library />
          <div>
            <span>Borrowed</span>
            <strong>{borrowedBooks.length}</strong>
          </div>
        </div>
      </div>

      <section className="library-catalog">
        <div className="library-section-heading">
          <div>
            <h2>Explore Books</h2>
            <p>Find your next learning resource.</p>
          </div>
        </div>

        <div className="library-tools">
          <div className="library-search">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by book title or author..."
            />
          </div>

          <div className="library-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={filter === item ? "selected" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="no-books">Loading books from server...</p>
        ) : (
          <>
            <div className="library-book-grid">
              {visibleBooks.map((book) => (
                <div
                  className="library-book-card"
                  key={book.id}
                >
                  <div className="book-cover">
                    <BookOpen size={35} />
                  </div>

                  <span className="book-category">
                    {book.category}
                  </span>

                  <h3>{book.title}</h3>
                  <p>By {book.author}</p>

                  <div className="book-availability">
                    <span
                      className={
                        book.borrowed
                          ? "unavailable"
                          : "available"
                      }
                    >
                      {book.borrowed
                        ? "Borrowed"
                        : "Available"}
                    </span>
                  </div>

                  {book.borrowed ? (
                    <button
                      className="return-book-button"
                      disabled={busyBookId === book.id}
                      onClick={() => returnBook(book.id)}
                    >
                      <RotateCcw size={16} />
                      {busyBookId === book.id
                        ? "Returning..."
                        : "Return Book"}
                    </button>
                  ) : (
                    <button
                      className="borrow-book-button"
                      disabled={busyBookId === book.id}
                      onClick={() => borrowBook(book.id)}
                    >
                      {busyBookId === book.id
                        ? "Borrowing..."
                        : "Borrow Book"}
                    </button>
                  )}

                  {book.borrowed && (
                    <p className="due-date">
                      <Clock size={14} />
                      Due: {formatDate(book.dueDate)}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {visibleBooks.length === 0 && (
              <p className="no-books">
                No books found. Try another search.
              </p>
            )}
          </>
        )}
      </section>

      <section className="borrowed-section">
        <div className="library-section-heading">
          <div>
            <h2>My Borrowed Books</h2>
            <p>Manage your borrowed books here.</p>
          </div>
        </div>

        {borrowedBooks.length === 0 ? (
          <div className="no-borrowed-books">
            <BookOpen size={35} />
            <p>
              You haven't borrowed any books yet.
            </p>
          </div>
        ) : (
          borrowedBooks.map((book) => (
            <div
              className="borrowed-book-row"
              key={book.id}
            >
              <div>
                <strong>{book.title}</strong>
                <p>
                  Due date: {formatDate(book.dueDate)}
                </p>
              </div>

              <button
                disabled={busyBookId === book.id}
                onClick={() => returnBook(book.id)}
              >
                {busyBookId === book.id
                  ? "Returning..."
                  : "Return"}
              </button>
            </div>
          ))
        )}
      </section>

      <section className="library-demo">
        <div>
          <h3>
            <IndianRupee size={19} />
            Fine Calculator Demo
          </h3>

          <p>
            Test late-return fine calculation. Fine is ₹5 per
            overdue day.
          </p>

          <p>
            Current simulated extra days:{" "}
            <strong>{simulatedDays}</strong>
          </p>
        </div>

        <div className="demo-buttons">
          <button
            onClick={() =>
              setSimulatedDays((days) => days + 10)
            }
          >
            Simulate +10 days
          </button>

          <button onClick={() => setSimulatedDays(0)}>
            Reset date
          </button>
        </div>
      </section>
    </div>
  );
}
