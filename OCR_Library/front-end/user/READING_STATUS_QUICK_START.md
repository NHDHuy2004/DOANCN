# 📚 Reading Status - Quick Start Guide

## 🚀 Cách sử dụng Component

### 1. Import Component

```jsx
import BookReadingStatus from '../components/BookReadingStatus';
```

### 2. Sử dụng trong JSX

```jsx
<BookReadingStatus 
  bookId={bookId}              // Required: ID của sách
  initialStatus="reading"      // Optional: 'reading' | 'read' | 'want'
/>
```

---

## 🎯 Behavior Summary

### Button "Đang đọc" (Reading - Blue 📖)
- **Click lần đầu**: Chuyển sang màu xanh dương, hiển thị toast "📖 Đã chuyển về trạng thái đang đọc"
- **Click lại**: Toast "ℹ️ Sách đang trong trạng thái 'Đang đọc'"
- **API**: `PUT /reading-status/:bookId { status: 'reading' }`

### Button "Đã đọc" (Read - Green ✅)
- **Click lần đầu**: Chuyển sang màu xanh lá, hiển thị toast "✅ Đã đánh dấu là đã đọc!"
- **Click lại**: Toast "ℹ️ Bạn đã đánh dấu trước đó"
- **API**: `PUT /reading-status/:bookId { status: 'read' }`

### Button "Muốn đọc" (Want - Orange 🔖)
- **Click lần đầu**: Chuyển sang màu cam, hiển thị toast "🔖 Đã thêm vào danh sách muốn đọc!"
- **Click lại**: Toast "ℹ️ Đã đặt trước đó"
- **API**: `PUT /reading-status/:bookId { status: 'want' }`

---

## 🎨 Visual States

| State | Color | Icon | Active Style |
|-------|-------|------|-------------|
| **Đang đọc** | Blue (#3b82f6) | `fa-book-open` | Gradient + Shadow |
| **Đã đọc** | Green (#10b981) | `fa-check-circle` | Gradient + Shadow |
| **Muốn đọc** | Orange (#f59e0b) | `fa-bookmark` | Gradient + Shadow |
| Inactive | Gray (theme) | Same icon | No shadow |

---

## 🔧 API Endpoints Required

### Backend cần implement:

```javascript
// GET - Lấy trạng thái đọc
GET /api/reading-status/:bookId
Response: { success: true, status: 'reading' | 'read' | 'want' | null }

// PUT - Cập nhật trạng thái
PUT /api/reading-status/:bookId
Body: { status: 'reading' | 'read' | 'want' }
Response: { success: true, message: 'Updated' }

// DELETE - Xóa trạng thái (optional)
DELETE /api/reading-status/:bookId
Response: { success: true }
```

---

## 🎬 Animation Flow

```
User Click → Optimistic Update (0ms)
    ↓
UI Changes (0-300ms)
├─ Button scale animation
├─ Icon pulse effect
└─ Shadow fade in
    ↓
Toast Notification (0-200ms)
    ↓
API Call (500ms delay)
├─ Loading shimmer effect
└─ Success/Error handling
    ↓
Final State
├─ Success: Keep new state
└─ Error: Rollback + Error toast
```

---

## ⚡ Features

- ✅ **Optimistic Updates**: UI responds instantly
- ✅ **Error Handling**: Auto-rollback on API failure
- ✅ **Loading States**: Shimmer animation during API call
- ✅ **Toast Notifications**: User feedback for every action
- ✅ **Mutually Exclusive**: Only one status active at a time
- ✅ **Responsive Design**: Mobile & desktop optimized
- ✅ **Dark Mode**: Auto-adapts to theme
- ✅ **Accessibility**: Keyboard navigation + focus states

---

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-router-dom": "^6.x",
  "react-toastify": "^9.x",
  "axios": "^1.x"
}
```

---

## 🧪 Quick Test

1. **Mở trang Book Detail** → Xem 3 buttons
2. **Click "Đã đọc"** → Button chuyển xanh lá + toast xuất hiện
3. **Click "Muốn đọc"** → Button chuyển cam, "Đã đọc" inactive
4. **Click "Đã đọc" lại** → Toast "ℹ️ Bạn đã đánh dấu trước đó"
5. **Kiểm tra Network tab** → Xem API calls

---

## 🎓 Example Integration

```jsx
// BookDetail.jsx
import BookReadingStatus from '../components/BookReadingStatus';

export default function BookDetail() {
  const { id } = useParams();

  return (
    <div className="book-detail">
      {/* Book info */}
      
      {/* Reading Status */}
      <BookReadingStatus bookId={id} />
      
      {/* Other sections */}
    </div>
  );
}
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Buttons không đổi màu | Check `BookReadingStatus.css` imported |
| Toast không hiện | Verify `ToastContainer` in App.jsx |
| API lỗi 404 | Backend chưa implement endpoints |
| Màu sai ở dark mode | Check CSS variables in `theme.css` |

---

## 📄 Full Documentation

Xem chi tiết: [READING_STATUS_DOCUMENTATION.md](./READING_STATUS_DOCUMENTATION.md)

---

**Created by:** Senior React Developer  
**Date:** 2025-11-29  
**Version:** 1.0.0
