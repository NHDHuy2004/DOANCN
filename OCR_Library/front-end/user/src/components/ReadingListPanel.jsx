import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import './ReadingListPanel.css';

/**
 * Reading List Panel Component
 * 
 * Slide-over panel hiển thị danh sách sách theo 3 trạng thái:
 * - Đang đọc (reading)
 * - Đã đọc (read)
 * - Muốn đọc (want)
 * 
 * Features:
 * - Slide-in animation từ bên phải
 * - Dim overlay khi mở
 * - Click outside để đóng
 * - Group sách theo status
 * - Click vào sách để navigate tới BookDetail
 */
const ReadingListPanel = ({ isOpen, onClose, books = [], loading = false, error = null }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  // Xử lý animation khi mở/đóng
  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    }
  }, [isOpen]);

  // Đóng panel khi click outside
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 300); // Đợi animation kết thúc
  };

  // Filter sách theo status
  const readingBooks = books.filter(book => book.readingStatus === 'reading');
  const readBooks = books.filter(book => book.readingStatus === 'read');
  const wantBooks = books.filter(book => book.readingStatus === 'want');

  // Không render nếu panel đóng
  if (!isOpen && !isAnimating) return null;

  return (
    <div 
      className={`reading-list-overlay ${isAnimating ? 'active' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className={`reading-list-panel ${isAnimating ? 'open' : ''}`}>
        {/* Header */}
        <div className="panel-header">
          <div className="header-content">
            <div className="header-title">
              <i className="fas fa-book-reader"></i>
              <h2>Danh Sách Đọc</h2>
            </div>
            <button 
              className="close-btn"
              onClick={handleClose}
              aria-label="Close reading list"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          {/* Stats Summary */}
          <div className="stats-summary">
            <div className="stat-item reading">
              <span className="stat-count">{readingBooks.length}</span>
              <span className="stat-label">Đang đọc</span>
            </div>
            <div className="stat-item read">
              <span className="stat-count">{readBooks.length}</span>
              <span className="stat-label">Đã đọc</span>
            </div>
            <div className="stat-item want">
              <span className="stat-count">{wantBooks.length}</span>
              <span className="stat-label">Muốn đọc</span>
            </div>
          </div>
        </div>

        {/* Body - Scrollable */}
        <div className="panel-body">
          {/* Loading State */}
          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Đang tải danh sách...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="error-state">
              <div className="error-icon">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <h3>Có lỗi xảy ra</h3>
              <p>{error}</p>
            </div>
          )}

          {/* Books Content */}
          {!loading && !error && (
            <>
              {/* Group 1: Đang đọc */}
              <BookGroup 
                title="📖 Đang đọc"
                books={readingBooks}
                emptyMessage="Chưa có sách đang đọc"
                statusColor="reading"
              />

              {/* Group 2: Đã đọc */}
              <BookGroup 
                title="✅ Đã đọc"
                books={readBooks}
                emptyMessage="Chưa có sách đã đọc"
                statusColor="read"
              />

              {/* Group 3: Muốn đọc */}
              <BookGroup 
                title="🔖 Muốn đọc"
                books={wantBooks}
                emptyMessage="Chưa có sách muốn đọc"
                statusColor="want"
              />

              {/* Empty state - Khi không có sách nào */}
              {books.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">
                    <i className="fas fa-book-open"></i>
                  </div>
                  <h3>Danh sách trống</h3>
                  <p>Bạn chưa đánh dấu sách nào. Hãy bắt đầu bằng cách chọn trạng thái cho các cuốn sách bạn quan tâm!</p>
                  <Link to="/books" className="browse-btn" onClick={handleClose}>
                    <i className="fas fa-search"></i>
                    Khám phá sách
                  </Link>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="panel-footer">
          <button className="footer-btn primary" onClick={handleClose}>
            <i className="fas fa-check"></i>
            Xong
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Book Group Component
 * Hiển thị một nhóm sách theo status
 */
const BookGroup = ({ title, books, emptyMessage, statusColor }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  if (books.length === 0) return null;

  return (
    <div className={`book-group ${statusColor}`}>
      <div 
        className="group-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3>
          {title}
          <span className="count">({books.length})</span>
        </h3>
        <button className="toggle-btn">
          <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'}`}></i>
        </button>
      </div>

      {isExpanded && (
        <div className="group-content">
          {books.map(book => (
            <BookItem key={book._id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Book Item Component
 * Hiển thị thông tin một cuốn sách
 */
const BookItem = ({ book }) => {
  return (
    <Link 
      to={`/books/${book._id}`} 
      className="book-item"
    >
      <div className="book-cover">
        <img 
          src={book.cover_front_url || '/placeholder-book.jpg'} 
          alt={book.title}
          onError={(e) => {
            e.target.src = '/placeholder-book.jpg';
          }}
        />
      </div>
      <div className="book-info">
        <h4 className="book-title">{book.title}</h4>
        <p className="book-author">
          <i className="fas fa-user"></i>
          {book.author}
        </p>
        {book.year && (
          <p className="book-year">
            <i className="fas fa-calendar"></i>
            {book.year}
          </p>
        )}
        {book.rating && (
          <div className="book-rating">
            <i className="fas fa-star"></i>
            <span>{book.rating.toFixed(1)}</span>
          </div>
        )}
      </div>
      <div className="book-arrow">
        <i className="fas fa-chevron-right"></i>
      </div>
    </Link>
  );
};

// PropTypes
ReadingListPanel.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  books: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      cover_front_url: PropTypes.string,
      year: PropTypes.number,
      rating: PropTypes.number,
      readingStatus: PropTypes.oneOf(['reading', 'read', 'want'])
    })
  ),
  loading: PropTypes.bool,
  error: PropTypes.string
};

BookGroup.propTypes = {
  title: PropTypes.string.isRequired,
  books: PropTypes.array.isRequired,
  emptyMessage: PropTypes.string.isRequired,
  statusColor: PropTypes.oneOf(['reading', 'read', 'want']).isRequired
};

BookItem.propTypes = {
  book: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    cover_front_url: PropTypes.string,
    year: PropTypes.number,
    rating: PropTypes.number
  }).isRequired
};

export default ReadingListPanel;
