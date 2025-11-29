import React from 'react';
import '../styles/buttons.css';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, type = 'warning' }) => {
  if (!isOpen) return null;

  const icons = {
    warning: 'fas fa-exclamation-triangle',
    danger: 'fas fa-exclamation-circle',
    info: 'fas fa-info-circle',
    success: 'fas fa-check-circle'
  };

  const colors = {
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    success: '#10b981'
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '450px' }}>
        <div className="modal-body">
          <div className="confirm-dialog">
            <i className={icons[type]} style={{ color: colors[type] }}></i>
            <h3>{title || 'Xác nhận'}</h3>
            <p>{message || 'Bạn có chắc chắn muốn thực hiện hành động này?'}</p>
            <div className="btn-group" style={{ justifyContent: 'center', marginTop: '20px' }}>
              <button
                className="btn secondary"
                onClick={onClose}
              >
                <i className="fas fa-times"></i> Hủy
              </button>
              <button
                className={`btn ${type === 'danger' || type === 'warning' ? 'danger' : type}`}
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
              >
                <i className="fas fa-check"></i> Xác nhận
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
