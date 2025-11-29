# 📚 Reading Status Feature - Tài liệu Chức năng

## 📋 Tổng quan

Component **BookReadingStatus** quản lý trạng thái đọc sách với 3 trạng thái:
- 📖 **Đang đọc** (reading) - Màu xanh dương
- ✅ **Đã đọc** (read) - Màu xanh lá
- 🔖 **Muốn đọc** (want) - Màu cam

## 🎯 UX Behavior - Hành vi người dùng

### 1️⃣ Khi user click vào nút "Đang đọc" (Reading)

**Trường hợp 1: Trạng thái hiện tại KHÔNG phải "Đang đọc"**

```
User click → UI update ngay lập tức (Optimistic Update)
├─ Button "Đang đọc" chuyển sang ACTIVE
│  ├─ Background: Linear gradient xanh dương (#3b82f6 → #2563eb)
│  ├─ Icon: fa-book-open màu trắng
│  ├─ Shadow: 0 4px 16px rgba(59, 130, 246, 0.3)
│  └─ Animation: Scale 1.0 → 1.05 → 1.0 (300ms)
│
├─ Button "Đã đọc" & "Muốn đọc" chuyển về INACTIVE
│  ├─ Background: var(--bg-secondary)
│  ├─ Color: var(--text-secondary)
│  └─ No shadow
│
├─ Toast hiển thị: "📖 Đã chuyển về trạng thái đang đọc"
│
└─ API Call: PUT /reading-status/:bookId { status: 'reading' }
   ├─ Success → Lưu previousStatus = 'reading'
   ├─ Error → Rollback về trạng thái cũ + Toast lỗi
   └─ Loading state: Shimmer effect + opacity 0.7
```

**Trường hợp 2: Trạng thái hiện tại ĐÃ là "Đang đọc"**

```
User click → Không thay đổi UI
└─ Toast hiển thị: "ℹ️ Sách đang trong trạng thái 'Đang đọc'"
```

---

### 2️⃣ Khi user click vào nút "Đã đọc" (Read)

**Trường hợp 1: Trạng thái hiện tại KHÔNG phải "Đã đọc"**

```
User click → UI update ngay lập tức
├─ Button "Đã đọc" chuyển sang ACTIVE
│  ├─ Background: Linear gradient xanh lá (#10b981 → #059669)
│  ├─ Icon: fa-check-circle màu trắng + animation pulse
│  ├─ Shadow: 0 4px 16px rgba(16, 185, 129, 0.3)
│  └─ Animation: Scale effect + icon pulse (500ms)
│
├─ Button "Đang đọc" & "Muốn đọc" chuyển về INACTIVE
│
├─ Toast hiển thị: "✅ Đã đánh dấu là đã đọc!"
│
└─ API Call: PUT /reading-status/:bookId { status: 'read' }
   ├─ Loading: Shimmer animation (500ms delay)
   ├─ Success → previousStatus = 'read'
   └─ Error → Rollback + Toast: "❌ Không thể cập nhật. Vui lòng thử lại!"
```

**Trường hợp 2: Trạng thái hiện tại ĐÃ là "Đã đọc"**

```
User click → Không thay đổi UI
└─ Toast hiển thị: "ℹ️ Bạn đã đánh dấu trước đó"
```

---

### 3️⃣ Khi user click vào nút "Muốn đọc" (Want)

**Trường hợp 1: Trạng thái hiện tại KHÔNG phải "Muốn đọc"**

```
User click → UI update ngay lập tức
├─ Button "Muốn đọc" chuyển sang ACTIVE
│  ├─ Background: Linear gradient cam (#f59e0b → #d97706)
│  ├─ Icon: fa-bookmark màu trắng + animation pulse
│  ├─ Shadow: 0 4px 16px rgba(245, 158, 11, 0.3)
│  └─ Animation: Scale + glow effect
│
├─ Button "Đang đọc" & "Đã đọc" chuyển về INACTIVE
│
├─ Toast hiển thị: "🔖 Đã thêm vào danh sách muốn đọc!"
│
└─ API Call: PUT /reading-status/:bookId { status: 'want' }
   ├─ Loading state với shimmer
   ├─ Success → Update previousStatus
   └─ Error → Rollback UI state
```

**Trường hợp 2: Trạng thái hiện tại ĐÃ là "Muốn đọc"**

```
User click → Không thay đổi UI
└─ Toast hiển thị: "ℹ️ Đã đặt trước đó"
```

---

## 🎨 Visual Feedback

### Animation Timeline

```
Click Event
    ↓
[0ms] State update (React)
    ↓
[0ms] Button transform: translateY(-2px) scale(1.02)
    ↓
[0-300ms] Status activate animation
    ├─ Scale: 1 → 1.05 → 1
    └─ Box-shadow fade in
    ↓
[0-500ms] Icon pulse animation
    └─ Scale: 1 → 1.2 → 1
    ↓
[0-200ms] Toast notification slide in
    ↓
[500ms] API call starts (shimmer effect)
    ↓
[500-1000ms] Loading shimmer animation
    ↓
[1000ms+] API response
    ├─ Success: Keep state, update previousStatus
    └─ Error: Rollback animation (reverse)
```

### Color System

| Trạng thái | Màu Primary | Màu Secondary | Shadow Color |
|-----------|-------------|---------------|--------------|
| **Đang đọc** | #3b82f6 (Blue 500) | #2563eb (Blue 600) | rgba(59, 130, 246, 0.3) |
| **Đã đọc** | #10b981 (Green 500) | #059669 (Green 600) | rgba(16, 185, 129, 0.3) |
| **Muốn đọc** | #f59e0b (Orange 500) | #d97706 (Orange 600) | rgba(245, 158, 11, 0.3) |
| **Inactive** | var(--bg-secondary) | var(--border-color) | None |

---

## 🔧 Technical Implementation

### State Management

```javascript
// Component state
const [status, setStatus] = useState('reading');      // Current status
const [loading, setLoading] = useState(false);        // API loading state
const [previousStatus, setPreviousStatus] = useState('reading'); // For rollback

// State flow
Initial Load → Fetch from API → Update status
User Click → Optimistic Update → API Call → Success/Rollback
```

### API Integration

```javascript
// API Functions (src/api/readingStatus.js)
getReadingStatus(bookId)           // GET /reading-status/:bookId
updateReadingStatus(bookId, status) // PUT /reading-status/:bookId
removeReadingStatus(bookId)         // DELETE /reading-status/:bookId

// Flow
Component Mount → getReadingStatus() → setStatus()
Button Click → updateReadingStatus() → Success/Error handling
```

### Error Handling

```javascript
// Optimistic Update Pattern
1. Save current state → setPreviousStatus(status)
2. Update UI → setStatus(newStatus)
3. Show toast immediately
4. Call API → saveToDatabase(newStatus)
5. On error → Rollback
   ├─ setStatus(previousStatus)
   └─ toast.error('❌ Không thể cập nhật...')
```

---

## 📱 Responsive Behavior

### Desktop (> 768px)
```
[Đang đọc] [Đã đọc] [Muốn đọc]  ← Horizontal layout
     ↑          ↑          ↑
   Flex: 1   Flex: 1   Flex: 1
```

### Mobile (≤ 768px)
```
[Đang đọc]  ← Full width
[Đã đọc]    ← Full width
[Muốn đọc]  ← Full width
     ↑
Flex-direction: column
```

---

## ♿ Accessibility

### Keyboard Navigation
```
Tab → Focus button (Blue outline)
Enter/Space → Trigger click event
Escape → Blur active element
```

### Focus States
```css
.status-btn:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
}

.status-btn.active:focus {
  box-shadow: 
    0 4px 16px rgba(59, 130, 246, 0.3),  /* Original shadow */
    0 0 0 3px rgba(59, 130, 246, 0.5);   /* Focus ring */
}
```

### Screen Reader Support
- Semantic HTML: `<button>` elements
- Disabled state: `disabled` attribute
- ARIA labels (recommended future enhancement)

---

## 🧪 Testing Scenarios

### Manual Test Cases

✅ **Test 1: Default State**
- Component mount → Should show "Đang đọc" as active
- Other buttons → Should be inactive

✅ **Test 2: Switch from Reading to Read**
- Click "Đã đọc" → UI updates immediately
- Toast shows: "✅ Đã đánh dấu là đã đọc!"
- Button turns green with shadow
- API called after 500ms

✅ **Test 3: Click same button twice**
- Click "Đã đọc" (already active)
- Toast shows: "ℹ️ Bạn đã đánh dấu trước đó"
- No API call

✅ **Test 4: API Error Handling**
- Mock API to fail
- Click button → UI updates
- After 500ms → Rollback to previous state
- Error toast shows

✅ **Test 5: Rapid Clicks**
- Click "Đã đọc" → "Muốn đọc" → "Đang đọc" quickly
- Loading state prevents multiple API calls
- Final state matches last click

✅ **Test 6: Dark Mode**
- Toggle theme → Buttons adapt colors
- Inactive buttons use theme variables
- Active buttons keep gradient colors

---

## 🚀 Performance Optimizations

### 1. Optimistic Updates
- UI responds in 0ms (no API wait)
- Perceived performance: Instant feedback

### 2. Debouncing (Future Enhancement)
```javascript
// Prevent rapid API calls
const debouncedSave = useMemo(
  () => debounce(saveToDatabase, 500),
  []
);
```

### 3. Memoization
```javascript
// Prevent unnecessary re-renders
const statusConfig = useMemo(() => ({
  reading: { color: 'blue', icon: 'book-open' },
  read: { color: 'green', icon: 'check-circle' },
  want: { color: 'orange', icon: 'bookmark' }
}), []);
```

---

## 📦 Files Structure

```
src/
├── api/
│   └── readingStatus.js          # API functions
│
├── components/
│   ├── BookReadingStatus.jsx     # Main component
│   └── BookReadingStatus.css     # Styles
│
├── pages/
│   └── BookDetail.jsx             # Integration point
│
└── styles/
    └── theme.css                  # CSS variables
```

---

## 🎓 Usage Example

```jsx
import BookReadingStatus from '../components/BookReadingStatus';

function BookDetail() {
  const { id } = useParams();

  return (
    <div>
      {/* Other book info */}
      
      <BookReadingStatus 
        bookId={id}              // Required
        initialStatus="reading"  // Optional: 'reading' | 'read' | 'want'
      />
    </div>
  );
}
```

---

## 🔮 Future Enhancements

### Phase 2 Features
- [ ] Reading progress percentage
- [ ] Custom reading lists
- [ ] Share reading status
- [ ] Reading streak counter

### Technical Improvements
- [ ] Add unit tests (Jest + React Testing Library)
- [ ] Add E2E tests (Playwright)
- [ ] Implement state persistence (localStorage fallback)
- [ ] Add analytics tracking
- [ ] Internationalization (i18n)

---

## 📞 Support & Troubleshooting

### Common Issues

**Issue 1: Buttons not changing color**
- ✅ Check: CSS variables defined in theme.css
- ✅ Check: Import BookReadingStatus.css

**Issue 2: Toast not showing**
- ✅ Check: react-toastify installed
- ✅ Check: ToastContainer in App.jsx

**Issue 3: API calls failing**
- ✅ Check: Backend endpoints implemented
- ✅ Check: CORS configuration
- ✅ Check: Authentication token

---

## 📝 Changelog

### Version 1.0.0 (2025-11-29)
- ✅ Initial release
- ✅ 3 reading states: reading, read, want
- ✅ Optimistic updates
- ✅ Error handling with rollback
- ✅ Responsive design
- ✅ Dark mode support
- ✅ Accessibility features
- ✅ Loading states
- ✅ Toast notifications

---

**Developed by:** Senior React Developer Team
**Last Updated:** 2025-11-29
**Component Version:** 1.0.0
