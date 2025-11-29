import React, { useState } from 'react';
import './ReportModal.css';

/**
 * ReportModal - Modal báo cáo vấn đề với sách
 * Thiết kế tối giản, hiện đại, dễ sử dụng
 */
export default function ReportModal({ isOpen, onClose, book, onSubmit }) {
  const [reportType, setReportType] = useState('edit'); // 'edit' hoặc 'delete'
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Danh sách lý do
  const reasons = {
    edit: [
      'Thông tin sai',
      'Thiếu thông tin',
      'Tác giả không chính xác',
      'Năm xuất bản sai',
      'Mô tả không đúng',
      'Khác...'
    ],
    delete: [
      'Sách trùng lặp',
      'Sách không tồn tại',
      'Nội dung không phù hợp',
      'Vi phạm bản quyền',
      'Khác...'
    ]
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!reason || !description.trim()) {
      alert('Vui lòng chọn lý do và nhập mô tả chi tiết');
      return;
    }

    setIsSubmitting(true);

    try {
      // Gọi callback submit
      await onSubmit({
        bookId: book.id,
        reportType,
        reason,
        description: description.trim()
      });

      // Hiển thị trạng thái thành công
      setIsSuccess(true);

      // Đóng modal sau 2 giây
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Không thể gửi báo cáo. Vui lòng thử lại!');
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    // Reset form
    setReportType('edit');
    setReason('');
    setDescription('');
    setIsSubmitting(false);
    setIsSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="report-modal-overlay" onClick={handleClose}>
      <div className="report-modal" onClick={(e) => e.stopPropagation()}>
        {!isSuccess ? (
          <>
            {/* Header */}
            <div className="report-modal-header">
              <h2>
                <i className="fas fa-exclamation-circle"></i>
                Báo cáo vấn đề
              </h2>
              <button className="close-btn" onClick={handleClose} aria-label="Close">
                <i className="fas fa-times"></i>
              </button>
            </div>

            {/* Body */}
            <div className="report-modal-body">
              {/* Book Info - Minimal */}
              <div className="book-info-mini">
                <img src={book.cover_front_url || '/placeholder-book.jpg'} alt={book.title} />
                <div className="book-info-text">
                  <h3>{book.title}</h3>
                  <p>{book.authors}</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Report Type Selection */}
                <div className="form-group">
                  <label className="form-label">Loại yêu cầu</label>
                  <div className="report-type-buttons">
                    <button
                      type="button"
                      className={`type-btn ${reportType === 'edit' ? 'active' : ''}`}
                      onClick={() => {
                        setReportType('edit');
                        setReason('');
                      }}
                    >
                      <i className="fas fa-edit"></i>
                      <span>Yêu cầu chỉnh sửa</span>
                    </button>
                    <button
                      type="button"
                      className={`type-btn ${reportType === 'delete' ? 'active' : ''}`}
                      onClick={() => {
                        setReportType('delete');
                        setReason('');
                      }}
                    >
                      <i className="fas fa-trash-alt"></i>
                      <span>Yêu cầu xóa</span>
                    </button>
                  </div>
                </div>

                {/* Reason Selection */}
                <div className="form-group">
                  <label htmlFor="reason" className="form-label">
                    Lý do <span className="required">*</span>
                  </label>
                  <select
                    id="reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="form-select"
                    required
                  >
                    <option value="">-- Chọn lý do --</option>
                    {reasons[reportType].map((r, index) => (
                      <option key={index} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="form-group">
                  <label htmlFor="description" className="form-label">
                    Mô tả chi tiết <span className="required">*</span>
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-textarea"
                    rows="5"
                    placeholder={
                      reportType === 'edit'
                        ? 'Vui lòng mô tả chi tiết thông tin cần chỉnh sửa và đề xuất nội dung đúng...'
                        : 'Vui lòng giải thích lý do yêu cầu xóa sách này...'
                    }
                    required
                    maxLength={1000}
                  ></textarea>
                  <div className="char-count">
                    {description.length}/1000 ký tự
                  </div>
                </div>

                {/* Actions */}
                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleClose}
                    disabled={isSubmitting}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner fa-spin"></i> Đang gửi...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i> Gửi yêu cầu
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : (
          // Success State
          <div className="report-modal-success">
            <div className="success-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <h2>Gửi yêu cầu thành công!</h2>
            <p>
              Cảm ơn bạn đã báo cáo. Yêu cầu của bạn đã được ghi nhận và sẽ được xử lý trong thời gian sớm nhất.
            </p>
            <button className="btn btn-primary" onClick={handleClose}>
              Đóng
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
