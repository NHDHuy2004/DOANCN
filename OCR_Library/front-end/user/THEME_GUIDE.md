# Hướng Dẫn Sử Dụng Dark/Light Mode

## Tính Năng Đã Triển Khai

### 1. **ThemeContext** 
- File: `src/context/ThemeContext.jsx`
- Quản lý state theme (light/dark)
- Lưu preference vào localStorage
- Cung cấp `useTheme` hook

### 2. **ThemeToggle Component**
- File: `src/components/ThemeToggle.jsx`
- Nút toggle chuyển đổi theme
- Hiển thị icon mặt trời/mặt trăng
- Đã tích hợp vào Navbar

### 3. **Theme CSS Variables**
- File: `src/styles/theme.css`
- Định nghĩa biến CSS cho cả light và dark mode
- Tự động áp dụng khi `data-theme` attribute thay đổi

## Biến CSS Chính

### Light Mode (Default)
```css
--bg-primary: #ffffff
--bg-secondary: linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%)
--text-primary: #047857
--accent-primary: #059669
```

### Dark Mode
```css
--bg-primary: #0f172a
--bg-secondary: linear-gradient(135deg, #1e293b 0%, #0f172a 100%)
--text-primary: #10b981
--accent-primary: #10b981
```

## Cách Sử Dụng Theme trong Components

### Trong JSX:
```jsx
import { useTheme } from '../context/ThemeContext';

const MyComponent = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};
```

### Trong CSS:
Thay vì hardcode colors, dùng CSS variables:

❌ **TRƯỚC:**
```css
.my-element {
  background: #ffffff;
  color: #047857;
  border: 1px solid #d1fae5;
}
```

✅ **SAU:**
```css
.my-element {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}
```

## Files Đã Cập Nhật

✅ **Hoàn Thành:**
1. `src/App.jsx` - Wrapped với ThemeProvider
2. `src/context/ThemeContext.jsx` - Theme management
3. `src/components/ThemeToggle.jsx` - Toggle button
4. `src/components/Navbar.jsx` - Thêm ThemeToggle
5. `src/components/Navbar-LayoutC.css` - Theme variables
6. `src/styles/theme.css` - Global theme definitions

## Files Cần Cập Nhật (Tùy Chọn)

Để có dark mode hoàn chỉnh, nên cập nhật các file CSS này với CSS variables:

📝 **Cần làm:**
- `src/pages/BookList.css`
- `src/pages/AddBook.css`
- `src/pages/ReportUpdates.css`
- `src/pages/Login.css`
- `src/pages/Register.css`
- `src/pages/Profile.css`
- `src/components/Footer.css`

## Mẫu Chuyển Đổi CSS

### Background Colors:
```css
/* Old */
background: #ffffff;
background: #f0fdf4;

/* New */
background: var(--bg-card);
background: var(--bg-tertiary);
```

### Text Colors:
```css
/* Old */
color: #047857;
color: #6b7280;

/* New */
color: var(--text-primary);
color: var(--text-tertiary);
```

### Borders:
```css
/* Old */
border: 1px solid #d1fae5;

/* New */
border: 1px solid var(--border-color);
```

### Buttons:
```css
/* Old */
background: linear-gradient(135deg, #059669 0%, #047857 100%);

/* New */
background: var(--button-gradient);
```

## Test Theme

1. Mở ứng dụng
2. Click vào nút Theme Toggle (icon mặt trăng/mặt trời) ở Navbar
3. Theme sẽ chuyển đổi và lưu vào localStorage
4. Refresh trang để kiểm tra persistence

## Lợi Ích

✨ **Trải nghiệm người dùng:**
- Giảm mỏi mắt trong điều kiện ánh sáng yếu
- Tùy chọn cá nhân hóa
- Tiết kiệm pin trên OLED screens

🎨 **Thiết kế:**
- Consistent branding với Nature Library theme
- Smooth transitions giữa modes
- Professional và modern

⚡ **Performance:**
- CSS variables native - không cần JavaScript processing
- Cached trong localStorage
- Instant theme switching
