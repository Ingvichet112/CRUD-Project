import React from "react";
import { IoEye, IoCreateOutline, IoTrashOutline, IoLibraryOutline } from "react-icons/io5";

const BookList = ({ books, onEdit, onDelete, onView }) => {
  return (
    <div className="book-list-card">
      <table className="table modern-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Book Title</th>
            <th>Author</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-state">
                <div className="empty-icon">
                  <IoLibraryOutline size={64} style={{ opacity: 0.5 }} />
                </div>
                <div className="empty-text">
                  No books found. Start building your library!
                </div>
              </td>
            </tr>
          ) : (
            books.map((book, index) => (
              <tr key={book.id}>
                <td className="table-index">{index + 1}</td>
                <td className="table-title">
                  {book.title}
                  {book.description && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px', fontStyle: 'italic', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {book.description}
                    </div>
                  )}
                </td>
                <td>{book.author}</td>
                <td>
                  {book.bookType && (
                    <span className="badge-type">{book.bookType}</span>
                  )}
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-action btn-view"
                      onClick={() => onView(book)}
                    >
                      <IoEye size={16} /> View
                    </button>
                    <button
                      className="btn btn-action btn-edit"
                      onClick={() => onEdit(book)}
                    >
                      <IoCreateOutline size={16} /> Edit
                    </button>
                    <button
                      className="btn btn-action btn-delete"
                      onClick={() => {
                        if (window.confirm(`Delete "${book.title}"?`)) {
                          onDelete(book.id);
                        }
                      }}
                    >
                      <IoTrashOutline size={16} /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;
