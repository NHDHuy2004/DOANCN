import React, { useState, useEffect } from 'react';
import '../styles/buttons.css';

const BookModal = ({ isOpen, onClose, onSave, book = null, mode = 'create' }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    publisher: '',
    published_year: '',
    category: '',
    description: '',
    quantity: 1,
    image_url: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (book && mode === 'edit') {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        isbn: book.isbn || '',
        publisher: book.publisher || '',
        published_year: book.published_year || '',
        category: book.category || '',
        description: book.description || '',
        quantity: book.quantity || 1,
        image_url: book.image_url || ''
      });
    } else {
      resetForm();
    }
  }, [book, mode, isOpen]);

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      publisher: '',
      published_year: '',
      category: '',
      description: '',
      quantity: 1,
      image_url: ''
    });
    setErrors({});
  };

  const categories = [
    'Văn học',
    'Khoa học',
    'Lịch sử',
    'Triết học',
    'Kinh tế',
    'Công nghệ',
    'Nghệ thuật',
    'Tâm lý',
    'Giáo dục',
    'Thiếu nhi',
    'Ngoại ngữ',
    'Kỹ năng sống',
    'Khác'
  ];

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Vui lòng nhập tên sách';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Vui lòng nhập tên tác giả';
    }

    if (!formData.isbn.trim()) {
      newErrors.isbn = 'Vui lòng nhập ISBN';
    } else if (!/^[\d-]+$/.test(formData.isbn)) {
      newErrors.isbn = 'ISBN chỉ chứa số và dấu gạch ngang';
    }

    if (formData.published_year && !/^\d{4}$/.test(formData.published_year)) {
      newErrors.published_year = 'Năm xuất bản không hợp lệ';
    }

    if (!formData.category) {
      newErrors.category = 'Vui lòng chọn thể loại';
    }

    if (formData.quantity < 1) {
      newErrors.quantity = 'Số lượng phải lớn hơn 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await onSave(formData, mode);
      resetForm();
      onClose();
    } catch (error) {
      console.error('Error saving book:', error);
      setErrors({ submit: 'Có lỗi xảy ra. Vui lòng thử lại.' });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            <i className={mode === 'edit' ? 'fas fa-edit' : 'fas fa-plus-circle'}></i>
            {mode === 'edit' ? 'Chỉnh sửa sách' : 'Thêm sách mới'}
          </h2>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {errors.submit && (
              <div style={{
                background: '#fee2e2',
                color: '#991b1b',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px'
              }}>
                {errors.submit}
              </div>
            )}

            <div className="form-group">
              <label>
                Tên sách <span className="required">*</span>
              </label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                placeholder="Nhập tên sách"
              />
              {errors.title && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.title}</span>}
            </div>

            <div className="form-group">
              <label>
                Tác giả <span className="required">*</span>
              </label>
              <input
                type="text"
                name="author"
                className="form-control"
                value={formData.author}
                onChange={handleChange}
                placeholder="Nhập tên tác giả"
              />
              {errors.author && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.author}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>
                  ISBN <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="isbn"
                  className="form-control"
                  value={formData.isbn}
                  onChange={handleChange}
                  placeholder="978-3-16-148410-0"
                />
                {errors.isbn && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.isbn}</span>}
              </div>

              <div className="form-group">
                <label>Năm xuất bản</label>
                <input
                  type="text"
                  name="published_year"
                  className="form-control"
                  value={formData.published_year}
                  onChange={handleChange}
                  placeholder="2024"
                  maxLength="4"
                />
                {errors.published_year && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.published_year}</span>}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label>Nhà xuất bản</label>
                <input
                  type="text"
                  name="publisher"
                  className="form-control"
                  value={formData.publisher}
                  onChange={handleChange}
                  placeholder="Nhập nhà xuất bản"
                />
              </div>

              <div className="form-group">
                <label>Số lượng</label>
                <input
                  type="number"
                  name="quantity"
                  className="form-control"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                />
                {errors.quantity && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.quantity}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>
                Thể loại <span className="required">*</span>
              </label>
              <select
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">-- Chọn thể loại --</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.category}</span>}
            </div>

            <div className="form-group">
              <label>URL hình ảnh</label>
              <input
                type="url"
                name="image_url"
                className="form-control"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="form-group">
              <label>Mô tả</label>
              <textarea
                name="description"
                className="form-control"
                value={formData.description}
                onChange={handleChange}
                placeholder="Nhập mô tả về sách"
                rows="4"
              ></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn secondary"
              onClick={onClose}
              disabled={loading}
            >
              <i className="fas fa-times"></i> Hủy
            </button>
            <button
              type="submit"
              className="btn success"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Đang lưu...
                </>
              ) : (
                <>
                  <i className="fas fa-save"></i>
                  {mode === 'edit' ? 'Cập nhật' : 'Thêm sách'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookModal;
