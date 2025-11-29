# 🎨 VISUAL DESIGN MOCKUPS
## Minimal Monochrome Design - OCR Library

---

## 🏠 HOME PAGE

```
┌────────────────────────────────────────────────────────────────────┐
│  TOPBAR (White BG, 1px border)                                     │
│  About · Contact · Help                    🔔 Notifications  @User │
├────────────────────────────────────────────────────────────────────┤
│  NAVBAR (White BG, sticky)                                         │
│  📚 BookLibrary    [Search books...]     📞 +84 123 456 789       │
├────────────────────────────────────────────────────────────────────┤
│  MENU (Dark BG)                                                    │
│  📖 All Books  │  📑 Categories  │  ➕ Add Book  │  🚩 Reports    │
├────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │  HERO SECTION (White BG, lots of space)                     │  │
│  │                                                              │  │
│  │  Welcome to BookLibrary                                     │  │
│  │  Discover, explore, and contribute to our extensive         │  │
│  │  collection of books                                        │  │
│  │                                                              │  │
│  │  [Browse Books]  [Add Book]                                 │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │  FEATURES (Gray BG)                                          │  │
│  │                                                              │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐                     │  │
│  │  │   🔍    │  │   📤    │  │   👤    │                     │  │
│  │  │ Search  │  │  Share  │  │ Manage  │                     │  │
│  │  └─────────┘  └─────────┘  └─────────┘                     │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │  Featured Books                          [View All →]       │  │
│  │  ───────────────────────────────────────────────────────    │  │
│  │                                                              │  │
│  │  📕  📗  📘  📙  📕  📗  📘  📙                              │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │  CTA SECTION (Dark BG)                                       │  │
│  │                                                              │  │
│  │         Start Building Your Library Today                   │  │
│  │         Join our community                                  │  │
│  │                                                              │  │
│  │              [Sign Up Now]                                  │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
├────────────────────────────────────────────────────────────────────┤
│  FOOTER (Dark BG)                                                  │
│  BookLibrary  │  Quick Links  │  Account  │  Contact              │
│  Social: [F] [T] [I] [L]                                          │
└────────────────────────────────────────────────────────────────────┘
```

---

## 📑 CATEGORIES PAGE

```
┌────────────────────────────────────────────────────────────────────┐
│  [NAVBAR - Same as above]                                          │
├────────────────────────────────────────────────────────────────────┤
│                                                                     │
│           📑 Book Categories                                       │
│           Explore our collection organized by categories           │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │  FILTER TABS (White card)                                    │  │
│  │  [All Books (240)] [Fiction (80)] [Science (45)] ...        │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐         │
│  │  📖      │  │  🔬      │  │  💻      │  │  📚      │         │
│  │          │  │          │  │          │  │          │         │
│  │ Fiction  │  │ Science  │  │   Tech   │  │ History  │         │
│  │ 80 books │  │ 45 books │  │ 32 books │  │ 28 books │         │
│  │          │  │          │  │          │  │          │         │
│  │ [📕📗📘] │  │ [📗📘📙] │  │ [📘📙📕] │  │ [📙📕📗] │         │
│  │          │  │          │  │          │  │          │         │
│  │[View All]│  │[View All]│  │[View All]│  │[View All]│         │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘         │
│                                                                     │
└────────────────────────────────────────────────────────────────────┘
```

---

## 📖 BOOK CARD (Component)

```
┌─────────────────────┐
│                     │
│   ┌─────────────┐   │
│   │             │   │  ← Book Cover Image (320px height)
│   │   BOOK      │   │
│   │   COVER     │   │
│   │             │   │
│   └─────────────┘   │
│                     │
├─────────────────────┤
│ Book Title Here     │ [Approved] ← Badge
│                     │
│ 👤 Author Name      │
│ 🏢 Publisher        │
│ ───────────────     │ ← Border line
│ 📅 2024  📚 5 qty   │
└─────────────────────┘

HOVER STATE:
┌─────────────────────┐
│   ┌─────────────┐   │
│   │             │   │ ← Subtle scale up (1.03x)
│   │   [View]    │   │ ← Overlay with button appears
│   │             │   │
│   └─────────────┘   │
│ ──────────────────  │ ← Lift up 2px
│ (Shadow increases)  │
└─────────────────────┘
```

---

## 🎨 COLOR PALETTE VISUAL

```
PRIMARY COLORS:
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   #0EA5E9   │  │   #0284C7   │  │   #7DD3FC   │
│  Sky Blue   │  │ Sky Blue 600│  │ Sky Blue 300│
│  (Primary)  │  │   (Hover)   │  │   (Light)   │
└─────────────┘  └─────────────┘  └─────────────┘

GRAYSCALE:
┌───┬───┬───┬───┬───┬───┬───┬───┬───┐
│900│800│700│600│500│400│300│200│100│
│███│███│██░│██░│█░░│█░░│░░░│░░░│░░░│
└───┴───┴───┴───┴───┴───┴───┴───┴───┘
Dark ←────────────────────────→ Light

SEMANTIC:
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   #10B981   │  │   #EF4444   │  │   #F59E0B   │
│   Success   │  │   Danger    │  │   Warning   │
│   (Green)   │  │    (Red)    │  │  (Amber)    │
└─────────────┘  └─────────────┘  └─────────────┘
```

---

## 🔘 BUTTON STYLES

```
PRIMARY:
┌──────────────────┐
│  Browse Books    │  ← Sky Blue BG, White text
└──────────────────┘

OUTLINE:
┌──────────────────┐
│  Learn More      │  ← White BG, Gray border, Primary text
└──────────────────┘

DARK:
┌──────────────────┐
│  Get Started     │  ← Dark BG, White text
└──────────────────┘

SIZES:
┌──────┐  ┌────────────┐  ┌─────────────────┐
│ Small│  │   Medium   │  │      Large      │
└──────┘  └────────────┘  └─────────────────┘
```

---

## 🏷️ BADGE STYLES

```
[Approved]  [Pending]  [Rejected]

┌─────────┐  ┌─────────┐  ┌─────────┐
│APPROVED │  │ PENDING │  │REJECTED │
│ Green   │  │ Amber   │  │  Red    │
└─────────┘  └─────────┘  └─────────┘
Light BG with dark text (high contrast)
```

---

## 📱 RESPONSIVE BEHAVIOR

```
DESKTOP (> 1024px):
┌────────────────────────────────────────┐
│  [Book] [Book] [Book] [Book]           │  ← 4 columns
└────────────────────────────────────────┘

TABLET (768px - 1024px):
┌────────────────────────────────────────┐
│  [Book] [Book] [Book]                  │  ← 3 columns
└────────────────────────────────────────┘

MOBILE (< 768px):
┌────────────────────────────────────────┐
│  [Book]                                │  ← 1 column
│  [Book]                                │
│  [Book]                                │
└────────────────────────────────────────┘
```

---

## 🎯 SPACING SYSTEM

```
MICRO (4-8px):
[Icon] [Gap] [Text]
       ↑ space-2

COMPONENT (12-24px):
┌──────────────┐
│ ↕ space-5    │  ← Padding
│   Content    │
│ ↕ space-5    │
└──────────────┘

SECTION (48-80px):
┌──────────────┐
│   Section 1  │
│              │ ↕ space-12 (48px)
├──────────────┤
│   Section 2  │
└──────────────┘
```

---

## ✨ ANIMATION EXAMPLES

```
HOVER EFFECTS:

Card:
[Normal] → [Hover: lift 2px + shadow]

Button:
[Normal] → [Hover: darker color + lift 1px]

Link:
Normal → Underline appears


TRANSITIONS:

Fast (150ms):    Color changes, border
Base (250ms):    Transform, opacity
Slow (350ms):    Complex animations
```

---

## 🎨 TYPOGRAPHY HIERARCHY

```
H1: 48px / 700 / -0.04em
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

H2: 36px / 700 / -0.03em
━━━━━━━━━━━━━━━━━━━━

H3: 30px / 600 / -0.02em
━━━━━━━━━━━━━━━━

H4: 24px / 600
━━━━━━━━━━━━

Body: 16px / 400 / 1.6 line-height
Regular paragraph text with comfortable reading experience

Small: 14px / 500
Metadata, captions, labels

Tiny: 12px / 600 / uppercase
BADGES, TAGS, LABELS
```

---

## 📐 LAYOUT GRID

```
DESKTOP CONTAINER:
┌────────────────────────────────────────┐
│ ← 32px →  Content Area  ← 32px →      │
│           Max 1280px                   │
└────────────────────────────────────────┘

MOBILE CONTAINER:
┌────────────────────────────────────────┐
│← 16px → Content ← 16px →               │
└────────────────────────────────────────┘
```

---

**Tất cả design đã được implement trong CSS files!** ✨

Để xem live preview, hãy chạy:
```bash
npm run dev
```
