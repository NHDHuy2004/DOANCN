# 🎨 Visual Mockups - Background Effects

## 📸 Mô Tả Trực Quan Các Hiệu Ứng

---

## 1️⃣ GRADIENT WAVE (Sóng Gradient Động)

### Light Mode
```
┌────────────────────────────────────────────────────────┐
│                    [NAVBAR]                             │
├────────────────────────────────────────────────────────┤
│                                                         │
│   ╔═══════════════════════════════════════════╗        │
│   ║  🌊 Background: Gradient Wave             ║        │
│   ║                                            ║        │
│   ║  • Mint green (#ECFDF5) ←→ Cream (#FCF8F3)║        │
│   ║  • Sóng chuyển động nhẹ nhàng             ║        │
│   ║  • Xoay ±2° + Scale 1.0 → 1.1             ║        │
│   ║  • Duration: 20 giây                      ║        │
│   ║  • Overlay: Emerald radial gradient       ║        │
│   ╚═══════════════════════════════════════════╝        │
│                                                         │
│   ┌─────────────────────────────────────────┐          │
│   │  📚 Book Content Card                   │          │
│   │  Background: rgba(255,255,255,0.9)      │          │
│   │  → Nội dung rõ ràng, dễ đọc             │          │
│   └─────────────────────────────────────────┘          │
│                                                         │
│                                     [🎨 Settings]       │
└────────────────────────────────────────────────────────┘
```

**Visual Flow:**
```
Frame 1 (0s):     ╔════════╗
                  ║ MINT   ║
                  ║  🌊    ║
                  ╚════════╝

Frame 2 (5s):      ╔══════╗
                   ║ MINT ║
                  ╱  🌊   ╲
                 ║  CREAM ║
                 ╚════════╝

Frame 3 (10s):   ╔══════════╗
                ║   CREAM   ║
                ║    🌊     ║
                ╚══════════╝

Frame 4 (15s):    ╔══════╗
                  ║ MINT ║
                 ╲  🌊   ╱
                  ║ CREAM║
                  ╚══════╝

Frame 5 (20s):   ╔════════╗  → Loop lại
                 ║ MINT   ║
                 ║  🌊    ║
                 ╚════════╝
```

### Dark Mode
```
┌────────────────────────────────────────────────────────┐
│                    [NAVBAR - Dark]                      │
├────────────────────────────────────────────────────────┤
│                                                         │
│   ╔═══════════════════════════════════════════╗        │
│   ║  🌊 Background: Gradient Wave (Dark)      ║        │
│   ║                                            ║        │
│   ║  • Slate (#0f172a) ←→ Slate-800 (#1e293b)║        │
│   ║  • Overlay: Bright emerald (#10b981)      ║        │
│   ║  • Tương tự light mode nhưng tối hơn      ║        │
│   ╚═══════════════════════════════════════════╝        │
│                                                         │
│   ┌─────────────────────────────────────────┐          │
│   │  📚 Book Card (Dark)                    │          │
│   │  Background: rgba(30,41,59,0.9)         │          │
│   │  Text: #10b981 (Emerald-500)            │          │
│   └─────────────────────────────────────────┘          │
│                                                         │
└────────────────────────────────────────────────────────┘
```

---

## 2️⃣ FLOATING ICONS (Icon Sách Trôi Nhẹ)

### Light Mode
```
┌────────────────────────────────────────────────────────┐
│                    [NAVBAR]                             │
├────────────────────────────────────────────────────────┤
│                                         📖 (opacity 4%) │
│                                                         │
│                 📑 (opacity 4%)                         │
│   ┌─────────────────────────────────────────┐          │
│   │  📚 Book List                           │  ✒️      │
│   │                                         │  (3%)    │
│   │  • Sách 1                     📖        │          │
│   │  • Sách 2                     (opacity  │          │
│   │  • Sách 3                      4%)      │          │
│   └─────────────────────────────────────────┘          │
│                                                         │
│          📑 (opacity 5%)                                │
│                                    ✒️ (opacity 3%)      │
│                 📖 (opacity 4%)                         │
│                                                         │
│                                     [🎨 Settings]       │
└────────────────────────────────────────────────────────┘

Icon Legend:
📖 = Book icon      (60% của icons)
📑 = Bookmark       (25% của icons)
✒️ = Pen/Feather   (15% của icons)
```

**Animation Flow:**
```
Vertical Movement (25-32 giây):

0s:    Bottom (100vh)
       📖 📑 ✒️
       ↑  ↑  ↑

8s:    Middle-Bottom (70vh)
         📖 📑
         ↑  ↑  ↑
              ✒️

16s:   Middle (50vh)
       📖
       ↑  📑
          ↑  ✒️
             ↑

24s:   Top (10vh)
       Fading out...
       
32s:   Invisible (-10vh)
       → Respawn at bottom
```

**Horizontal Drift:**
```
Start:  X = 0px
        📖
        
Mid:    X = +20px (drift right)
           📖
           
End:    X = +40px
              📖
```

### Dark Mode
```
┌────────────────────────────────────────────────────────┐
│                    [NAVBAR - Dark]                      │
├────────────────────────────────────────────────────────┤
│                                         📖 (opacity 8%) │
│                                         (brighter)      │
│                 📑 (opacity 8%)                         │
│   ┌─────────────────────────────────────────┐          │
│   │  📚 Book List (Dark)                    │  ✒️      │
│   │                                         │  (8%)    │
│   │  Icons màu emerald #10b981             │          │
│   │  Sáng hơn light mode để nổi bật        │          │
│   └─────────────────────────────────────────┘          │
│                                                         │
└────────────────────────────────────────────────────────┘
```

---

## 3️⃣ FLOATING PARTICLES (Hạt Ánh Sáng Trôi)

### Light Mode
```
┌────────────────────────────────────────────────────────┐
│                    [NAVBAR]                             │
├────────────────────────────────────────────────────────┤
│           ✨(amber)                                     │
│     ·                    ·                              │
│                ·                  ✨                    │
│   ┌─────────────────────────────────────────┐          │
│   │  📚 Content                   ·         │          │
│   │                                         │     ·    │
│   │     ·      ✨                           │          │
│   │                                         │   ✨     │
│   │            ·                   ·        │          │
│   └─────────────────────────────────────────┘          │
│                                                         │
│        ✨              ·                                │
│                 ·              ✨         ·             │
│      ·                    ·                             │
│                                     [🎨 Settings]       │
└────────────────────────────────────────────────────────┘

Particle Sizes:
· = 2px (smallest, ~20% particles)
✨= 3-4px (medium, ~50% particles)
✨ = 5-6px (largest, ~30% particles)

Colors: Warm Amber (#fbbf24, #f59e0b)
Glow: 8px radial shadow
```

**3 Animation Paths:**

**Path 1 - Straight Up:**
```
     ↑
     ✨ (no rotation)
     ↑
     ·
     ↑
```

**Path 2 - With Rotation:**
```
    ↑ ↗
   ✨  (360° rotation)
  ↖ ↑
  ·
 ↑
```

**Path 3 - Zigzag:**
```
    ↗
   ✨
  ↙ ↗
  ·
 ↑
```

**Opacity Animation:**
```
0s:     Opacity 0% (invisible)
        Bottom (100vh)

3s:     Opacity 60% (fade in)
        85vh

12s:    Opacity 80% (brightest)
        50vh  ← Peak brightness

20s:    Opacity 30% (fade out)
        15vh

25s:    Opacity 0% (invisible)
        -10vh → Respawn
```

### Dark Mode
```
┌────────────────────────────────────────────────────────┐
│                    [NAVBAR - Dark]                      │
├────────────────────────────────────────────────────────┤
│           ✨(emerald)                                   │
│     ·                    ·                              │
│                ·                  ✨                    │
│   ┌─────────────────────────────────────────┐          │
│   │  📚 Content (Dark)            ·         │          │
│   │                                         │     ·    │
│   │     ·      ✨ (brighter green)          │          │
│   │                                         │   ✨     │
│   └─────────────────────────────────────────┘          │
│                                                         │
│        ✨  (emerald #10b981)        ·                   │
│                 ·              ✨         ·             │
│                                     [🎨 Settings]       │
└────────────────────────────────────────────────────────┘

Colors: Cool Emerald (#10b981, #059669)
Glow: 10px radial shadow (brighter)
```

**Ambient Light Effect:**
```
┌────────────────────────────────────┐
│   ╔═════════════════════╗          │
│   ║    Radial Light     ║          │
│   ║    at top center    ║          │
│   ║  (subtle glow)      ║          │
│   ╚═════════════════════╝          │
│                                    │
│   Như ánh sáng từ cửa sổ          │
│   thư viện                         │
└────────────────────────────────────┘

Pulse: 0.3 → 0.6 opacity (8 seconds)
```

---

## 🎛️ Settings Panel Visual

```
┌─────────────────────────────────────────────┐
│  🎨 Hiệu Ứng Nền                      [✕]  │
├─────────────────────────────────────────────┤
│                                             │
│  [✓] Bật hiệu ứng nền                       │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  🌊  Gradient Wave              [✓]│   │
│  │  Sóng gradient nhẹ nhàng           │   │
│  │  Performance: ⭐⭐⭐⭐⭐              │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  📚  Floating Icons              [ ]│   │
│  │  Icon sách trôi nhẹ                │   │
│  │  Performance: ⭐⭐⭐⭐                │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  ✨  Floating Particles          [ ]│   │
│  │  Hạt ánh sáng trôi                 │   │
│  │  Performance: ⭐⭐⭐⭐                │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  💡 Hiệu ứng nền tạo cảm giác thư viện     │
│     sống động mà không ảnh hưởng nội dung │
│                                             │
└─────────────────────────────────────────────┘
     ▲
     │
     │
  ┌────┐
  │ 🎨 │  ← Floating button (bottom-right)
  └────┘
```

---

## 📱 Mobile View

### Reduced Elements
```
Desktop:                 Mobile:
┌────────────┐          ┌──────┐
│ 📖📑✒️     │          │ 📖   │
│ 📖📑✒️     │          │   📑 │
│ 📖📑       │   →      │ 📖   │
│   (8 icons)│          │(5)   │
└────────────┘          └──────┘

Desktop:                 Mobile:
┌────────────┐          ┌──────┐
│ ✨·✨·✨·  │          │ ✨·  │
│ ·✨·✨·✨  │          │ ·✨  │
│ ✨·✨·✨·  │   →      │ ✨·  │
│ (15 particles)         │(7)   │
└────────────┘          └──────┘
```

### Faster Animations
```
Desktop:  20-32 seconds
Mobile:   15-20 seconds
         (Tiết kiệm battery)
```

---

## 🎨 Color Palette Reference

### Gradient Wave
```
Light Mode:
┌─────┬─────┬─────┬─────┐
│Mint │Mint │Cream│Gray │
│#ECFD│#D1FA│#FCF8│#F3F4│
│F5   │E5   │F3   │F6   │
│0.6  │0.5  │0.5  │0.5  │
└─────┴─────┴─────┴─────┘

Dark Mode:
┌──────┬──────┬──────┐
│Slate │Slate │Slate │
│900   │800   │700   │
│#0f17 │#1e29 │#3341 │
│2a    │3b    │55    │
│0.95  │0.9   │0.85  │
└──────┴──────┴──────┘
```

### Floating Icons
```
Light:  rgba(5, 150, 105, 0.04)  ← Very subtle green
Dark:   rgba(16, 185, 129, 0.08) ← Brighter green
```

### Floating Particles
```
Light Mode (Warm):
┌─────────┬─────────┐
│ Amber   │ Amber   │
│ 400     │ 500     │
│ #fbbf24 │ #f59e0b │
│ 0.3     │ 0.2     │
└─────────┴─────────┘

Dark Mode (Cool):
┌──────────┬──────────┐
│ Emerald  │ Emerald  │
│ 500      │ 600      │
│ #10b981  │ #059669  │
│ 0.4      │ 0.25     │
└──────────┴──────────┘
```

---

## 🎬 Animation Timing

### Gradient Wave
```
Timeline (20 seconds):

0s   ──────────────────────────────────────
     Rotation: 0°, Scale: 1.0
     
5s   ──────────────────────────────────────
     Rotation: +2°, Scale: 1.05
     
10s  ──────────────────────────────────────
     Rotation: 0°, Scale: 1.1 (Max)
     
15s  ──────────────────────────────────────
     Rotation: -2°, Scale: 1.05
     
20s  ──────────────────────────────────────
     Rotation: 0°, Scale: 1.0 → LOOP
```

### Floating Icons
```
Timeline (28 seconds):

0s   ──────────────────────────────────────
     Y: 100vh, Opacity: 0%, Rotation: 0°
     
7s   ──────────────────────────────────────
     Y: 70vh, Opacity: 5%, Rotation: 126°
     
14s  ──────────────────────────────────────
     Y: 50vh, Opacity: 4%, Rotation: 180°
     
21s  ──────────────────────────────────────
     Y: 30vh, Opacity: 3%, Rotation: 234°
     
28s  ──────────────────────────────────────
     Y: -10vh, Opacity: 0%, Rotation: 360°
     → RESPAWN at bottom
```

### Floating Particles
```
Timeline (18 seconds):

0s   ──────────────────────────────────────
     Y: 100vh, Opacity: 0%, Scale: 0
     
1.8s ──────────────────────────────────────
     Y: 90vh, Opacity: 60%, Scale: 1.0
     
9s   ──────────────────────────────────────
     Y: 50vh, Opacity: 80% (Peak), Scale: 1.2
     
16.2s ─────────────────────────────────────
     Y: 10vh, Opacity: 40%, Scale: 0.8
     
18s  ──────────────────────────────────────
     Y: -10vh, Opacity: 0%, Scale: 0
     → RESPAWN
```

---

## 📊 Side-by-Side Comparison

```
┌──────────────┬──────────────┬──────────────┐
│Gradient Wave │Floating Icons│Particles     │
├──────────────┼──────────────┼──────────────┤
│              │              │              │
│   🌊 Sóng    │   📖 Icons   │   ✨ Hạt     │
│   gradient   │   trôi       │   trôi       │
│              │              │              │
│   Modern     │   Classic    │   Artistic   │
│              │              │              │
│   2 layers   │   8 divs     │   15 divs    │
│              │              │              │
│   20s loop   │   25-32s     │   15-25s     │
│              │              │              │
│   ⭐⭐⭐⭐⭐   │   ⭐⭐⭐⭐     │   ⭐⭐⭐⭐     │
│              │              │              │
└──────────────┴──────────────┴──────────────┘
```

---

**Visual Guide Created:** November 27, 2025  
**Purpose:** Help users visualize background effects before implementation  
**Format:** ASCII art + descriptions
