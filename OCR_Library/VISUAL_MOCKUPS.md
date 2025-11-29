# 🎨 Visual Mockups - Redesigned UI/UX

## 📖 Book Detail Page - Desktop View (1200px+)

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│                                                                          │
│  Navbar (Fixed)                                                          │
│                                                                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Container (max-width: 1200px, padding: 0 24px)                        │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  Breadcrumb                                                        │  │
│  │  🏠 Home / 📚 All Books / [Book Title]                           │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  ┌──────────────────┬─────────────────────────────────────────────┐    │
│  │                  │                                               │    │
│  │  LEFT COLUMN     │  RIGHT COLUMN                                │    │
│  │  (350px)         │  (1fr - Flexible)                            │    │
│  │                  │                                               │    │
│  │  ┌────────────┐  │  ┌──────────────────────────────────────┐   │    │
│  │  │            │  │  │  HEADER                               │   │    │
│  │  │   Book     │  │  │  ┌──────────────┬─────────────────┐  │   │    │
│  │  │   Cover    │  │  │  │ Title        │ [Report Issue]  │  │   │    │
│  │  │   Image    │  │  │  │ (36px bold)  │ Button          │  │   │    │
│  │  │            │  │  │  └──────────────┴─────────────────┘  │   │    │
│  │  │  350x525   │  │  └──────────────────────────────────────┘   │    │
│  │  │   (2:3)    │  │                                               │    │
│  │  │            │  │  ┌──────────────────────────────────────┐   │    │
│  │  │  Rounded   │  │  │  AUTHOR                               │   │    │
│  │  │  16px      │  │  │  👤 [Author Name] (18px)             │   │    │
│  │  │            │  │  └──────────────────────────────────────┘   │    │
│  │  │  Shadow    │  │                                               │    │
│  │  └────────────┘  │  ┌──────────────────────────────────────┐   │    │
│  │                  │  │  RATING                               │   │    │
│  │  ┌──┬──┬──┐     │  │  ⭐⭐⭐⭐⭐ 5.0 (128 reviews)         │   │    │
│  │  │  │  │  │     │  │  (20px stars, 18px text)             │   │    │
│  │  └──┴──┴──┘     │  └──────────────────────────────────────┘   │    │
│  │  Thumbnails     │                                               │    │
│  │  (80x110 each)  │  ┌──────────────────────────────────────┐   │    │
│  │                  │  │  META INFO CARD                       │   │    │
│  │  Sticky:         │  │  (Background: #F9FAFB)               │   │    │
│  │  top: 100px      │  │  (Padding: 24px, Rounded: 12px)      │   │    │
│  │                  │  │                                       │   │    │
│  │                  │  │  📅  Năm xuất bản    2024            │   │    │
│  │                  │  │  🏢  Nhà xuất bản    ABC Publisher   │   │    │
│  │                  │  │  📊  ISBN            978-123-456     │   │    │
│  │                  │  │                                       │   │    │
│  │                  │  └──────────────────────────────────────┘   │    │
│  │                  │                                               │    │
│  │                  │  ┌──────────────────────────────────────┐   │    │
│  │                  │  │  READING STATUS                       │   │    │
│  │                  │  │  (Gradient BG: mint green)           │   │    │
│  │                  │  │  (Padding: 24px, Rounded: 12px)      │   │    │
│  │                  │  │                                       │   │    │
│  │                  │  │  TRẠNG THÁI ĐỌC                      │   │    │
│  │                  │  │                                       │   │    │
│  │                  │  │  ┌────────┐ ┌────────┐ ┌────────┐   │   │    │
│  │                  │  │  │ 📖     │ │ ✅     │ │ 🔖     │   │   │    │
│  │                  │  │  │ Đang   │ │ Đã    │ │ Muốn   │   │   │    │
│  │                  │  │  │ đọc    │ │ đọc   │ │ đọc    │   │   │    │
│  │                  │  │  └────────┘ └────────┘ └────────┘   │   │    │
│  │                  │  │  (Active: green bg, white text)      │   │    │
│  │                  │  └──────────────────────────────────────┘   │    │
│  │                  │                                               │    │
│  └──────────────────┴─────────────────────────────────────────────┘    │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  DESCRIPTION SECTION                                              │  │
│  │  (Full width, Background: white, Padding: 32px)                  │  │
│  │                                                                    │  │
│  │  📄 Mô tả sách                                                    │  │
│  │                                                                    │  │
│  │  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        │  │
│  │  Sed do eiusmod tempor incididunt ut labore et dolore magna      │  │
│  │  aliqua. Ut enim ad minim veniam, quis nostrud exercitation...   │  │
│  │                                                                    │  │
│  │  [⬇️ Xem thêm] / [⬆️ Thu gọn]                                    │  │
│  │                                                                    │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

**Spacing & Measurements:**
- Container: 1200px max, 24px padding sides
- Grid gap: 48px between columns
- Card padding: 24-32px
- Border radius: 12-16px
- Image: 350px width (sticky position)
- Right column: Flexible (fills remaining space)

---

## 🚨 Report Modal - Detailed View

### Initial State (Request Edit Selected)

```
                    ┌────────────────────────────────────────────┐
                    │                                             │
   Overlay (60%    │  ⚠️ Báo cáo vấn đề              [✕]        │
   black, blur)    ├────────────────────────────────────────────┤
                    │                                             │
                    │  ┌───────────────────────────────────────┐ │
                    │  │ 🖼️ [60x90]  The Great Book           │ │
                    │  │             by John Doe                │ │
                    │  │  (Background: #F9FAFB, Padding: 16px) │ │
                    │  └───────────────────────────────────────┘ │
                    │                                             │
                    │  Loại yêu cầu                              │
                    │  ┌──────────────────┐ ┌─────────────────┐ │
                    │  │   ✏️             │ │   🗑️            │ │
                    │  │ Yêu cầu chỉnh sửa│ │  Yêu cầu xóa    │ │
                    │  │                  │ │                 │ │
                    │  │ [ACTIVE]         │ │ [INACTIVE]      │ │
                    │  │ Green border     │ │ Gray border     │ │
                    │  │ Green bg light   │ │ White bg        │ │
                    │  └──────────────────┘ └─────────────────┘ │
                    │  (Grid: 1fr 1fr, Gap: 12px)               │
                    │                                             │
                    │  Lý do *                                   │
                    │  ┌───────────────────────────────────────┐ │
                    │  │ [▼] Chọn lý do                        │ │
                    │  └───────────────────────────────────────┘ │
                    │  (Height: 46px, Padding: 12px 16px)       │
                    │                                             │
                    │  Mô tả chi tiết *                          │
                    │  ┌───────────────────────────────────────┐ │
                    │  │ Vui lòng mô tả chi tiết vấn đề cần   │ │
                    │  │ chỉnh sửa và đề xuất nội dung đúng... │ │
                    │  │                                       │ │
                    │  │                                       │ │
                    │  │                           450/1000    │ │
                    │  └───────────────────────────────────────┘ │
                    │  (Rows: 5, Min-height: 120px)             │
                    │                                             │
                    │  ┌───────────────────────────────────────┐ │
                    │  │                                        │ │
                    │  │    [Hủy]           [✉️ Gửi yêu cầu]   │ │
                    │  │  Secondary          Primary           │ │
                    │  │  (Gray bg)         (Green bg)         │ │
                    │  └───────────────────────────────────────┘ │
                    │  (Flex: right, Gap: 12px)                 │
                    │                                             │
                    └────────────────────────────────────────────┘
                           Modal: 600px width, centered
```

**Measurements:**
- Modal width: 600px (max 90vw on mobile)
- Modal padding: 28px
- Header height: ~70px
- Button height: 48px
- Input height: 46px
- Textarea min-height: 120px
- Border radius: 10-16px

---

### Dropdown Expanded (Request Edit)

```
┌────────────────────────────────────────────┐
│  Lý do *                                   │
│  ┌───────────────────────────────────────┐ │
│  │ [▲] Thông tin sai                     │ │
│  ├───────────────────────────────────────┤ │
│  │ ✓ Thông tin sai                       │ │ Active (green)
│  │   Thiếu thông tin                     │ │ Hover (light bg)
│  │   Tác giả không chính xác             │ │
│  │   Năm xuất bản sai                    │ │
│  │   Mô tả không đúng                    │ │
│  │   Khác...                             │ │
│  └───────────────────────────────────────┘ │
└────────────────────────────────────────────┘
```

---

### Success State

```
┌────────────────────────────────────────────┐
│                                             │
│              ┌──────────────┐              │
│              │              │              │
│              │      ✅      │              │
│              │   (80x80)    │              │
│              │  Animated    │              │
│              │   scaleIn    │              │
│              └──────────────┘              │
│         Gradient: #D1FAE5 → #A7F3D0        │
│                                             │
│         Gửi yêu cầu thành công!            │
│         (24px, Bold, #1F2937)              │
│                                             │
│  Cảm ơn bạn đã báo cáo. Yêu cầu của bạn   │
│  đã được ghi nhận và sẽ được xử lý trong  │
│  thời gian sớm nhất.                       │
│  (15px, Regular, #6B7280, Line: 1.6)      │
│                                             │
│              [Đóng]                        │
│         (Primary button)                   │
│                                             │
└────────────────────────────────────────────┘
      Padding: 48px 32px (vertical extra)
```

**Animation:**
- Overlay fadeIn: 200ms
- Modal slideUp: 300ms  
- Success icon scaleIn: 500ms
- Auto-close: 2000ms delay

---

## 📱 Mobile View (< 768px)

### Book Detail - Mobile Layout

```
┌─────────────────────────┐
│  📱 Mobile (375px)      │
├─────────────────────────┤
│                         │
│  Breadcrumb (wrap)      │
│  🏠 Home /              │
│  📚 Books /             │
│  [Title...]             │
│                         │
│  ┌─────────────────┐   │
│  │                 │   │
│  │   Book Cover    │   │
│  │    (Full W)     │   │
│  │   max-w: 400px  │   │
│  │   Centered      │   │
│  │                 │   │
│  └─────────────────┘   │
│  [Thumbnails]           │
│                         │
│  ┌─────────────────┐   │
│  │ [Title]         │   │
│  │ (22px)          │   │
│  │                 │   │
│  │ [Report Issue]  │   │
│  │ (Full width)    │   │
│  └─────────────────┘   │
│                         │
│  👤 Author (16px)      │
│                         │
│  ⭐⭐⭐⭐⭐ 5.0         │
│                         │
│  ┌─────────────────┐   │
│  │ Meta Info       │   │
│  │ (Stacked)       │   │
│  │                 │   │
│  │ Năm: 2024       │   │
│  │ NXB: ABC        │   │
│  │ ISBN: 123       │   │
│  └─────────────────┘   │
│                         │
│  ┌─────────────────┐   │
│  │ 📖 Đang đọc     │   │
│  ├─────────────────┤   │
│  │ ✅ Đã đọc       │   │
│  ├─────────────────┤   │
│  │ 🔖 Muốn đọc     │   │
│  └─────────────────┘   │
│  (Full width stack)     │
│                         │
│  ┌─────────────────┐   │
│  │ Mô tả...        │   │
│  │ [Xem thêm]      │   │
│  └─────────────────┘   │
│                         │
└─────────────────────────┘
```

**Mobile Adjustments:**
- Single column layout
- Image max-width: 400px, centered
- Report button: full width
- Status buttons: stacked (1 column)
- Reduced font sizes (22px title vs 36px)
- Reduced padding (20px vs 32px)

---

### Report Modal - Mobile View

```
┌───────────────────────┐
│ ⚠️ Báo cáo       [✕] │
├───────────────────────┤
│                       │
│ [Book info mini]      │
│                       │
│ Loại yêu cầu          │
│ ┌───────────────────┐ │
│ │ ✏️ Yêu cầu        │ │
│ │ chỉnh sửa         │ │
│ └───────────────────┘ │
│ ┌───────────────────┐ │
│ │ 🗑️ Yêu cầu xóa    │ │
│ └───────────────────┘ │
│ (Stacked, 1 column)   │
│                       │
│ Lý do *               │
│ [Dropdown]            │
│                       │
│ Mô tả *               │
│ [Textarea]            │
│                       │
│ ┌───────────────────┐ │
│ │ ✉️ Gửi yêu cầu    │ │
│ └───────────────────┘ │
│ ┌───────────────────┐ │
│ │ Hủy               │ │
│ └───────────────────┘ │
│ (Full width, stacked) │
│                       │
└───────────────────────┘
  Border-radius: 16px 16px 0 0
  (Bottom sheet style)
```

**Mobile Modal:**
- Full width (95vw)
- Bottom sheet style
- Buttons stacked, full width
- Type buttons stacked (1 column)
- Reduced padding: 20px

---

## 🎨 Color Usage Map

### Book Detail Page

**Background:**
- Page BG: `linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 100%)`
- Card BG: `#FFFFFF`
- Meta card BG: `#F9FAFB`
- Reading status BG: `linear-gradient(135deg, #F0FDF4, #ECFDF5)`

**Text:**
- Title: `#1F2937` (36px, 700)
- Author: `#6B7280` (18px, 400)
- Labels: `#6B7280` (14px, 600)
- Values: `#1F2937` (15px, 400)

**Buttons:**
- Report Issue border: `#E5E7EB` → hover: `#10b981`
- Report Issue bg: `#FFFFFF` → hover: `#F0FDF4`
- Status active: `#10b981` (bg), `#FFFFFF` (text)
- Status inactive: `#FFFFFF` (bg), `#6B7280` (text)

**Icons:**
- Primary icons: `#10b981`
- Rating stars: `#FCD34D`
- Meta icons: `#10b981`

---

### Report Modal

**Background:**
- Overlay: `rgba(0, 0, 0, 0.6)` + blur(4px)
- Modal BG: `#FFFFFF`
- Book info mini: `#F9FAFB`
- Type button active: `#D1FAE5` (light green)
- Type button inactive: `#FFFFFF`

**Borders:**
- Modal: none (shadow only)
- Inputs: `#E5E7EB` → focus: `#10b981`
- Type button active: `#10b981` (2px)
- Type button inactive: `#E5E7EB` (2px)

**Buttons:**
- Primary (Submit): `#10b981` bg, `#FFFFFF` text
- Secondary (Cancel): `#F3F4F6` bg, `#6B7280` text

**Success State:**
- Icon BG: `linear-gradient(135deg, #D1FAE5, #A7F3D0)`
- Icon color: `#10b981`
- Title: `#1F2937`
- Text: `#6B7280`

---

## 📏 Complete Spacing System

```css
/* Base spacing scale */
--space-1: 4px;    /* Tight gaps */
--space-2: 8px;    /* Icon gaps */
--space-3: 12px;   /* Button padding, small gaps */
--space-4: 16px;   /* Card padding, input padding */
--space-5: 20px;   /* Medium gaps */
--space-6: 24px;   /* Card padding, section gaps */
--space-8: 32px;   /* Large section padding */
--space-10: 40px;  /* Hero sections */
--space-12: 48px;  /* Major layout gaps */
--space-16: 64px;  /* Extra large gaps */

/* Component-specific */
Modal padding: 28px (var(--space-7))
Card padding: 24-32px (var(--space-6) to var(--space-8))
Button padding: 12px 24px (var(--space-3) var(--space-6))
Input padding: 12px 16px (var(--space-3) var(--space-4))
Grid gap: 48px (var(--space-12))
```

---

## 🎭 Interactive States

### Button States

**Report Issue Button:**
```css
Default:
  border: 2px solid #E5E7EB
  background: #FFFFFF
  color: #6B7280

Hover:
  border: 2px solid #10b981
  background: #F0FDF4
  color: #10b981
  
Active:
  transform: translateY(0)
  
Focus:
  outline: 2px solid #10b981
  outline-offset: 2px
```

**Status Button:**
```css
Inactive:
  border: 2px solid #E5E7EB
  background: #FFFFFF
  color: #6B7280
  
Hover:
  border: 2px solid #10b981
  background: #F0FDF4
  
Active:
  border: 2px solid #10b981
  background: #10b981
  color: #FFFFFF
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3)
```

---

### Input States

```css
Default:
  border: 2px solid #E5E7EB
  background: #FFFFFF

Focus:
  border: 2px solid #10b981
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1)
  outline: none

Error:
  border: 2px solid #EF4444
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1)

Disabled:
  background: #F3F4F6
  color: #9CA3AF
  cursor: not-allowed
```

---

## ✅ Implementation Checklist

### Frontend Components
- [x] ReportModal component
- [x] ReportModal styles
- [x] BookDetail redesign
- [x] BookDetail styles
- [x] Navbar cleanup
- [x] Remove Categories route
- [x] API helper functions
- [ ] Loading states
- [ ] Error handling
- [ ] Form validation
- [ ] Toast notifications

### Backend API
- [ ] Report model
- [ ] Report controller
- [ ] Report routes
- [ ] Auth middleware
- [ ] Input validation
- [ ] Error handling

### Testing
- [ ] Desktop responsive (1200px+)
- [ ] Tablet responsive (768-1024px)
- [ ] Mobile responsive (< 768px)
- [ ] Dark mode support
- [ ] Keyboard navigation
- [ ] Screen reader compatibility
- [ ] Form validation
- [ ] API integration

### Documentation
- [x] Design system
- [x] Visual mockups
- [x] Component specs
- [x] Color palette
- [x] Typography system
- [x] Spacing system
- [x] Interactive states

---

**File**: `VISUAL_MOCKUPS.md`  
**Version**: 1.0.0  
**Last Updated**: 2025-11-29  
**Status**: ✅ Frontend implemented, Backend pending
