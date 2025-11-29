# 🐛 Debug Guide - Màn hình trắng sau khi update

## ✅ Những gì đã được sửa

### 1. **Categories.jsx - Lỗi import API**
```javascript
// ❌ Trước (Sai):
import { getAllBooks } from '../api/books';

// ✅ Sau (Đúng):
import { listBooks } from '../api/books';
```

### 2. **Global CSS - Màu sắc button**
```css
/* ✅ Đã sửa màu primary và hover */
.btn-primary {
  background-color: var(--primary);
  color: #fff;  /* Thay đổi từ var(--dark) */
}

.btn-primary:hover {
  background-color: var(--primary-dark);  /* Thay đổi từ #e6c02e */
  color: #fff;
}
```

### 3. **Navbar.jsx - CSS class**
```jsx
// ✅ Đã bỏ bg-secondary vì conflict với màu mới
<div className="topbar py-2">  {/* Đã bỏ bg-secondary */}
```

## 🔍 Các bước Debug

### Bước 1: Kiểm tra Browser Console
1. Mở Chrome DevTools (F12)
2. Vào tab Console
3. Tìm lỗi đỏ (nếu có)
4. Screenshot và report lỗi

### Bước 2: Kiểm tra Network Tab
1. F12 → Network tab
2. Reload trang (Ctrl+R)
3. Kiểm tra:
   - ✅ main.jsx có load không?
   - ✅ API calls có thành công không?
   - ❌ 404 errors?
   - ❌ 500 errors?

### Bước 3: Kiểm tra Dev Server Terminal
```bash
# Trong terminal esbuild, tìm các lỗi:
- ❌ Module not found
- ❌ Syntax error
- ❌ Type error
```

### Bước 4: Hard Refresh
```
Ctrl + Shift + R  (Chrome/Edge)
# Hoặc
Ctrl + F5
```

### Bước 5: Clear Cache & Restart
```bash
# 1. Clear browser cache (Ctrl+Shift+Del)
# 2. Stop server (Ctrl+C)
# 3. Delete node_modules/.vite
rm -r node_modules/.vite
# 4. Restart
npm run dev
```

## 🔧 Các lỗi thường gặp và cách fix

### Lỗi 1: Màn hình trắng hoàn toàn
**Nguyên nhân**: Lỗi JavaScript
**Cách fix**:
```bash
# Mở Console (F12) và xem lỗi cụ thể
# Thường là:
# - Import sai module
# - Component return null
# - Syntax error
```

### Lỗi 2: Cannot read property of undefined
**Nguyên nhân**: API response không đúng format
**Cách fix**: Kiểm tra backend có chạy không
```bash
# Trong folder back-end:
node server.js
```

### Lỗi 3: Module not found
**Nguyên nhân**: Import path sai
**Cách fix**: 
```javascript
// Kiểm tra đường dẫn import:
import { listBooks } from '../api/books';  // ✅ Đúng
import { getAllBooks } from '../api/books';  // ❌ Sai
```

### Lỗi 4: CSS không load
**Nguyên nhân**: Path CSS sai hoặc Vite cache
**Cách fix**:
```bash
# Clear Vite cache
rm -r node_modules/.vite
npm run dev
```

## 🎯 Checklist để verify

- [ ] Backend server đang chạy (port 3000)
- [ ] Frontend server đang chạy (port 5173)
- [ ] MongoDB đang chạy
- [ ] Browser console không có lỗi đỏ
- [ ] Network tab không có 404/500
- [ ] File Categories.jsx tồn tại
- [ ] Import API đúng (listBooks, không phải getAllBooks)
- [ ] CSS files tồn tại và đúng path

## 🚀 Test nhanh

### Test 1: Vào trang Login
```
http://localhost:5173/login
```
- ✅ Nếu thấy form login → Frontend hoạt động
- ❌ Nếu màn trắng → Kiểm tra Console

### Test 2: Vào trang Books (không cần login)
```
http://localhost:5173/books
```
- ✅ Nếu thấy danh sách sách → API hoạt động
- ❌ Nếu loading mãi → Backend không chạy

### Test 3: Kiểm tra Navbar
- ✅ Thấy 2 menu: All Books, Categories
- ✅ Sau khi login: thấy thêm Add Book, My Library

## 📞 Nếu vẫn lỗi

### Rollback về version cũ:
```bash
# Restore Navbar.jsx
git checkout HEAD -- src/components/Navbar.jsx
git checkout HEAD -- src/components/Navbar.css

# Restore App.jsx
git checkout HEAD -- src/App.jsx

# Xóa Categories
rm src/pages/Categories.jsx
rm src/pages/Categories.css

# Restart
npm run dev
```

## 💡 Tips

1. **Luôn mở Console khi dev** (F12)
2. **Kiểm tra Network tab** khi API không hoạt động
3. **Hard refresh** (Ctrl+Shift+R) sau mỗi thay đổi CSS
4. **Check terminal** cho cả frontend và backend
5. **MongoDB phải chạy** - Đây là lỗi ban đầu!

## 🔥 Quick Fix

Nếu vẫn màn hình trắng, chạy lệnh sau:

```bash
# Stop server
Ctrl + C

# Clear everything
rm -r node_modules/.vite
Clear-BrowserCache  # Trong browser

# Restart
npm run dev

# Vào browser
http://localhost:5173/login  # Test trang login trước
```

## 📊 Debug Workflow

```
Màn hình trắng
    ↓
Mở Console (F12)
    ↓
Có lỗi đỏ?
    ↓
├─ Có → Đọc error message
│   ├─ Module not found → Fix import
│   ├─ TypeError → Check API response
│   └─ Syntax Error → Fix code
│
└─ Không → Check Network
    ├─ 404 → Check route/path
    ├─ 500 → Check backend
    └─ No errors → Clear cache + reload
```

---

**Last Updated**: October 28, 2025  
**Status**: Fixed - Categories API import corrected ✅
