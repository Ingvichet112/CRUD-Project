import React, { useState, useEffect } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import Toast, { addToast } from "./components/Toast";
import {
  IoLibrary,
  IoAdd,
  IoSearch,
  IoBookSharp,
  IoCreateSharp,
} from "react-icons/io5";
import "./App.css";

const App = () => {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");
    return savedBooks ? JSON.parse(savedBooks) : [];
  });

  const [editBook, setEditBook] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewBook, setViewBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  //  save data to localStorage whenever books changes
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (book) => {
    setBooks([...books, book]);
    setShowModal(false);
    addToast("Book added successfully!", "success");
  };

  const updateBook = (updatedBook) => {
    setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
    setEditBook(null);
    setShowModal(false);
    addToast("Book updated successfully!", "success");
  };

  const deleteBook = (id) => {
    const bookToDelete = books.find((b) => b.id === id);
    setBooks(books.filter((b) => b.id !== id));
    addToast(`"${bookToDelete.title}" deleted successfully!`, "error");
  };

  const handleEdit = (book) => {
    setEditBook(book);
    setShowModal(true);
  };

  const handleView = (book) => {
    setViewBook(book);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditBook(null);
  };

  const closeViewModal = () => {
    setViewBook(null);
  };

  // Filter books based on search query
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (book.bookType &&
        book.bookType.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (book.description &&
        book.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeViewModal();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <Toast />

      {/*  Modern Navbar */}
      <nav className="navbar modern-navbar">
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span className="navbar-brand">
            <IoLibrary className="navbar-brand-icon" />
             Library
          </span>
          <button
            className="btn btn-add-book"
            onClick={() => {
              setEditBook(null);
              setShowModal(true);
            }}
          >
            <IoAdd size={20} />
            Add Book
          </button>
        </div>
      </nav>

      {/*  Main Content */}
      <div className="app-container">
        {/* Search Bar */}
        <div className="search-container">
          <div className="search-wrapper">
            <IoSearch className="search-icon" />
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search by title, author, type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* BookList */}
        <BookList
          books={filteredBooks}
          onEdit={handleEdit}
          onDelete={deleteBook}
          onView={handleView}
        />
      </div>

      {/*  Modal for Add/Edit */}
      {showModal && (
        <div className="modal-backdrop-custom" onClick={closeModal}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content modal-content-custom">
              <div className="modal-header modal-header-custom">
                <h5
                  className="modal-title modal-title-custom"
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  {editBook ? (
                    <>
                      <IoCreateSharp size={22} /> Edit Book
                    </>
                  ) : (
                    <>
                      <IoAdd size={22} /> Add New Book
                    </>
                  )}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-custom"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body modal-body-custom">
                <BookForm
                  addBook={addBook}
                  editBook={editBook}
                  updateBook={updateBook}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/*  View Modal */}
      {viewBook && (
        <div className="modal-backdrop-custom" onClick={closeViewModal}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content modal-content-custom">
              <div className="modal-header modal-header-custom">
                <h5
                  className="modal-title modal-title-custom"
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <IoBookSharp size={22} /> Book Details
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-custom"
                  onClick={closeViewModal}
                ></button>
              </div>
              <div className="modal-body modal-body-custom">
                <div className="view-modal-content">
                  <div className="view-detail">
                    <div className="view-label">Book Title</div>
                    <div className="view-value">{viewBook.title}</div>
                  </div>
                  <div className="view-detail">
                    <div className="view-label">Author</div>
                    <div className="view-value">{viewBook.author}</div>
                  </div>
                  {viewBook.bookType && (
                    <div className="view-detail">
                      <div className="view-label">Book Type</div>
                      <div className="view-value">
                        <span className="view-badge">{viewBook.bookType}</span>
                      </div>
                    </div>
                  )}
                  {viewBook.description && (
                    <div className="view-detail">
                      <div className="view-label">Description</div>
                      <div className="view-value view-description">
                        {viewBook.description}
                      </div>
                    </div>
                  )}
                  <div className="view-detail">
                    <div className="view-label">Book ID</div>
                    <div
                      className="view-value"
                      style={{
                        fontFamily: "monospace",
                        fontSize: "0.9rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {viewBook.id}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
