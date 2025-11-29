# 🔍 HƯỚNG DẪN DEBUG - Màn hình trắng

## ⚡ Các lỗi đã được FIX:

### ✅ 1. Categories.jsx - Import API sai
```diff
- import { getAllBooks } from '../api/books';
+ import { listBooks } from '../api/books';

- const response = await getAllBooks();
+ const response = await listBooks({ approval_status: 'approved' });
```

### ✅ 2. Global CSS - Màu button
```diff
.btn-primary {
  background-color: var(--primary);
- color: var(--dark);
+ color: #fff;
}

.btn-primary:hover {
- background-color: #e6c02e;
+ background-color: var(--primary-dark);
+ color: #fff;
}
```

### ✅ 3. Navbar - CSS class conflict
```diff
- <div className="topbar bg-secondary py-2">
+ <div className="topbar py-2">
```

---

## 🚨 KIỂM TRA NGAY:

### 1️⃣ Mở Browser Console (F12)
```
Chrome/Edge: F12 → Console tab
Tìm lỗi màu đỏ
```

**Các lỗi thường gặp:**
- ❌ `Cannot find module` → Import sai
- ❌ `undefined is not a function` → API/function không tồn tại
- ❌ `Failed to fetch` → Backend không chạy
- ❌ `Network error` → MongoDB không chạy

### 2️⃣ Kiểm tra Backend (QUAN TRỌNG!)
```bash
# Terminal mới - chạy backend
cd d:\OCR_Library\back-end
node server.js
```

**Phải thấy:**
```
✅ Server is running on port 3000
✅ MongoDB connected successfully
```

**Nếu lỗi MongoDB:**
```
❌ MongoDB connection failed! MongooseServerSelectionError
```
→ Xem README.md để cấu hình MongoDB Atlas

### 3️⃣ Hard Refresh Browser
```
Windows: Ctrl + Shift + R
hoặc: Ctrl + F5
```

### 4️⃣ Clear Vite Cache
```bash
cd d:\OCR_Library\front-end\user
Remove-Item -Recurse -Force node_modules\.vite
npm run dev
```

---

## 🧪 TEST TỪNG BƯỚC:

### Test 1: Trang Login (không cần backend)
```
URL: http://localhost:5173/login
Kết quả mong đợi: Thấy form login
```

### Test 2: Trang Books (cần backend)
```
URL: http://localhost:5173/books
Kết quả mong đợi: Thấy danh sách sách hoặc loading
```

### Test 3: Trang Categories (mới)
```
URL: http://localhost:5173/categories
Kết quả mong đợi: Thấy danh mục sách
```

---

## 🔥 QUICK FIX - Chạy theo thứ tự:

```powershell
# 1. Stop tất cả (Ctrl+C trong mỗi terminal)

# 2. Backend - Terminal 1
cd d:\OCR_Library\back-end
node server.js

# 3. Frontend - Terminal 2
cd d:\OCR_Library\front-end\user
npm run dev

# 4. Mở browser
Start http://localhost:5173/login
```

---

## 📋 CHECKLIST:

- [ ] Backend đang chạy (port 3000) ← **QUAN TRỌNG NHẤT!**
- [ ] MongoDB đã kết nối thành công
- [ ] Frontend đang chạy (port 5173)
- [ ] Console không có lỗi đỏ
- [ ] Đã clear cache browser
- [ ] Đã hard refresh (Ctrl+Shift+R)

---

## 🎯 Nếu VẪN màn hình trắng:

### Tạm thời disable Categories để test:

**Sửa App.jsx:**
```jsx
// Comment out Categories import
// import Categories from './pages/Categories';

// Comment out Categories route
// <Route path="/categories" element={<Categories />} />
```

**Restart và test:**
```bash
npm run dev
# Vào http://localhost:5173/login
```

Nếu login page hiện → Lỗi ở Categories  
Nếu vẫn trắng → Lỗi ở chỗ khác

---

## 💡 NHỮNG GÌ CẦN CHẠY:

```
Terminal 1: Backend (port 3000)
Terminal 2: Frontend (port 5173)  
MongoDB: Atlas hoặc Local
Browser: Chrome/Edge với Console mở (F12)
```

---

## 📸 Screenshot Console:

Nếu vẫn lỗi, gửi screenshot của:
1. Browser Console (F12)
2. Backend Terminal
3. Frontend Terminal

---

**NHẮC NHẮC NHỚ:** Lỗi MongoDB là lỗi ĐẦU TIÊN bạn hỏi!  
Phải fix MongoDB trước, rồi mới test frontend!
