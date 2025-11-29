import api from './client';

/**
 * API Functions cho Reading Status
 * Xử lý các trạng thái đọc: reading, read, want
 * 
 * 🔧 DEVELOPMENT MODE:
 * Để test mà không cần backend, uncomment dòng dưới:
 * export * from './readingStatusMock';
 * 
 * Khi backend ready, comment lại dòng mock và uncomment code bên dưới.
 */

// ============ USE MOCK DATA (ENABLED) ============
export * from './readingStatusMock';
// ============ END MOCK MODE ============

// ============ REAL API (DISABLED - UNCOMMENT WHEN BACKEND READY) ============
/*
export const getReadingStatus = async (bookId) => {
  try {
    const response = await api.get(`/reading-status/${bookId}`);
    return response.data;
  } catch (error) {
    console.error('Error getting reading status:', error);
    throw error;
  }
};

export const updateReadingStatus = async (bookId, status) => {
  try {
    const response = await api.put(`/reading-status/${bookId}`, { status });
    return response.data;
  } catch (error) {
    console.error('Error updating reading status:', error);
    throw error;
  }
};

export const removeReadingStatus = async (bookId) => {
  try {
    const response = await api.delete(`/reading-status/${bookId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing reading status:', error);
    throw error;
  }
};
*/
