# 🍃 Nature Library Design System - Style Guide

## 📋 Tổng Quan

**Nature Library** là hệ thống thiết kế dành riêng cho ứng dụng quản lý thư viện sách, lấy cảm hứng từ thiên nhiên, cây xanh, và môi trường bình yên. Thiết kế tập trung vào việc giảm mỏi mắt, tăng khả năng tập trung, và tạo trải nghiệm đọc sách thoải mái.

---

## 🎨 Bảng Màu (Color Palette)

### **Primary Colors - Xanh Lá Mạ (Emerald)**

Màu chủ đạo của hệ thống, gợi lên cảm giác thiên nhiên, tươi mới, và dễ chịu cho mắt.

```css
--primary: #059669;        /* Emerald 600 - Fresh Green */
--primary-dark: #047857;   /* Emerald 700 - Deep Forest */
--primary-light: #34D399;  /* Emerald 400 - Light Green */
--primary-lighter: #6EE7B7; /* Emerald 300 - Mint */
```

**Ứng dụng:**
- ✅ Buttons chính (Primary CTA)
- ✅ Links quan trọng
- ✅ Icons nổi bật
- ✅ Hover states
- ✅ Active states

### **Secondary Colors - Xanh Da Trời (Cyan)**

Màu phụ bổ sung cho primary, tạo sự cân bằng và tương phản nhẹ nhàng.

```css
--secondary: #0891B2;      /* Cyan 600 - Sky Blue */
--secondary-dark: #0E7490; /* Cyan 700 */
--secondary-light: #22D3EE; /* Cyan 400 */
```

**Ứng dụng:**
- ✅ Secondary buttons
- ✅ Info badges
- ✅ Decorative elements
- ✅ Gradient combinations

### **Accent Colors - Cam Đất (Orange)**

Màu nhấn để thu hút sự chú ý, sử dụng tiết chế.

```css
--accent: #EA580C;         /* Orange 600 - Earth */
--accent-light: #FB923C;   /* Orange 400 */
```

**Ứng dụng:**
- ⚠️ Warning messages
- ⚠️ Special highlights
- ⚠️ Limited time offers
- ⚠️ Sử dụng <= 10% diện tích

### **Grayscale Palette**

Thang màu xám với tông ấm áp hơn, phù hợp với Nature theme.

```css
--dark: #064E3B;           /* Emerald 900 - Deep Green */
--gray-900: #115E59;       /* Teal 800 */
--gray-800: #0F766E;       /* Teal 700 */
--gray-700: #14532D;       /* Green 900 */
--gray-600: #166534;       /* Green 800 */
--gray-500: #15803D;       /* Green 700 */
--gray-400: #4B5563;       /* Gray 600 */
--gray-300: #9CA3AF;       /* Gray 400 */
--gray-200: #D1D5DB;       /* Gray 300 */
--gray-100: #E5E7EB;       /* Gray 200 */
--white: #FFFFFF;
```

### **Semantic Colors**

Màu sắc có ý nghĩa cụ thể, dễ nhận biết.

```css
/* Success - Thành công */
--success: #10B981;        /* Emerald 500 */
--success-light: #D1FAE5;  /* Emerald 100 */

/* Danger - Lỗi/Nguy hiểm */
--danger: #DC2626;         /* Red 600 */
--danger-light: #FEE2E2;   /* Red 100 */

/* Warning - Cảnh báo */
--warning: #F59E0B;        /* Amber 500 */
--warning-light: #FEF3C7;  /* Amber 100 */

/* Info - Thông tin */
--info: #0891B2;           /* Cyan 600 */
--info-light: #CFFAFE;     /* Cyan 100 */
```

### **Background & Surface**

```css
--bg-primary: #FFFFFF;     /* Pure white for cards */
--bg-secondary: #ECFDF5;   /* Emerald 50 - Very light green */
--bg-tertiary: #F0FDF4;    /* Green 50 */
--bg-accent: #F0FDFA;      /* Teal 50 */
```

**Quy tắc sử dụng:**
- `--bg-primary`: Nền của cards, modals, dropdown
- `--bg-secondary`: Nền trang chính (body background)
- `--bg-tertiary`: Nền của sections, alternating rows
- `--bg-accent`: Nền decorative, highlight areas

---

## ✨ Hiệu Ứng & Shadows

### **Shadows - Bóng Đổ Với Tông Xanh**

Tất cả shadows đều có một chút tông xanh nhẹ để hòa hợp với Nature theme.

```css
--shadow-sm: 0 1px 2px 0 rgba(5, 150, 105, 0.05);
--shadow-md: 0 4px 6px -1px rgba(5, 150, 105, 0.1), 
             0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(5, 150, 105, 0.1), 
             0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(5, 150, 105, 0.1), 
             0 10px 10px -5px rgba(0, 0, 0, 0.04);
--shadow-glow: 0 0 20px rgba(5, 150, 105, 0.15);
```

**Hướng dẫn sử dụng:**
- `shadow-sm`: Cards bình thường, buttons
- `shadow-md`: Cards hover, dropdowns
- `shadow-lg`: Modals, overlays
- `shadow-xl`: Hero sections, featured cards
- `shadow-glow`: Buttons hover, active elements (hiệu ứng phát sáng nhẹ)

### **Gradients - Chuyển Màu Tự Nhiên**

#### Primary Gradient (Xanh Lá)
```css
background: linear-gradient(135deg, #059669 0%, #047857 100%);
```

#### Secondary Gradient (Xanh Da Trời)
```css
background: linear-gradient(135deg, #0891B2 0%, #0E7490 100%);
```

#### Light Gradient (Nền Nhẹ)
```css
background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%);
```

#### Hero Gradient (Banner)
```css
background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 50%, #A7F3D0 100%);
```

#### Dark Gradient (Footer/CTA)
```css
background: linear-gradient(135deg, #064E3B 0%, #047857 50%, #059669 100%);
```

---

## 📐 Spacing Scale - Hệ Thống Khoảng Cách

Sử dụng hệ thống **4px grid** cho tất cả spacing, đảm bảo tính nhất quán.

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

**Quy tắc:**
- Padding nhỏ (buttons, badges): `space-2` → `space-4`
- Padding trung bình (cards): `space-4` → `space-6`
- Padding lớn (sections): `space-8` → `space-12`
- Margin giữa sections: `space-12` → `space-20`

---

## 🔤 Typography - Hệ Thống Chữ

### **Font Families**

```css
--font-sans: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 
             'Inter', 'Segoe UI', sans-serif;
--font-mono: 'SF Mono', 'Fira Code', 'Consolas', monospace;
```

### **Font Sizes & Weights**

| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| **h1** | 3rem (48px) | 700 | 1.2 | -0.02em |
| **h2** | 2.25rem (36px) | 700 | 1.2 | -0.02em |
| **h3** | 1.875rem (30px) | 600 | 1.2 | -0.02em |
| **h4** | 1.5rem (24px) | 600 | 1.2 | -0.02em |
| **h5** | 1.25rem (20px) | 600 | 1.2 | -0.02em |
| **h6** | 1rem (16px) | 600 | 1.2 | -0.02em |
| **Body** | 1rem (16px) | 400 | 1.6 | -0.011em |
| **Small** | 0.875rem (14px) | 400 | 1.5 | -0.011em |

**Quy tắc:**
- Titles luôn dùng font weight 600-700
- Body text dùng font weight 400
- Letter spacing âm (-0.02em) cho headings để gọn gàng hơn

---

## 📦 Components - Thành Phần UI

### **Buttons**

#### Primary Button (CTA Chính)
```css
.btn-primary {
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
  color: #FFFFFF;
  border: 1px solid #059669;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(5, 150, 105, 0.25);
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #047857 0%, #065F46 100%);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(5, 150, 105, 0.4), 
              0 0 20px rgba(5, 150, 105, 0.2);
}
```

**Khi nào dùng:**
- ✅ Call-to-Action chính (Add Book, Submit, Save)
- ✅ Tối đa 1-2 primary buttons trên 1 màn hình

#### Secondary Button
```css
.btn-outline-primary {
  background: transparent;
  color: #059669;
  border: 1px solid #D1FAE5;
}

.btn-outline-primary:hover {
  background: #ECFDF5;
  border-color: #059669;
}
```

#### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: #4B5563;
  border: transparent;
}

.btn-ghost:hover {
  background: #ECFDF5;
  color: #059669;
}
```

### **Cards**

```css
.card {
  background: #FFFFFF;
  border: 1px solid #D1FAE5;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(5, 150, 105, 0.08);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(5, 150, 105, 0.15), 
              0 0 20px rgba(5, 150, 105, 0.1);
  transform: translateY(-4px);
  border-color: #34D399;
}
```

**Quy tắc hover:**
- Luôn có `transform: translateY(-4px)` để tạo cảm giác nâng lên
- Shadow tăng từ `sm` → `glow`
- Border color chuyển từ `border-color` → `primary-light`

### **Badges**

```css
.badge-success {
  background: linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%);
  color: #065F46;
  border: 1px solid #6EE7B7;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

**Color mapping:**
- `badge-success`: Xanh lá (Available)
- `badge-warning`: Vàng cam (Borrowed)
- `badge-danger`: Đỏ nhạt (Overdue)

### **Form Controls**

```css
.form-control {
  padding: 0.75rem 1rem;
  border: 1px solid #D1D5DB;
  border-radius: 8px;
  font-size: 0.9375rem;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #059669;
  box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1), 
              0 0 12px rgba(5, 150, 105, 0.15);
  background: #F0FDF4;
}
```

**Focus state đặc biệt:**
- Glow effect với màu xanh nhẹ
- Background chuyển sang `--bg-tertiary` (#F0FDF4)
- Tạo cảm giác "được chọn"

---

## 🎭 Micro-Interactions - Hiệu Ứng Nhỏ

### **Hover Effects**

#### Subtle Lift (Nâng nhẹ)
```css
.element:hover {
  transform: translateY(-2px);
  transition: transform 0.2s ease;
}
```

#### Medium Lift (Nâng vừa)
```css
.card:hover {
  transform: translateY(-4px);
  transition: transform 0.3s ease;
}
```

#### Scale + Glow (Phóng to + Sáng)
```css
.icon:hover {
  transform: scale(1.1);
  box-shadow: 0 0 16px rgba(5, 150, 105, 0.3);
}
```

### **Loading States**

#### Spinner
```css
.spinner {
  border: 2px solid #D1FAE5;
  border-top-color: #059669;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

#### Skeleton Loading
```css
.skeleton {
  background: linear-gradient(
    90deg, 
    #ECFDF5 0%, 
    #D1FAE5 50%, 
    #ECFDF5 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

### **Transitions**

```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);   /* Quick feedback */
--transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);   /* Standard */
--transition-slow: 350ms cubic-bezier(0.4, 0, 0.2, 1);   /* Smooth/Elegant */
```

**Quy tắc:**
- Hover states: `transition-fast` (150ms)
- Card hover, modal open: `transition-base` (250ms)
- Page transitions: `transition-slow` (350ms)

---

## 📱 Responsive Design

### **Breakpoints**

```css
/* Mobile First Approach */
--breakpoint-sm: 640px;   /* Small devices (phones) */
--breakpoint-md: 768px;   /* Medium devices (tablets) */
--breakpoint-lg: 1024px;  /* Large devices (laptops) */
--breakpoint-xl: 1280px;  /* Extra large (desktops) */
--breakpoint-2xl: 1536px; /* 2X large (large desktops) */
```

### **Container Max Widths**

```css
@media (min-width: 640px) { .container { max-width: 640px; } }
@media (min-width: 768px) { .container { max-width: 768px; } }
@media (min-width: 1024px) { .container { max-width: 1024px; } }
@media (min-width: 1280px) { .container { max-width: 1280px; } }
@media (min-width: 1536px) { .container { max-width: 1400px; } }
```

---

## ♿ Accessibility - Khả Năng Truy Cập

### **Color Contrast**

Tất cả màu sắc đều đạt **WCAG AA standard** (tỷ lệ tương phản >= 4.5:1):

- ✅ Text trên nền trắng: `#064E3B` (Dark green)
- ✅ White text trên Primary: `#FFFFFF` on `#059669`
- ✅ Primary text trên Light bg: `#047857` on `#ECFDF5`

### **Focus States**

```css
:focus-visible {
  outline: 2px solid #059669;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.15);
}
```

### **Screen Reader Support**

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## 📊 Design Principles - Nguyên Tắc Thiết Kế

### 1. **Eye-Friendly First (Dịu Mắt Trước Tiên)**
- ✅ Dùng màu xanh lá thay vì xanh dương (giảm ánh sáng xanh)
- ✅ Background gradient nhẹ thay vì pure white
- ✅ Contrast vừa phải, không quá chói

### 2. **Peaceful & Calm (Bình Yên & Tĩnh Lặng)**
- ✅ Animations mượt mà, không đột ngột
- ✅ Shadows nhẹ nhàng, không sắc nét
- ✅ Transitions <= 350ms

### 3. **Nature-Inspired (Lấy Cảm Hứng Từ Thiên Nhiên)**
- ✅ Primary color: Xanh lá mạ (cây cối)
- ✅ Secondary color: Xanh da trời (bầu trời)
- ✅ Accent color: Cam đất (đất, gỗ)
- ✅ Gradients mượt mà như thiên nhiên

### 4. **Consistent & Systematic (Nhất Quán & Hệ Thống)**
- ✅ Tất cả spacing theo 4px grid
- ✅ Border radius: 4px, 8px, 12px
- ✅ Shadows có 4 cấp độ rõ ràng
- ✅ Typography scale hợp lý

### 5. **Focus on Content (Tập Trung Vào Nội Dung)**
- ✅ Không gian trống hợp lý
- ✅ Màu sắc không làm phân tâm
- ✅ Hierarchy rõ ràng (h1 → h6)

---

## 🛠️ Usage Examples - Ví Dụ Sử Dụng

### **Hero Section**

```css
.hero-section {
  background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 50%, #A7F3D0 100%);
  padding: 5rem 0;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(5, 150, 105, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}
```

### **Book Card**

```css
.book-card {
  background: #fff;
  border: 1px solid #D1FAE5;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(5, 150, 105, 0.08);
  transition: all 0.3s ease;
}

.book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(5, 150, 105, 0.15), 
              0 0 20px rgba(5, 150, 105, 0.1);
  border-color: #34D399;
}
```

### **Navigation Menu**

```css
.nav-menu {
  background: linear-gradient(135deg, #059669 0%, #047857 100%);
  box-shadow: 0 2px 8px rgba(5, 150, 105, 0.2);
}

.nav-link {
  color: #fff;
  padding: 1rem 1.875rem;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, #34D399 0%, #6EE7B7 100%);
  transition: width 0.3s ease;
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.6);
}

.nav-link:hover::after {
  width: 100%;
}
```

---

## 📝 Do's and Don'ts

### ✅ Do's (Nên Làm)

1. **Luôn dùng CSS variables** thay vì hardcode màu
   ```css
   /* Good */
   color: var(--primary);
   
   /* Bad */
   color: #059669;
   ```

2. **Kết hợp gradients** cho depth và visual interest
   ```css
   background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
   ```

3. **Thêm glow effect** cho hover states quan trọng
   ```css
   box-shadow: 0 0 20px rgba(5, 150, 105, 0.15);
   ```

4. **Sử dụng transitions mượt mà**
   ```css
   transition: all var(--transition-base);
   ```

5. **Border radius soft** (4px, 8px, 12px)
   ```css
   border-radius: var(--radius-md); /* 8px */
   ```

### ❌ Don'ts (Không Nên Làm)

1. **Không dùng pure black hoặc pure white** cho text
   ```css
   /* Bad */
   color: #000000; /* Quá tối */
   
   /* Good */
   color: var(--dark); /* #064E3B - Softer */
   ```

2. **Không dùng quá nhiều màu accent**
   ```css
   /* Bad - Too many accent colors */
   .element { color: #EA580C; background: #EA580C; }
   
   /* Good - Accent color <= 10% */
   .icon { color: var(--accent); }
   ```

3. **Không dùng sharp borders** (0px, 1px, 2px)
   ```css
   /* Bad */
   border-radius: 2px;
   
   /* Good */
   border-radius: var(--radius-md); /* 8px */
   ```

4. **Không dùng animations quá nhanh**
   ```css
   /* Bad */
   transition: all 50ms;
   
   /* Good */
   transition: all var(--transition-base); /* 250ms */
   ```

5. **Không lạm dụng shadows**
   ```css
   /* Bad - Too many shadows */
   box-shadow: 0 0 5px, 0 5px 10px, 0 10px 20px, inset 0 0 5px;
   
   /* Good - Clean shadow */
   box-shadow: var(--shadow-md);
   ```

---

## 🚀 Implementation Checklist

Khi áp dụng Nature Library Design System, hãy đảm bảo:

- [ ] Tất cả màu sắc sử dụng CSS variables
- [ ] Spacing theo 4px grid (`--space-*`)
- [ ] Border radius: 4px, 8px, hoặc 12px
- [ ] Shadows có tông xanh nhẹ
- [ ] Buttons có gradient + glow hover
- [ ] Cards có lift effect khi hover
- [ ] Forms có focus state với glow
- [ ] Typography tuân theo scale đã định
- [ ] Transitions mượt mà (150-350ms)
- [ ] Color contrast đạt WCAG AA
- [ ] Mobile responsive (breakpoints chuẩn)
- [ ] Accessibility (focus states, sr-only)

---

## 📚 Resources & References

- **Color Palette:** Tailwind CSS Emerald & Cyan scales
- **Typography:** SF Pro Display, Inter
- **Icons:** Font Awesome
- **Inspiration:** Apple Design, Material You, Natural UI
- **Accessibility:** WCAG 2.1 Level AA

---

## 📞 Contact & Support

Nếu có thắc mắc về Design System, liên hệ:
- Design Team: design@library.com
- Documentation: docs.library.com/design-system

---

**Version:** 1.0.0  
**Last Updated:** November 27, 2025  
**Status:** ✅ Production Ready
