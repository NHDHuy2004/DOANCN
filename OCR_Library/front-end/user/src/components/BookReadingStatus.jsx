import { useState, useEffect } from 'react';
import { updateReadingStatus, getReadingStatus } from '../api/readingStatus';
import { toast } from 'react-toastify';
import PropTypes from 'prop-types';
import './BookReadingStatus.css';

/**
 * Component quản lý trạng thái đọc sách
 * 
 * UX Behavior:
 * 1. Khi user click "Đã đọc":
 *    - Nếu chưa active → chuyển sang active, bỏ trạng thái "Muốn đọc"
 *    - Hiển thị icon check, màu xanh lá, shadow nhẹ
 *    - Toast: "✅ Đã đánh dấu là đã đọc!"
 *    - Gọi API update status = 'read'
 *    - Nếu đã active → không làm gì, toast: "ℹ️ Bạn đã đánh dấu trước đó"
 * 
 * 2. Khi user click "Muốn đọc":
 *    - Nếu chưa active → chuyển sang active, bỏ trạng thái "Đã đọc"
 *    - Hiển thị icon bookmark, màu cam, shadow nhẹ
 *    - Toast: "🔖 Đã thêm vào danh sách muốn đọc!"
 *    - Gọi API update status = 'want'
 *    - Nếu đã active → không làm gì, toast: "ℹ️ Đã đặt trước đó"
 * 
 * 3. Khi user click "Đang đọc":
 *    - Luôn active mặc định nếu không có trạng thái read/want
 *    - Click vào → chuyển về trạng thái reading (bỏ read/want)
 *    - Toast: "📖 Đã chuyển về trạng thái đang đọc"
 * 
 * 4. Logic chung:
 *    - Chỉ một trạng thái được active tại một thời điểm
 *    - Optimistic update: UI cập nhật ngay, sau đó mới gọi API
 *    - Nếu API fail → rollback về trạng thái cũ, hiển thị toast lỗi
 */
const BookReadingStatus = ({ bookId, initialStatus = 'reading' }) => {
  // State quản lý trạng thái đọc: 'reading' | 'read' | 'want'
  const [status, setStatus] = useState(initialStatus);
  const [loading, setLoading] = useState(false);
  const [previousStatus, setPreviousStatus] = useState(initialStatus);

  // Fetch trạng thái từ server khi component mount
  useEffect(() => {
    if (!bookId) return;
    
    const fetchStatus = async () => {
      try {
        const response = await getReadingStatus(bookId);
        if (response?.success && response?.status) {
          setStatus(response.status);
          setPreviousStatus(response.status);
        }
      } catch (error) {
        // Nếu không có status trên server, giữ nguyên initialStatus
        console.log('No reading status found, using initial status');
      }
    };

    fetchStatus();
  }, [bookId]);

  /**
   * Hàm lưu trạng thái vào database (mô phỏng API call)
   * @param {string} newStatus - Trạng thái mới: 'reading' | 'read' | 'want'
   */
  const saveToDatabase = async (newStatus) => {
    try {
      setLoading(true);
      
      // Mô phỏng API call với setTimeout
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      // Gọi API thực tế
      const response = await updateReadingStatus(bookId, newStatus);
      
      if (response.success) {
        // Cập nhật previous status sau khi save thành công
        setPreviousStatus(newStatus);
        console.log(`✅ Saved reading status: ${newStatus} for book ${bookId}`);
      } else {
        throw new Error('Failed to update reading status');
      }
    } catch (error) {
      console.error('❌ Error saving reading status:', error);
      
      // Rollback về trạng thái cũ nếu API fail
      setStatus(previousStatus);
      toast.error('❌ Không thể cập nhật trạng thái. Vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Xử lý khi click button "Đang đọc"
   */
  const handleReadingClick = () => {
    // Nếu đã là reading → không làm gì
    if (status === 'reading') {
      toast.info('ℹ️ Sách đang trong trạng thái "Đang đọc"');
      return;
    }

    // Optimistic update: cập nhật UI ngay
    setStatus('reading');
    
    // Hiển thị toast
    toast.success('📖 Đã chuyển về trạng thái đang đọc');
    
    // Gọi API để lưu vào database
    saveToDatabase('reading');
  };

  /**
   * Xử lý khi click button "Đã đọc"
   */
  const handleReadClick = () => {
    // Nếu đã là read → không làm gì
    if (status === 'read') {
      toast.info('ℹ️ Bạn đã đánh dấu trước đó');
      return;
    }

    // Optimistic update: cập nhật UI ngay
    setStatus('read');
    
    // Hiển thị toast
    toast.success('✅ Đã đánh dấu là đã đọc!');
    
    // Gọi API để lưu vào database
    saveToDatabase('read');
  };

  /**
   * Xử lý khi click button "Muốn đọc"
   */
  const handleWantClick = () => {
    // Nếu đã là want → không làm gì
    if (status === 'want') {
      toast.info('ℹ️ Đã đặt trước đó');
      return;
    }

    // Optimistic update: cập nhật UI ngay
    setStatus('want');
    
    // Hiển thị toast
    toast.success('🔖 Đã thêm vào danh sách muốn đọc!');
    
    // Gọi API để lưu vào database
    saveToDatabase('want');
  };

  return (
    <div className="reading-status-section">
      <p className="section-label">Trạng thái đọc</p>
      <div className="status-buttons">
        {/* Button "Đang đọc" */}
        <button
          className={`status-btn ${status === 'reading' ? 'active reading' : ''} ${loading ? 'loading' : ''}`}
          onClick={handleReadingClick}
          disabled={loading}
        >
          <i className="fas fa-book-open"></i>
          Đang đọc
        </button>

        {/* Button "Đã đọc" */}
        <button
          className={`status-btn ${status === 'read' ? 'active read' : ''} ${loading ? 'loading' : ''}`}
          onClick={handleReadClick}
          disabled={loading}
        >
          <i className="fas fa-check-circle"></i>
          Đã đọc
        </button>

        {/* Button "Muốn đọc" */}
        <button
          className={`status-btn ${status === 'want' ? 'active want' : ''} ${loading ? 'loading' : ''}`}
          onClick={handleWantClick}
          disabled={loading}
        >
          <i className="fas fa-bookmark"></i>
          Muốn đọc
        </button>
      </div>
    </div>
  );
};

BookReadingStatus.propTypes = {
  bookId: PropTypes.string.isRequired,
  initialStatus: PropTypes.oneOf(['reading', 'read', 'want']),
};

export default BookReadingStatus;
