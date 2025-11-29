# CRUD Features - Admin Panel

## Tổng quan
Đã cập nhật Admin Panel với hệ thống CRUD (Create, Read, Update, Delete) chuyên nghiệp và đầy đủ tính năng.

## Các tính năng đã thêm

### 1. **Books Management (Quản lý sách)**

#### Các nút CRUD:
- ✅ **Thêm sách mới** (Create)
  - Nút "Thêm sách mới" trên panel header
  - Floating Action Button (FAB) góc dưới phải
  - Modal form với validation đầy đủ

- ✅ **Xem chi tiết** (Read)
  - Nút "Chi tiết" với icon eye
  - Navigate đến trang chi tiết sách

- ✅ **Chỉnh sửa** (Update)
  - Nút "Edit" với icon edit
  - Modal form điền sẵn dữ liệu
  - Validation và xử lý lỗi

- ✅ **Phê duyệt/Từ chối**
  - Nút "Duyệt" cho sách pending
  - Nút "Từ chối" với lý do

- ✅ **Xóa** (Delete)
  - Nút "Xóa" với icon trash
  - Confirm dialog để xác nhận
  - Xóa khỏi danh sách tương ứng

#### Modal Components:
- **BookModal.jsx**: Form tạo/sửa sách
  - Các trường: Tên sách, Tác giả, ISBN, NXB, Năm XB, Thể loại, Số lượng, Mô tả, URL hình ảnh
  - Validation: Required fields, ISBN format, Year format
  - Loading state với spinner
  - Error handling

- **ConfirmDialog.jsx**: Xác nhận hành động
  - Support nhiều loại: warning, danger, info, success
  - Custom icon và màu sắc
  - Cancel và Confirm buttons

### 2. **Users Management (Quản lý người dùng)**

#### Các nút CRUD:
- ✅ **Thêm người dùng** (Create)
  - Nút "Thêm người dùng" trên panel header
  - Floating Action Button (FAB)
  - Modal form với validation

- ✅ **Xem danh sách** (Read)
  - Table hiển thị email, tên, vai trò
  - Badge "Bạn" cho current user
  - Loading state

- ✅ **Chỉnh sửa** (Update)
  - Nút "Edit" để sửa thông tin
  - Dropdown để đổi vai trò inline
  - Modal form (không cho đổi email)

- ✅ **Reset mật khẩu**
  - Nút "Reset" với icon key
  - Prompt nhập mật khẩu mới
  - Validation >= 6 ký tự

- ✅ **Xóa** (Delete)
  - Nút "Xóa" với icon trash
  - Disabled cho chính mình
  - Confirm dialog

#### Modal Components:
- **UserModal.jsx**: Form tạo/sửa người dùng
  - Các trường: Họ tên, Email, Mật khẩu, Vai trò
  - Email disabled khi edit
  - Password optional khi edit
  - Validation đầy đủ

### 3. **UI/UX Improvements**

#### Button Styling (buttons.css):
- **Primary**: Màu vàng gradient - Xem/Chi tiết
- **Success**: Màu xanh lá gradient - Phê duyệt/Lưu
- **Warning**: Màu cam gradient - Từ chối/Sửa
- **Danger**: Màu đỏ gradient - Xóa
- **Info**: Màu xanh dương gradient - Reset/Actions
- **Secondary**: Màu xám - Hủy/Back

#### Button Sizes:
- `btn-sm`: Nhỏ (cho table actions)
- `btn`: Mặc định
- `btn-lg`: Lớn (cho CTAs)

#### Special Components:
- **Floating Action Button (FAB)**:
  - Vị trí: Fixed bottom-right
  - Màu vàng với shadow
  - Hover effect scale 1.1
  - Z-index 100

- **Modal**:
  - Overlay với backdrop blur
  - Slide-up animation
  - Responsive design
  - Header với gradient
  - Body scrollable
  - Footer với actions

- **Badge**:
  - Approved: Xanh lá
  - Pending: Vàng
  - Rejected: Đỏ
  - Custom styles

### 4. **API Integration**

#### Books API (src/api/books.js):
```javascript
- listBooks(params)
- listPendingBooks(params)
- listRejectedBooks(params)
- getBook(id)
- createBook(payload)      // ✅ Mới
- updateBook(id, payload)  // ✅ Mới
- removeBook(id)
- approveBook(id)
- rejectBook(id, reason)
```

#### Users API (src/api/users.js):
```javascript
- getUsers()
- getRoles()
- createUser(payload)
- updateUser(userId, payload)  // ✅ Mới
- updateUserRole(userId, roleId)
- deleteUser(userId)
- resetPassword(userId, newPassword)
```

## Cách sử dụng

### Thêm sách mới:
1. Click nút "Thêm sách mới" hoặc FAB
2. Điền thông tin vào form
3. Click "Thêm sách"
4. Sách sẽ được thêm vào danh sách pending

### Sửa sách:
1. Click nút Edit (icon bút) ở hàng sách
2. Form hiện ra với dữ liệu sẵn
3. Chỉnh sửa thông tin
4. Click "Cập nhật"

### Xóa sách:
1. Click nút Xóa (icon thùng rác)
2. Confirm trong dialog
3. Sách bị xóa khỏi database

### Thêm người dùng:
1. Click "Thêm người dùng" hoặc FAB
2. Điền email, tên, mật khẩu, vai trò
3. Click "Tạo người dùng"

### Sửa người dùng:
1. Click nút Edit (icon bút)
2. Sửa thông tin (không đổi được email)
3. Mật khẩu để trống nếu không đổi
4. Click "Cập nhật"

### Reset mật khẩu:
1. Click nút Reset (icon chìa khóa)
2. Confirm trong dialog
3. Nhập mật khẩu mới (>= 6 ký tự)

## File structure

```
front-end/admin/src/
├── components/
│   ├── BookModal.jsx       ✅ Mới
│   ├── UserModal.jsx       ✅ Mới
│   └── ConfirmDialog.jsx   ✅ Mới
├── pages/
│   ├── Books.jsx           ✅ Cập nhật
│   └── Users.jsx           ✅ Cập nhật
├── api/
│   ├── books.js            ✅ Đã có đủ
│   └── users.js            ✅ Thêm updateUser
├── styles/
│   └── buttons.css         ✅ Mới
└── main.jsx                ✅ Import buttons.css
```

## Responsive Design

- Desktop: Full layout với tất cả buttons
- Tablet: Buttons thu nhỏ, responsive table
- Mobile: Actions stack vertically, modal full width

## Best Practices

1. **Validation**: Client-side validation trước khi gửi API
2. **Error Handling**: Try-catch với thông báo lỗi rõ ràng
3. **Loading States**: Spinner khi đang xử lý
4. **Confirmation**: Dialog xác nhận cho actions nguy hiểm
5. **User Feedback**: Alert/Toast sau mỗi action
6. **Accessibility**: Title attributes, disabled states
7. **Security**: Không cho user tự xóa mình

## Testing Checklist

- [ ] Thêm sách mới với validation
- [ ] Sửa sách và xem update trong table
- [ ] Xóa sách với confirmation
- [ ] Phê duyệt/từ chối sách pending
- [ ] Thêm user mới
- [ ] Sửa user (kiểm tra email disabled)
- [ ] Đổi vai trò user inline
- [ ] Reset mật khẩu
- [ ] Xóa user (check không xóa được mình)
- [ ] FAB hoạt động
- [ ] Modal animations smooth
- [ ] Responsive trên mobile
- [ ] Error handling khi API fail

## Next Steps (Tùy chọn)

1. Toast notifications thay vì alert()
2. Bulk actions (xóa nhiều items)
3. Search và filter
4. Pagination cho danh sách dài
5. Export data (CSV/Excel)
6. Upload ảnh trực tiếp
7. Drag & drop sorting
8. Audit log (lịch sử thay đổi)

## Support

Nếu có lỗi, kiểm tra:
1. Console browser (F12)
2. Network tab - API responses
3. Backend logs
4. Database connection

---

**Version**: 1.0.0  
**Date**: 2024  
**Author**: OCR Library Team
