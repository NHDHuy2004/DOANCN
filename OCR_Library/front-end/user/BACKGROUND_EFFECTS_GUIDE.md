# 🎨 Hướng Dẫn Sử Dụng Background Effects

## 📋 Tổng Quan

Ứng dụng cung cấp 3 hiệu ứng background động nhẹ nhàng, phù hợp với theme thư viện sách:

### 1️⃣ **Gradient Wave** (Sóng Gradient Động)
- **Mô tả**: Gradient pastel với các tông màu xanh lá, mint, be và kem
- **Chuyển động**: Sóng nhẹ nhàng 20 giây, xoay và scale tinh tế
- **Phù hợp**: Nền hiện đại, sạch sẽ, professional
- **Performance**: ⭐⭐⭐⭐⭐ (Rất nhẹ)

### 2️⃣ **Floating Icons** (Icon Sách Trôi)
- **Mô tả**: Icon sách, bookmark, ngòi bút rất mờ (opacity 3-5%)
- **Chuyển động**: Trôi từ dưới lên với drift ngang nhẹ (25-32 giây)
- **Phù hợp**: Theme sách truyền thống, ấm áp
- **Performance**: ⭐⭐⭐⭐ (Nhẹ, SVG optimized)

### 3️⃣ **Floating Particles** (Hạt Ánh Sáng)
- **Mô tả**: Hạt nhỏ mờ như bụi sách hoặc ánh sáng cửa sổ
- **Chuyển động**: Di chuyển chậm với paths khác nhau (15-25 giây)
- **Phù hợp**: Thư viện cổ điển, nghệ thuật
- **Performance**: ⭐⭐⭐⭐ (Nhẹ, 15 particles tối ưu)

---

## 🚀 Cách Sử Dụng

### Bước 1: Import Component

```jsx
import BackgroundEffect from '../components/BackgroundEffect';
```

### Bước 2: Thêm vào JSX

#### Option A: Gradient Wave (Recommended)
```jsx
function App() {
  return (
    <div className="app">
      <BackgroundEffect effectType="gradient-wave" enabled={true} />
      {/* Nội dung ứng dụng */}
    </div>
  );
}
```

#### Option B: Floating Icons
```jsx
<BackgroundEffect effectType="floating-icons" enabled={true} />
```

#### Option C: Floating Particles
```jsx
<BackgroundEffect effectType="floating-particles" enabled={true} />
```

### Bước 3: Tắt hiệu ứng (nếu cần)
```jsx
<BackgroundEffect effectType="gradient-wave" enabled={false} />
```

---

## 🎯 Tích Hợp Vào App.jsx

### Cách 1: Fixed Background (Recommended)

Thêm vào `App.jsx` để áp dụng cho toàn bộ ứng dụng:

```jsx
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import BackgroundEffect from './components/BackgroundEffect';
import AppRouter from './router';
import './styles/theme.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          {/* Background Effect - Fixed và z-index: -1 */}
          <BackgroundEffect effectType="gradient-wave" enabled={true} />
          
          {/* Main App Content */}
          <AppRouter />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
```

### Cách 2: User Setting

Cho phép người dùng chọn hiệu ứng:

```jsx
import React, { useState } from 'react';
import BackgroundEffect from './components/BackgroundEffect';

function App() {
  const [backgroundEffect, setBackgroundEffect] = useState('gradient-wave');
  const [effectEnabled, setEffectEnabled] = useState(true);

  return (
    <div className="app">
      <BackgroundEffect 
        effectType={backgroundEffect} 
        enabled={effectEnabled} 
      />
      
      {/* Settings UI */}
      <div className="settings">
        <select 
          value={backgroundEffect} 
          onChange={(e) => setBackgroundEffect(e.target.value)}
        >
          <option value="gradient-wave">Gradient Wave</option>
          <option value="floating-icons">Floating Icons</option>
          <option value="floating-particles">Floating Particles</option>
        </select>
        
        <button onClick={() => setEffectEnabled(!effectEnabled)}>
          {effectEnabled ? 'Tắt hiệu ứng' : 'Bật hiệu ứng'}
        </button>
      </div>
      
      {/* Rest of app */}
    </div>
  );
}
```

---

## 🎨 So Sánh Chi Tiết

| Tiêu Chí | Gradient Wave | Floating Icons | Floating Particles |
|----------|---------------|----------------|-------------------|
| **Độ nhẹ nhàng** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Performance** | Tốt nhất | Rất tốt | Tốt |
| **Phù hợp theme sách** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Hiện đại** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Cổ điển** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Tương thích Dark Mode** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Mobile Performance** | Tốt nhất | Tốt | Tốt |
| **Accessibility** | Tốt nhất | Tốt | Tốt |

---

## 🎨 Màu Sắc Chi Tiết

### Light Mode Colors

#### Gradient Wave:
- Mint: `rgba(236, 253, 245, 0.6)` - `rgba(209, 250, 229, 0.5)`
- Cream: `rgba(252, 248, 243, 0.5)`
- Light Gray: `rgba(243, 244, 246, 0.5)`
- Accent: `rgba(16, 185, 129, 0.08)` - Emerald overlay

#### Floating Icons:
- Icon Color: `rgba(5, 150, 105, 0.04)` - Very subtle green

#### Floating Particles:
- Particle: `rgba(251, 191, 36, 0.3)` - `rgba(245, 158, 11, 0.2)` - Warm amber
- Glow: `rgba(251, 191, 36, 0.2)` shadow

### Dark Mode Colors

#### Gradient Wave:
- Slate: `rgba(15, 23, 42, 0.95)` - `rgba(30, 41, 59, 0.9)` - `rgba(51, 65, 85, 0.85)`
- Accent: `rgba(16, 185, 129, 0.15)` - Brighter emerald

#### Floating Icons:
- Icon Color: `rgba(16, 185, 129, 0.08)` - Bright emerald

#### Floating Particles:
- Particle: `rgba(16, 185, 129, 0.4)` - `rgba(5, 150, 105, 0.25)` - Cool emerald
- Glow: `rgba(16, 185, 129, 0.3)` shadow

---

## ⚙️ Tùy Chỉnh

### Thay đổi tốc độ animation:

```css
/* Trong file CSS tương ứng */
.gradient-wave-background::before {
  animation-duration: 15s; /* Nhanh hơn */
}

.floating-icon {
  animation-duration: 30s; /* Chậm hơn */
}

.particle {
  animation-duration: 20s; /* Trung bình */
}
```

### Thay đổi độ mờ:

```css
/* Gradient Wave - trong gradient-wave.css */
[data-theme="light"] .gradient-wave-background::before {
  background: linear-gradient(
    135deg,
    rgba(236, 253, 245, 0.8) 0%,  /* Tăng từ 0.6 lên 0.8 */
    /* ... */
  );
}

/* Floating Icons - trong floating-icons.css */
[data-theme="light"] .floating-icon {
  color: rgba(5, 150, 105, 0.08); /* Tăng từ 0.04 lên 0.08 */
}

/* Floating Particles - trong floating-particles.css */
.particle:nth-child(1) {
  width: 5px;  /* Tăng từ 3px */
  height: 5px;
}
```

---

## 📱 Mobile & Accessibility

### Mobile Optimization:
- **Gradient Wave**: Animation nhanh hơn (15s thay vì 20s)
- **Floating Icons**: Giảm từ 8 xuống 5 icons
- **Floating Particles**: Giảm từ 15 xuống 7 particles

### Accessibility:
- Tất cả effects hỗ trợ `prefers-reduced-motion`
- Khi user bật "Reduce motion", animations sẽ tắt hoặc giảm mạnh
- Opacity giảm xuống 0.02-0.1 để vẫn giữ visual nhưng không chuyển động

### Test Reduced Motion:

```css
/* Trong browser DevTools */
@media (prefers-reduced-motion: reduce) {
  /* Animations tự động tắt */
}
```

---

## 🔧 Troubleshooting

### Background không hiển thị?
1. Kiểm tra `enabled={true}`
2. Kiểm tra CSS files đã import đúng
3. Kiểm tra z-index của parent elements

### Performance kém trên mobile?
1. Chọn `gradient-wave` (nhẹ nhất)
2. Hoặc set `enabled={false}` trên mobile:

```jsx
const isMobile = window.innerWidth < 768;

<BackgroundEffect 
  effectType="gradient-wave" 
  enabled={!isMobile} 
/>
```

### Màu không match theme?
1. Kiểm tra `data-theme` attribute trên `<html>` hoặc `<body>`
2. CSS tự động switch dựa trên `[data-theme="dark"]`

---

## 🎯 Khuyến Nghị

### Cho ứng dụng sách:
1. **Gradient Wave** - Nếu muốn modern, professional, performance tốt nhất
2. **Floating Icons** - Nếu muốn theme truyền thống, gắn liền với sách
3. **Floating Particles** - Nếu muốn nghệ thuật, cổ điển, ấm áp

### Cho production:
- Dùng **Gradient Wave** làm default (nhẹ nhất, đẹp nhất)
- Cho phép user chọn trong Settings
- Lưu preference vào localStorage

### Code mẫu với localStorage:

```jsx
import { useState, useEffect } from 'react';

function App() {
  const [effect, setEffect] = useState(() => {
    return localStorage.getItem('backgroundEffect') || 'gradient-wave';
  });

  useEffect(() => {
    localStorage.setItem('backgroundEffect', effect);
  }, [effect]);

  return (
    <BackgroundEffect effectType={effect} enabled={true} />
  );
}
```

---

## 📝 License & Credits

- Pure CSS animations - No external dependencies
- SVG icons inline - No icon library needed
- Optimized for React 18
- Compatible with Vite build system

**Created for:** Nature Library / OCR Library Project  
**Theme:** Book Management Application  
**Design System:** Layout C + Nature Theme
