import { useState } from "react";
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

const initialBooks = [
  {
    id: 1,
    title: "Java: The Complete Reference",
    author: "Herbert Schildt",
    category: "Programming",
  },
  {
    id: 2,
    title: "Data Structures Using C",
    author: "Reema Thareja",
    category: "Programming",
  },
  {
    id: 3,
    title: "Operating System Concepts",
    author: "Abraham Silberschatz",
    category: "Computer Science",
  },
  {
    id: 4,
    title: "Database System Concepts",
    author: "Henry Korth",
    category: "Computer Science",
  },
  {
    id: 5,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
  },
  {
    id: 6,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "General",
  },
  {
    id: 7,
    title: "Computer Networks",
    author: "Andrew Tanenbaum",
    category: "Computer Science",
  },
  { id: 8, title: "Atomic Habits", author: "James Clear", category: "General" },
];

export default function DigitalLibrary() {
  const [books, setBooks] = useState(initialBooks);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [simulatedDays, setSimulatedDays] = useState(0);

  const borrowedBooks = books.filter((book) => book.borrowed);
  const availableBooks = books.filter((book) => !book.borrowed);

  const categories = ["All", "Programming", "Computer Science", "General"];

  const visibleBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || book.category === filter;

    return matchesSearch && matchesFilter;
  });

  function borrowBook(id) {
    const today = new Date();
    const dueDate = new Date(today);
    dueDate.setDate(dueDate.getDate() + 7);

    setBooks((current) =>
      current.map((book) =>
        book.id === id
          ? { ...book, borrowed: true, dueDate: dueDate.toISOString() }
          : book,
      ),
    );

    setMessage("Book borrowed successfully! Return it within 7 days.");
  }

  function returnBook(id) {
    const book = books.find((item) => item.id === id);
    if (!book) return;

    const dueDate = new Date(book.dueDate);
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + simulatedDays);

    const lateDays = Math.max(
      0,
      Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24)),
    );

    const fine = lateDays * 5;

    setBooks((current) =>
      current.map((item) =>
        item.id === id ? { ...item, borrowed: false, dueDate: null } : item,
      ),
    );

    setMessage(
      fine > 0
        ? `Book returned. ${lateDays} late day(s). Fine: ₹${fine}.`
        : "Book returned successfully. No fine!",
    );
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN");
  }

  return (
    <div className="library-page">
      <div className="library-banner">
        <div>
          <span className="library-tag">CAMPUSVERSE SMART SYSTEM</span>
          <h1>Digital Library</h1>
          <p>Discover books. Borrow knowledge. Return on time.</p>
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

        <div className="library-book-grid">
          {visibleBooks.map((book) => (
            <div className="library-book-card" key={book.id}>
              <div className="book-cover">
                <BookOpen size={35} />
              </div>

              <span className="book-category">{book.category}</span>
              <h3>{book.title}</h3>
              <p>By {book.author}</p>

              <div className="book-availability">
                <span className={book.borrowed ? "unavailable" : "available"}>
                  {book.borrowed ? "Borrowed" : "Available"}
                </span>
              </div>

              {book.borrowed ? (
                <button
                  className="return-book-button"
                  onClick={() => returnBook(book.id)}
                >
                  <RotateCcw size={16} /> Return Book
                </button>
              ) : (
                <button
                  className="borrow-book-button"
                  onClick={() => borrowBook(book.id)}
                >
                  Borrow Book
                </button>
              )}

              {book.borrowed && (
                <p className="due-date">
                  <Clock size={14} /> Due: {formatDate(book.dueDate)}
                </p>
              )}
            </div>
          ))}
        </div>

        {visibleBooks.length === 0 && (
          <p className="no-books">No books found. Try another search.</p>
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
            <p>You haven't borrowed any books yet.</p>
          </div>
        ) : (
          borrowedBooks.map((book) => (
            <div className="borrowed-book-row" key={book.id}>
              <div>
                <strong>{book.title}</strong>
                <p>Due date: {formatDate(book.dueDate)}</p>
              </div>
              <button onClick={() => returnBook(book.id)}>Return</button>
            </div>
          ))
        )}
      </section>

      <section className="library-demo">
        <div>
          <h3>
            <IndianRupee size={19} /> Fine Calculator Demo
          </h3>
          <p>Test late-return fine calculation. Fine is ₹5 per overdue day.</p>
          <p>
            Current simulated extra days: <strong>{simulatedDays}</strong>
          </p>
        </div>
        <div className="demo-buttons">
          <button onClick={() => setSimulatedDays((days) => days + 10)}>
            Simulate +10 days
          </button>
          <button onClick={() => setSimulatedDays(0)}>Reset date</button>
        </div>
      </section>
    </div>
  );
}
