/**
 * Mock Implementation cho Reading Status API
 * Sử dụng localStorage để simulate database
 * 
 * Cách dùng:
 * 1. Comment/uncomment import trong readingStatus.js:
 *    // import { updateReadingStatus } from './readingStatus'; 
 *    import { updateReadingStatus } from './readingStatusMock';
 * 
 * 2. Component sẽ hoạt động bình thường với localStorage
 */

const STORAGE_KEY = 'reading_status_mock';

/**
 * Get all reading statuses from localStorage
 */
const getAllStatuses = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return {};
  }
};

/**
 * Save all statuses to localStorage
 */
const saveAllStatuses = (statuses) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * Simulate API delay
 */
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Mock: Get reading status for a book
 */
export const getReadingStatus = async (bookId) => {
  await delay(300); // Simulate network delay

  const statuses = getAllStatuses();
  const status = statuses[bookId] || null;

  console.log(`📚 [MOCK] Get status for book ${bookId}:`, status);

  return {
    success: true,
    status,
    message: 'Reading status retrieved successfully'
  };
};

/**
 * Mock: Update reading status
 */
export const updateReadingStatus = async (bookId, status) => {
  await delay(500); // Simulate network delay

  // Validate status
  const validStatuses = ['reading', 'read', 'want'];
  if (!validStatuses.includes(status)) {
    console.error(`❌ [MOCK] Invalid status: ${status}`);
    throw new Error('Invalid status. Must be: reading, read, or want');
  }

  // Get current statuses
  const statuses = getAllStatuses();

  // Update status
  statuses[bookId] = status;

  // Save to localStorage
  saveAllStatuses(statuses);

  console.log(`✅ [MOCK] Updated book ${bookId} status to:`, status);
  console.log('📦 [MOCK] All statuses:', statuses);

  return {
    success: true,
    status,
    message: `Reading status updated to '${status}'`
  };
};

/**
 * Mock: Remove reading status
 */
export const removeReadingStatus = async (bookId) => {
  await delay(400);

  const statuses = getAllStatuses();
  delete statuses[bookId];
  saveAllStatuses(statuses);

  console.log(`🗑️ [MOCK] Removed status for book ${bookId}`);

  return {
    success: true,
    message: 'Reading status removed successfully'
  };
};

/**
 * Mock: Get all reading statuses for current user
 * Returns object: { bookId: status }
 */
export const getUserReadingStatuses = async () => {
  await delay(300);

  const statuses = getAllStatuses();

  console.log('📚 [MOCK] Get all user reading statuses:', statuses);

  return statuses; // Returns { "bookId1": "read", "bookId2": "want", ... }
};

/**
 * Mock: Get all books with specific status
 * (Bonus function for future features)
 */
export const getBooksByStatus = async (status) => {
  await delay(400);

  const statuses = getAllStatuses();
  const bookIds = Object.keys(statuses).filter(
    bookId => statuses[bookId] === status
  );

  console.log(`📚 [MOCK] Books with status '${status}':`, bookIds);

  return {
    success: true,
    bookIds,
    count: bookIds.length
  };
};

/**
 * Mock: Get reading statistics
 * (Bonus function for dashboard)
 */
export const getReadingStats = async () => {
  await delay(300);

  const statuses = getAllStatuses();
  const stats = {
    reading: 0,
    read: 0,
    want: 0,
    total: 0
  };

  Object.values(statuses).forEach(status => {
    if (stats.hasOwnProperty(status)) {
      stats[status]++;
      stats.total++;
    }
  });

  console.log('📊 [MOCK] Reading statistics:', stats);

  return {
    success: true,
    stats
  };
};

/**
 * Mock: Clear all reading statuses
 * (For testing purposes)
 */
export const clearAllStatuses = () => {
  localStorage.removeItem(STORAGE_KEY);
  console.log('🗑️ [MOCK] Cleared all reading statuses');
};

// Log để debug
console.log('🔧 [MOCK] Reading Status Mock API loaded');
console.log('📦 [MOCK] Current localStorage:', getAllStatuses());
