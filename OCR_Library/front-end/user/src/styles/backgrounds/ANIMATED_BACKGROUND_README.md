# Animated Library Background

## 📖 Overview
Subtle, modern animated background cho ứng dụng quản lý sách. Được thiết kế với phong cách tối giản, không gây rối mắt, tạo cảm giác chuyên nghiệp và thư giãn.

## ✨ Features

### 1. **Gradient Background**
- Màu mint green → soft white
- Breathing effect nhẹ (20s cycle)
- Tự động chuyển đổi cho dark mode

### 2. **Floating Book Icons**
- 5 icon sách dạng SVG outline
- Opacity cực thấp (3-5%)
- Chuyển động floating tự nhiên
- Rotation nhẹ (±3deg)
- Blur nhẹ cho hiệu ứng mềm mại

### 3. **Abstract Blob Shapes**
- 3 blob với gradient radial
- Filter blur 60px
- Wave motion nhịp nhàng
- Opacity 15-20%

### 4. **Floating Particles**
- 6 particles nhỏ (3px)
- Chuyển động lên từ từ
- Fade in/out tự nhiên
- Duration: 15-20s

### 5. **Wave Lines**
- 3 horizontal wave lines
- Gradient transparency
- Slide animation
- Tốc độ: 25-30s

### 6. **Ambient Glow**
- 2 glow spots lớn
- Breathing effect (8s cycle)
- Blur 100px
- Opacity rất thấp (8-12%)

## 🎨 Color Palette

### Light Mode
- Gradient: `#ECFDF5` → `#D1FAE5` → `#F0FDF4` → `#FFFFFF`
- Accents: `#059669`, `#10b981`, `#34d399`

### Dark Mode
- Gradient: `#101C16` → `#1a2820` → `#1E1E1E` → `#151515`
- Accents: `#34d399`, `#10b981`, `#6ee7b7`

## 🚀 Usage

### 1. Import Component
```jsx
import AnimatedLibraryBackground from './components/AnimatedLibraryBackground';
```

### 2. Add to Layout
```jsx
function App() {
  return (
    <>
      <AnimatedLibraryBackground />
      <YourContent />
    </>
  );
}
```

### 3. CSS Import (if needed)
```jsx
import './styles/backgrounds/animated-library-bg.css';
```

## 📁 File Structure
```
src/
├── components/
│   └── AnimatedLibraryBackground.jsx    # React component
└── styles/
    └── backgrounds/
        └── animated-library-bg.css      # Animation styles
```

## ⚙️ Customization

### Adjust Animation Speed
```css
/* In animated-library-bg.css */
.floating-book-1 {
  animation-duration: 25s; /* Slower: 30-40s, Faster: 15-20s */
}
```

### Change Opacity
```css
.floating-book {
  opacity: 0.03; /* Lower: 0.02, Higher: 0.05 */
}
```

### Modify Colors
```css
.blob-1 {
  background: radial-gradient(
    circle, 
    rgba(16, 185, 129, 0.2) 0%, /* Change color here */
    transparent 70%
  );
}
```

## 🎯 Performance Optimization

### 1. **GPU Acceleration**
```css
.animated-library-bg * {
  will-change: transform, opacity;
}
```

### 2. **Reduced Motion Support**
```css
@media (prefers-reduced-motion: reduce) {
  .animated-library-bg * {
    animation: none !important;
  }
}
```

### 3. **Responsive Design**
- Mobile: Smaller icons, fewer elements
- Tablet: Medium size
- Desktop: Full experience

### 4. **Fixed Positioning**
```css
.animated-library-bg {
  position: fixed;
  z-index: -1;
  pointer-events: none; /* No interference with UI */
}
```

## 📱 Responsive Behavior

### Tablet (≤768px)
- Book icons: 50px
- Blob shapes: 200px
- Ambient glow: 300px

### Mobile (≤480px)
- Wave lines: Hidden
- Particles: Hidden
- Only essential animations remain

## 🌓 Dark Mode Integration

Tự động chuyển đổi khi `data-theme="dark"` được áp dụng:

```jsx
// ThemeContext sẽ tự động apply
<html data-theme="dark">
```

## 🔧 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 💡 Tips

1. **Không gây rối mắt**: Opacity rất thấp (3-5%)
2. **Performance**: Sử dụng `transform` và `opacity` cho animations
3. **Accessibility**: Respects `prefers-reduced-motion`
4. **Layering**: `z-index: -1` để luôn ở phía sau content
5. **Pointer events**: `pointer-events: none` để không chặn clicks

## 🎭 Animation Timeline

| Element | Duration | Delay | Effect |
|---------|----------|-------|--------|
| Gradient | 20s | 0s | Breathing |
| Book 1 | 25s | 0s | Float + Rotate |
| Book 2 | 30s | 5s | Float + Rotate |
| Book 3 | 28s | 10s | Float + Rotate |
| Book 4 | 32s | 3s | Float + Rotate |
| Book 5 | 27s | 8s | Float + Rotate |
| Blob 1 | 18s | 0s | Wave motion |
| Blob 2 | 22s | 5s | Wave motion |
| Blob 3 | 20s | 10s | Wave motion |
| Particles | 15-20s | 0-7s | Float up + Fade |
| Waves | 25-30s | 0-10s | Horizontal slide |
| Glow | 8s | 0-4s | Breathing |

## 📊 File Size

- CSS: ~8KB (uncompressed)
- JSX Component: ~3KB
- Total: ~11KB (minimal impact)

## 🎨 Alternative Variations

### Minimal Version (Performance Priority)
Remove particles and wave lines:
```jsx
// Comment out in component
{/* <div className="particle particle-1"></div> */}
{/* <div className="wave-line wave-line-1"></div> */}
```

### Bold Version (More Visible)
Increase opacity:
```css
.floating-book { opacity: 0.08; }
.blob-shape { opacity: 0.25; }
```

## 🐛 Troubleshooting

### Background không hiển thị?
- Kiểm tra `z-index` của parent containers
- Đảm bảo không có `overflow: hidden` trên body

### Animation giật lag?
- Enable GPU acceleration
- Reduce số lượng elements
- Check `will-change` property

### Dark mode không chuyển đổi?
- Verify `data-theme="dark"` attribute
- Check ThemeContext integration

## 📝 License
MIT - Free to use and modify

---

**Created for**: OCR Library Management System  
**Style**: Modern, Minimal, Library-themed  
**Version**: 1.0.0
