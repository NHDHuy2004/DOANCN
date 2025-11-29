# 🎨 READING STATUS - VISUAL FLOW DIAGRAM

## 📊 Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    BookDetail.jsx                            │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           BookReadingStatus Component                  │  │
│  │                                                         │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐      │  │
│  │  │  📖 Đang    │  │  ✅ Đã      │  │  🔖 Muốn    │      │  │
│  │  │    đọc     │  │    đọc     │  │    đọc     │      │  │
│  │  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘      │  │
│  │        │               │               │              │  │
│  │        └───────────────┴───────────────┘              │  │
│  │                        ↓                               │  │
│  │              [ State Management ]                      │  │
│  │                        ↓                               │  │
│  │              [ API Integration ]                       │  │
│  └────────────────────────┬────────────────────────────┘  │
└───────────────────────────┼────────────────────────────────┘
                            ↓
        ┌──────────────────────────────────┐
        │   src/api/readingStatus.js       │
        │                                  │
        │  ┌────────────┐  ┌────────────┐ │
        │  │ Real API   │  │ Mock API   │ │
        │  │ (Backend)  │  │(localStorage)│
        │  └────────────┘  └────────────┘ │
        └──────────────────────────────────┘
```

---

## 🔄 State Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                   INITIAL STATE                              │
│                   status = 'reading'                         │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  ACTIVE    │  │  INACTIVE  │  │  INACTIVE  │            │
│  │  📖 Blue   │  │  ✅ Gray   │  │  🔖 Gray   │            │
│  └────────────┘  └────────────┘  └────────────┘            │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ User clicks "Đã đọc"
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              OPTIMISTIC UPDATE (0ms)                         │
│              status = 'read'                                 │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │  INACTIVE  │  │  ACTIVE    │  │  INACTIVE  │            │
│  │  📖 Gray   │  │  ✅ Green  │  │  🔖 Gray   │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│                                                              │
│  Toast: "✅ Đã đánh dấu là đã đọc!"                         │
│  Animation: Scale + Pulse                                    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ API Call (500ms)
                            ↓
                    ┌───────────────┐
                    │   API Call    │
                    │ PUT /reading- │
                    │  status/:id   │
                    └───────┬───────┘
                            │
                  ┌─────────┴─────────┐
                  │                   │
                  ↓                   ↓
         ┌────────────────┐  ┌────────────────┐
         │   SUCCESS      │  │     ERROR      │
         │                │  │                │
         │ Keep state =   │  │ Rollback to    │
         │   'read'       │  │   'reading'    │
         │                │  │                │
         │ Update         │  │ Show error     │
         │ previousStatus │  │ toast          │
         └────────────────┘  └────────────────┘
```

---

## 🎬 Animation Timeline

```
TIME: 0ms ────────────────────────────────────────────► 1000ms
      │                                                      │
      │ User Click                                           │
      ↓                                                      │
  ┌───────┐                                                  │
  │ Click │                                                  │
  └───┬───┘                                                  │
      │                                                      │
      ↓─────────────────────────────────────────────────────┘
      
  0ms:  State update (React)
        └─► Button color change
        └─► Icon change
        
  0-50ms:  Transform translate
           └─► translateY(-2px)
           
  0-300ms: Scale animation
           └─► 1 → 1.05 → 1
           
  0-500ms: Icon pulse
           └─► Scale 1 → 1.2 → 1
           
  0-200ms: Toast slide in
           └─► translateX(400px → 0)
           
  500ms:   API call starts
           └─► Loading shimmer
           
  500-1000ms: Shimmer animation
              └─► Left: -100% → 100%
              
  1000ms+: API response
           ├─► Success: Keep state
           └─► Error: Rollback animation
```

---

## 🎨 Color States Matrix

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│   STATE      │   READING    │     READ     │     WANT     │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ Background   │ Gradient     │ Gradient     │ Gradient     │
│              │ #3b82f6 →    │ #10b981 →    │ #f59e0b →    │
│              │ #2563eb      │ #059669      │ #d97706      │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ Text Color   │ White        │ White        │ White        │
│              │ #FFFFFF      │ #FFFFFF      │ #FFFFFF      │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ Icon         │ 📖 book-open │ ✅ check-    │ 🔖 bookmark  │
│              │              │   circle     │              │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ Shadow       │ rgba(59,130, │ rgba(16,185, │ rgba(245,158,│
│              │ 246, 0.3)    │ 129, 0.3)    │ 11, 0.3)     │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ Border       │ #3b82f6      │ #10b981      │ #f59e0b      │
└──────────────┴──────────────┴──────────────┴──────────────┘

INACTIVE STATE (All buttons when not active):
├─► Background: var(--bg-secondary) → #E5E7EB
├─► Text: var(--text-secondary) → #6B7280
├─► Border: var(--border-color) → #D1D5DB
└─► Shadow: None
```

---

## 🔀 User Interaction Flow

```
                    [ User on Book Detail Page ]
                                │
                                ↓
                    ┌───────────────────────┐
                    │ See 3 Status Buttons  │
                    └───────┬───────────────┘
                            │
          ┌─────────────────┼─────────────────┐
          │                 │                 │
          ↓                 ↓                 ↓
    ┌──────────┐      ┌──────────┐     ┌──────────┐
    │  Click   │      │  Click   │     │  Click   │
    │ "Đang    │      │ "Đã      │     │ "Muốn    │
    │  đọc"    │      │  đọc"    │     │  đọc"    │
    └─────┬────┘      └─────┬────┘     └─────┬────┘
          │                 │                 │
          ↓                 ↓                 ↓
    ┌──────────┐      ┌──────────┐     ┌──────────┐
    │ Is Same? │      │ Is Same? │     │ Is Same? │
    └─────┬────┘      └─────┬────┘     └─────┬────┘
          │                 │                 │
      YES │ NO          YES │ NO          YES │ NO
          │                 │                 │
          ↓                 ↓                 ↓
    ┌──────────┐      ┌──────────┐     ┌──────────┐
    │  Toast   │      │  Update  │     │  Update  │
    │  Info    │      │   UI     │     │   UI     │
    │  "Đang   │      │  Green   │     │  Orange  │
    │  đọc"    │      │  Active  │     │  Active  │
    └──────────┘      └─────┬────┘     └─────┬────┘
                            │                 │
                            ↓                 ↓
                      ┌──────────┐     ┌──────────┐
                      │ Call API │     │ Call API │
                      └─────┬────┘     └─────┬────┘
                            │                 │
                            ↓                 ↓
                      ┌──────────┐     ┌──────────┐
                      │ Success? │     │ Success? │
                      └─────┬────┘     └─────┬────┘
                            │                 │
                        YES │ NO          YES │ NO
                            │                 │
                            ↓                 ↓
                      ┌──────────┐     ┌──────────┐
                      │   Keep   │     │ Rollback │
                      │   State  │     │ + Error  │
                      └──────────┘     └──────────┘
```

---

## 📱 Responsive Layout

### Desktop (> 768px):
```
┌────────────────────────────────────────────────────────┐
│ Book Detail Page                                       │
│                                                        │
│ ┌────────────────────────────────────────────────┐   │
│ │ Book Cover     │  Book Information              │   │
│ │                │  Title, Author, Year           │   │
│ │    [Image]     │  Rating, Publisher             │   │
│ │                │                                │   │
│ │                │  ┌──────────────────────────┐ │   │
│ │                │  │ Trạng thái đọc           │ │   │
│ │                │  │                          │ │   │
│ │                │  │ [Đang đọc] [Đã đọc]     │ │   │
│ │                │  │              [Muốn đọc]  │ │   │
│ │                │  └──────────────────────────┘ │   │
│ └────────────────────────────────────────────────┘   │
│                                                        │
│ [Description Section]                                  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Mobile (≤ 768px):
```
┌─────────────────────────┐
│ Book Detail Page        │
│                         │
│ ┌─────────────────────┐ │
│ │   Book Cover        │ │
│ │                     │ │
│ │     [Image]         │ │
│ │                     │ │
│ └─────────────────────┘ │
│                         │
│ Book Information        │
│ Title, Author, Year     │
│                         │
│ ┌─────────────────────┐ │
│ │ Trạng thái đọc      │ │
│ │                     │ │
│ │ [  Đang đọc  ]      │ │
│ │ [   Đã đọc   ]      │ │
│ │ [  Muốn đọc  ]      │ │
│ └─────────────────────┘ │
│                         │
│ [Description]           │
│                         │
└─────────────────────────┘
```

---

## 🗂️ File Dependencies

```
BookDetail.jsx
    │
    ├─► import BookReadingStatus from '../components/BookReadingStatus'
    │
    └─► <BookReadingStatus bookId={id} />
                │
                ├─► BookReadingStatus.jsx
                │       │
                │       ├─► import './BookReadingStatus.css'
                │       │       │
                │       │       └─► Animations, Colors, Responsive
                │       │
                │       ├─► import { updateReadingStatus } from '../api/readingStatus'
                │       │       │
                │       │       ├─► Real API (api/client.js)
                │       │       │       │
                │       │       │       └─► Axios → Backend
                │       │       │
                │       │       └─► Mock API (readingStatusMock.js)
                │       │               │
                │       │               └─► localStorage
                │       │
                │       ├─► import { toast } from 'react-toastify'
                │       │       │
                │       │       └─► Toast notifications
                │       │
                │       └─► State Management
                │               │
                │               ├─► useState(status)
                │               ├─► useState(loading)
                │               └─► useState(previousStatus)
                │
                └─► Props
                        │
                        ├─► bookId (required)
                        └─► initialStatus (optional)
```

---

## 🎭 State Machine

```
                    ┌───────────────┐
                    │   READING     │◄────────┐
                    │   (Default)   │         │
                    └───────┬───────┘         │
                            │                 │
                  ┌─────────┼─────────┐       │
                  │                   │       │
                  ↓                   ↓       │
          ┌───────────┐       ┌───────────┐  │
          │   READ    │       │   WANT    │  │
          │  (Green)  │       │ (Orange)  │  │
          └─────┬─────┘       └─────┬─────┘  │
                │                   │         │
                └─────────┬─────────┘         │
                          │                   │
                          ↓                   │
                    ┌───────────┐             │
                    │  Can go   │             │
                    │   back    │─────────────┘
                    │    to     │
                    │  READING  │
                    └───────────┘

Rules:
├─► Only ONE state active at a time
├─► From READING → Can go to READ or WANT
├─► From READ → Can go to WANT or back to READING
├─► From WANT → Can go to READ or back to READING
└─► Cannot be READ and WANT simultaneously
```

---

## 📊 Data Flow

```
┌──────────────────────────────────────────────────────────┐
│                    Component Mount                        │
└────────────────────────┬─────────────────────────────────┘
                         ↓
            ┌────────────────────────┐
            │ useEffect() triggered  │
            └────────────┬───────────┘
                         ↓
            ┌────────────────────────┐
            │ Call getReadingStatus()│
            └────────────┬───────────┘
                         ↓
        ┌────────────────────────────────┐
        │ API: GET /reading-status/:id   │
        └────────────┬───────────────────┘
                     ↓
        ┌────────────────────────┐
        │ Response received      │
        └────────────┬───────────┘
                     ↓
        ┌────────────────────────┐
        │ setStatus(response)    │
        │ setPreviousStatus()    │
        └────────────┬───────────┘
                     ↓
        ┌────────────────────────┐
        │ Component rendered     │
        │ with current status    │
        └────────────────────────┘
                     │
                     │ User clicks button
                     ↓
        ┌────────────────────────┐
        │ handleButtonClick()    │
        └────────────┬───────────┘
                     ↓
        ┌────────────────────────┐
        │ Is same status?        │
        └────────────┬───────────┘
                     │
            ┌────────┴────────┐
            │                 │
           YES               NO
            │                 │
            ↓                 ↓
    ┌──────────────┐  ┌──────────────┐
    │ Show toast   │  │ setStatus()  │
    │ "Already set"│  │ (optimistic) │
    └──────────────┘  └──────┬───────┘
                             ↓
                   ┌──────────────────┐
                   │ saveToDatabase() │
                   └──────┬───────────┘
                          ↓
            ┌─────────────────────────┐
            │ PUT /reading-status/:id │
            └──────┬──────────────────┘
                   ↓
        ┌──────────────────────┐
        │   Response           │
        └──────┬───────────────┘
               │
      ┌────────┴────────┐
      │                 │
   SUCCESS           ERROR
      │                 │
      ↓                 ↓
┌──────────┐     ┌──────────────┐
│Keep state│     │ Rollback     │
│Update    │     │ Show error   │
│previous  │     │ toast        │
└──────────┘     └──────────────┘
```

---

## 🎨 CSS Class Hierarchy

```
.reading-status-section
    │
    ├─► .section-label
    │       └─► Font: 0.875rem, uppercase, letter-spacing
    │
    └─► .status-buttons
            │
            ├─► .status-btn (Base class)
            │       │
            │       ├─► Default state
            │       │   ├─► Background: var(--bg-secondary)
            │       │   ├─► Color: var(--text-secondary)
            │       │   └─► Border: var(--border-color)
            │       │
            │       ├─► :hover (Inactive)
            │       │   └─► Transform: translateY(-2px)
            │       │
            │       ├─► :focus
            │       │   └─► Outline: Blue ring
            │       │
            │       ├─► .active (Modifier)
            │       │   │
            │       │   ├─► .reading
            │       │   │   ├─► Background: Blue gradient
            │       │   │   ├─► Shadow: Blue glow
            │       │   │   └─► Animation: statusActivate
            │       │   │
            │       │   ├─► .read
            │       │   │   ├─► Background: Green gradient
            │       │   │   ├─► Shadow: Green glow
            │       │   │   └─► Animation: statusActivate
            │       │   │
            │       │   └─► .want
            │       │       ├─► Background: Orange gradient
            │       │       ├─► Shadow: Orange glow
            │       │       └─► Animation: statusActivate
            │       │
            │       ├─► .loading
            │       │   ├─► Opacity: 0.7
            │       │   ├─► Cursor: not-allowed
            │       │   └─► ::after → Shimmer effect
            │       │
            │       └─► i (Icon)
            │           ├─► Font-size: 1.125rem
            │           ├─► Transition: all 0.2s
            │           └─► .active i → Animation: iconPulse
            │
            └─► @media (max-width: 768px)
                └─► Flex-direction: column
```

---

## 🔄 Lifecycle Diagram

```
┌──────────────────────────────────────────────────────────┐
│                  Component Lifecycle                      │
└──────────────────────────────────────────────────────────┘

1. Mount Phase
   ┌────────────────┐
   │ Constructor    │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ useState init  │
   │ - status       │
   │ - loading      │
   │ - previousStat │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ Render (1st)   │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ useEffect()    │
   │ Fetch status   │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ Re-render      │
   │ With fetched   │
   │ status         │
   └────────────────┘

2. Update Phase (User clicks button)
   ┌────────────────┐
   │ Event handler  │
   │ called         │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ setState()     │
   │ (optimistic)   │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ Re-render      │
   │ New UI         │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ API call       │
   │ (async)        │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ Response       │
   │ Success/Error  │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ setState()     │
   │ Final state    │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ Re-render      │
   │ (if error)     │
   └────────────────┘

3. Unmount Phase
   ┌────────────────┐
   │ Component      │
   │ unmounts       │
   └───────┬────────┘
           ↓
   ┌────────────────┐
   │ Cleanup        │
   │ (if needed)    │
   └────────────────┘
```

---

**Created by:** Senior React Developer  
**Date:** 2025-11-29  
**Purpose:** Visual guide for Reading Status feature
