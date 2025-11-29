import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import ReadingListPanel from './ReadingListPanel';
import { getAllBooks } from '../api/books';
import { getUserReadingStatuses } from '../api/readingStatus';
import './ReadingListButton.css';

/**
 * Reading List Button Component
 * 
 * Button hiển thị ở Navbar để mở Reading List Panel
 * Tự động fetch danh sách sách + reading status khi mở
 * 
 * Features:
 * - Badge hiển thị tổng số sách trong danh sách
 * - Loading state khi fetch data
 * - Error handling
 * - Automatic data refresh
 */
const ReadingListButton = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);

  // Fetch initial count khi component mount
  useEffect(() => {
    fetchReadingStatusCount();
  }, []);

  // Fetch full data khi mở panel
  useEffect(() => {
    if (isPanelOpen) {
      fetchBooksWithStatus();
    }
  }, [isPanelOpen]);

  /**
   * Fetch số lượng sách trong reading list (lightweight)
   */
  const fetchReadingStatusCount = async () => {
    try {
      const statuses = await getUserReadingStatuses();
      const count = Object.keys(statuses).length;
      setTotalCount(count);
    } catch (err) {
      console.error('Error fetching reading status count:', err);
    }
  };

  /**
   * Fetch danh sách sách đầy đủ + reading status
   */
  const fetchBooksWithStatus = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch song song: books + reading statuses
      const [allBooks, statuses] = await Promise.all([
        getAllBooks(),
        getUserReadingStatuses()
      ]);

      // Merge reading status vào books
      const booksWithStatus = allBooks
        .filter(book => statuses[book._id]) // Chỉ lấy sách có status
        .map(book => ({
          ...book,
          readingStatus: statuses[book._id]
        }));

      setBooks(booksWithStatus);
      setTotalCount(booksWithStatus.length);
    } catch (err) {
      console.error('Error fetching books with status:', err);
      setError('Không thể tải danh sách đọc. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPanel = () => {
    setIsPanelOpen(true);
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
  };

  // Refresh data khi panel đóng (để update count nếu có thay đổi)
  const handlePanelClose = () => {
    handleClosePanel();
    // Refresh count sau khi đóng
    setTimeout(() => {
      fetchReadingStatusCount();
    }, 300);
  };

  return (
    <>
      {/* Button */}
      <button 
        className="reading-list-btn"
        onClick={handleOpenPanel}
        aria-label="Open reading list"
        title="Danh sách đọc"
      >
        <i className="fas fa-book-reader"></i>
        <span className="btn-text">Danh sách đọc</span>
        {totalCount > 0 && (
          <span className="reading-count-badge">{totalCount}</span>
        )}
      </button>

      {/* Panel */}
      <ReadingListPanel 
        isOpen={isPanelOpen}
        onClose={handlePanelClose}
        books={books}
        loading={loading}
        error={error}
      />
    </>
  );
};

ReadingListButton.propTypes = {};

export default ReadingListButton;
