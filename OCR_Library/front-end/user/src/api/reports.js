import api from './client';

/**
 * Report API - Xử lý các request liên quan đến báo cáo sách
 */

/**
 * Tạo báo cáo mới
 * @param {Object} reportData - Dữ liệu báo cáo
 * @param {string} reportData.bookId - ID của sách
 * @param {string} reportData.reportType - Loại báo cáo: 'edit' hoặc 'delete'
 * @param {string} reportData.reason - Lý do báo cáo
 * @param {string} reportData.description - Mô tả chi tiết
 */
export const createReport = async (reportData) => {
  const response = await api.post('/api/reports', {
    book_id: reportData.bookId,
    report_type: reportData.reportType === 'edit' ? 'edit_request' : 'delete_request',
    reason: reportData.reason,
    description: reportData.description
  });
  return response.data;
};

/**
 * Lấy danh sách báo cáo của user hiện tại
 * @param {Object} params - Query parameters
 * @param {string} params.status - Filter theo status: 'pending', 'resolved', 'rejected'
 * @param {number} params.page - Số trang
 * @param {number} params.limit - Số item mỗi trang
 */
export const getMyReports = async (params = {}) => {
  const response = await api.get('/api/reports/my-reports', { params });
  return response.data;
};

/**
 * Lấy báo cáo theo sách
 * @param {string} bookId - ID của sách
 */
export const getReportsByBook = async (bookId) => {
  const response = await api.get(`/api/reports/book/${bookId}`);
  return response.data;
};

/**
 * Lấy tất cả báo cáo (Admin only)
 * @param {Object} params - Query parameters
 */
export const getAllReports = async (params = {}) => {
  const response = await api.get('/api/reports/all', { params });
  return response.data;
};

/**
 * Cập nhật trạng thái báo cáo (Admin only)
 * @param {string} reportId - ID của báo cáo
 * @param {Object} data - Dữ liệu cập nhật
 * @param {string} data.status - Trạng thái mới: 'pending', 'resolved', 'rejected'
 * @param {string} data.adminResponse - Phản hồi từ admin
 */
export const updateReportStatus = async (reportId, data) => {
  const response = await api.put(`/api/reports/${reportId}`, data);
  return response.data;
};
