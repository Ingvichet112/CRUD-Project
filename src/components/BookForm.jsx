import { useState, useEffect } from "react";
import { IoBookOutline, IoPersonOutline, IoSaveOutline, IoAddCircleOutline, IoPricetagOutline, IoDocumentTextOutline } from "react-icons/io5";

const BookForm = ({ addBook, editBook, updateBook }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [bookType, setBookType] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  // 👉 fill data when edit
  useEffect(() => {
    if (editBook) {
      setTitle(editBook.title);
      setAuthor(editBook.author);
      setBookType(editBook.bookType || "");
      setDescription(editBook.description || "");
    } else {
      // Clear form when switching to Add mode
      setTitle("");
      setAuthor("");
      setBookType("");
      setDescription("");
    }
    setErrors({});
  }, [editBook]);

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Book title is required";
    } else if (title.trim().length < 2) {
      newErrors.title = "Title must be at least 2 characters";
    }

    if (!author.trim()) {
      newErrors.author = "Author name is required";
    } else if (author.trim().length < 2) {
      newErrors.author = "Author must be at least 2 characters";
    }

    if (!bookType) {
      newErrors.bookType = "Book type is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    } else if (description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();
    const trimmedDescription = description.trim();

    if (editBook) {
      updateBook({
        id: editBook.id,
        title: trimmedTitle,
        author: trimmedAuthor,
        bookType,
        description: trimmedDescription
      });
    } else {
      addBook({
        id: Date.now(),
        title: trimmedTitle,
        author: trimmedAuthor,
        bookType,
        description: trimmedDescription
      });
    }

    setTitle("");
    setAuthor("");
    setBookType("");
    setDescription("");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label form-label-custom" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <IoBookOutline size={16} /> Book Title
        </label>
        <input
          type="text"
          className={`form-control form-control-custom ${errors.title ? 'is-invalid' : ''}`}
          placeholder="Enter book title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors({ ...errors, title: null });
          }}
        />
        {errors.title && (
          <div className="invalid-feedback" style={{ display: 'block', color: 'var(--danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.title}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label form-label-custom" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <IoPersonOutline size={16} /> Author
        </label>
        <input
          type="text"
          className={`form-control form-control-custom ${errors.author ? 'is-invalid' : ''}`}
          placeholder="Enter author name"
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            if (errors.author) setErrors({ ...errors, author: null });
          }}
        />
        {errors.author && (
          <div className="invalid-feedback" style={{ display: 'block', color: 'var(--danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.author}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label form-label-custom" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <IoPricetagOutline size={16} /> Book Type
        </label>
        <select
          className={`form-control form-control-custom ${errors.bookType ? 'is-invalid' : ''}`}
          value={bookType}
          onChange={(e) => {
            setBookType(e.target.value);
            if (errors.bookType) setErrors({ ...errors, bookType: null });
          }}
        >
          <option value="">Select book type...</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Science Fiction">Science Fiction</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Mystery">Mystery</option>
          <option value="Thriller">Thriller</option>
          <option value="Romance">Romance</option>
          <option value="Horror">Horror</option>
          <option value="Biography">Biography</option>
          <option value="History">History</option>
          <option value="Self-Help">Self-Help</option>
          <option value="Poetry">Poetry</option>
          <option value="Other">Other</option>
        </select>
        {errors.bookType && (
          <div className="invalid-feedback" style={{ display: 'block', color: 'var(--danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.bookType}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label form-label-custom" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <IoDocumentTextOutline size={16} /> Description
        </label>
        <textarea
          className={`form-control form-control-custom ${errors.description ? 'is-invalid' : ''}`}
          placeholder="Enter book description"
          rows="4"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors({ ...errors, description: null });
          }}
        />
        {errors.description && (
          <div className="invalid-feedback" style={{ display: 'block', color: 'var(--danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.description}
          </div>
        )}
      </div>

      <div className="d-grid">
        <button type="submit" className="btn text-white btn-submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          {editBook ? <><IoSaveOutline size={18} /> Update Book</> : <><IoAddCircleOutline size={18} /> Add Book</>}
        </button>
      </div>
    </form>
  );
};

export default BookForm;
