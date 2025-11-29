import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBook } from '../api/books';
import { createReport } from '../api/reports';
import { toast } from 'react-toastify';
import ReportModal from '../components/ReportModal';
import BookReadingStatus from '../components/BookReadingStatus';
import './BookDetail.css';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        console.log('🔍 Fetching book with id:', id);
        const res = await getBook(id);
        console.log('📖 Full response:', res);
        console.log('📖 Response data:', res.data);
        console.log('📖 Response success:', res.data?.success);
        console.log('📖 Response book:', res.data?.book);
        
        if (res.data?.success && res.data?.book) {
          setBook(res.data.book);
          setSelectedImage(res.data.book.cover_front_url || '/placeholder-book.jpg');
        } else {
          console.error('❌ Invalid response structure:', res.data);
          setError(res.data?.error || 'Không tìm thấy sách');
        }
      } catch (e) {
        console.error('❌ Error fetching book:', e);
        console.error('❌ Error response:', e?.response);
        setError(e?.response?.data?.error || 'Không tìm thấy sách');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleReportSubmit = async (reportData) => {
    try {
      await createReport(reportData);
      toast.success('✅ Báo cáo đã được gửi thành công!');
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('❌ Không thể gửi báo cáo. Vui lòng thử lại!');
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="book-detail-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner-border text-primary" role="status">
              <span className="sr-only">Đang tải...</span>
            </div>
            <p>Đang tải thông tin sách...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="book-detail-page">
        <div className="container">
          <div className="error-container">
            <div className="error-icon">
              <i className="fas fa-exclamation-circle"></i>
            </div>
            <h3>{error}</h3>
            <Link to="/books" className="btn btn-primary">
              <i className="fas fa-arrow-left"></i> Quay lại danh sách
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!book) return null;

  const images = [
    book.cover_front_url,
    book.cover_inner_url,
    book.cover_back_url
  ].filter(Boolean);

  const authors = Array.isArray(book.authors) 
    ? book.authors.join(', ') 
    : book.authors || 'Chưa rõ tác giả';

  // Truncate description for preview
  const descriptionPreview = book.description?.length > 300 
    ? book.description.substring(0, 300) + '...' 
    : book.description;

  return (
    <div className="book-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/"><i className="fas fa-home"></i> Trang chủ</Link>
          <span className="separator">/</span>
          <Link to="/books">Danh sách sách</Link>
          <span className="separator">/</span>
          <span className="current">{book.title}</span>
        </nav>

        {/* Book Detail Content */}
        <div className="book-detail-container">
          {/* Left: Images */}
          <div className="book-images">
            <div className="main-image">
              <img src={selectedImage} alt={book.title} />
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className={`thumbnail ${selectedImage === img ? 'active' : ''}`}
                    onClick={() => setSelectedImage(img)}
                  >
                    <img src={img} alt={`${book.title} - ${index + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info - Modern Minimalist */}
          <div className="book-info-section">
            {/* Header with Report Button */}
            <div className="book-header">
              <h1 className="book-title">{book.title}</h1>
              <button 
                className="report-issue-btn"
                onClick={() => setIsReportModalOpen(true)}
                title="Báo cáo vấn đề với sách này"
              >
                <i className="fas fa-exclamation-circle"></i>
                <span>Report Issue</span>
              </button>
            </div>

            {/* Author */}
            <div className="book-author">
              <i className="fas fa-user-edit"></i>
              <span>{authors}</span>
            </div>

            {/* Rating */}
            <div className="book-rating">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <span className="rating-text">5.0</span>
              <span className="rating-count">(128 đánh giá)</span>
            </div>

            {/* Essential Info Only */}
            <div className="book-meta-info">
              {book.year_published && (
                <div className="meta-row">
                  <i className="fas fa-calendar-alt"></i>
                  <span className="meta-label">Năm xuất bản</span>
                  <span className="meta-value">{book.year_published}</span>
                </div>
              )}
              {book.publisher && (
                <div className="meta-row">
                  <i className="fas fa-building"></i>
                  <span className="meta-label">Nhà xuất bản</span>
                  <span className="meta-value">{book.publisher}</span>
                </div>
              )}
              {book.isbn && (
                <div className="meta-row">
                  <i className="fas fa-barcode"></i>
                  <span className="meta-label">ISBN</span>
                  <span className="meta-value">{book.isbn}</span>
                </div>
              )}
            </div>

            {/* Reading Status */}
            {/* Reading Status - Component mới */}
            <BookReadingStatus 
              bookId={id} 
              initialStatus="reading" 
            />
          </div>
        </div>

        {/* Description Section */}
        {book.description && (
          <div className="book-description-section">
            <h2 className="section-title">
              <i className="fas fa-align-left"></i> Mô tả sách
            </h2>
            <div className="description-content">
              <p>
                {showFullDescription ? book.description : descriptionPreview}
              </p>
              {book.description?.length > 300 && (
                <button 
                  className="show-more-btn"
                  onClick={() => setShowFullDescription(!showFullDescription)}
                >
                  {showFullDescription ? (
                    <>
                      <i className="fas fa-chevron-up"></i> Thu gọn
                    </>
                  ) : (
                    <>
                      <i className="fas fa-chevron-down"></i> Xem thêm
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        book={{
          id: book._id,
          title: book.title,
          authors: authors,
          cover_front_url: book.cover_front_url
        }}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
}
