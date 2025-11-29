import React, { useState, useEffect } from 'react';
import '../styles/buttons.css';

const UserModal = ({ isOpen, onClose, onSave, user = null, roles = [], mode = 'create' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    roleId: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && mode === 'edit') {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        password: '', // Don't show password
        roleId: user.role_id || user.roleId || ''
      });
    } else {
      resetForm();
    }
  }, [user, mode, isOpen]);

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      roleId: ''
    });
    setErrors({});
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập tên người dùng';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (mode === 'create' && !formData.password) {
      newErrors.password = 'Vui lòng nhập mật khẩu';
    } else if (formData.password && formData.password.length < 6) {
      newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    if (!formData.roleId) {
      newErrors.roleId = 'Vui lòng chọn vai trò';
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
      console.error('Error saving user:', error);
      setErrors({ submit: error.response?.data?.error || 'Có lỗi xảy ra. Vui lòng thử lại.' });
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
            <i className={mode === 'edit' ? 'fas fa-user-edit' : 'fas fa-user-plus'}></i>
            {mode === 'edit' ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}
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
                Họ và tên <span className="required">*</span>
              </label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nhập họ và tên"
              />
              {errors.name && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
                disabled={mode === 'edit'} // Can't change email
              />
              {errors.email && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>
                Mật khẩu {mode === 'create' && <span className="required">*</span>}
                {mode === 'edit' && <small style={{ color: '#6b7280', fontWeight: 'normal' }}> (Để trống nếu không đổi)</small>}
              </label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                placeholder={mode === 'edit' ? 'Nhập mật khẩu mới (nếu muốn đổi)' : 'Nhập mật khẩu'}
              />
              {errors.password && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.password}</span>}
            </div>

            <div className="form-group">
              <label>
                Vai trò <span className="required">*</span>
              </label>
              <select
                name="roleId"
                className="form-control"
                value={formData.roleId}
                onChange={handleChange}
              >
                <option value="">-- Chọn vai trò --</option>
                {roles.map(role => (
                  <option key={role._id || role.id} value={role._id || role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
              {errors.roleId && <span style={{ color: '#ef4444', fontSize: '13px' }}>{errors.roleId}</span>}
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
                  {mode === 'edit' ? 'Cập nhật' : 'Tạo người dùng'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
