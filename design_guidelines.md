# Design Guidelines: Kookmin University Textbook Marketplace

## Design Approach: Material Design System
**Rationale**: This utility-focused academic marketplace requires clarity, efficiency, and trust. Material Design provides excellent patterns for information-dense interfaces, form interactions, and mobile-first experiences that Korean university students expect.

## Core Design Principles
1. **Academic Professionalism**: Clean, trustworthy interface befitting university commerce
2. **Mobile-First Efficiency**: Students browse primarily on mobile devices
3. **Information Clarity**: Dense content (listings, forms) must be scannable
4. **Korean Typography Excellence**: Proper handling of Hangul characters

---

## Color Palette

**Light Mode (Primary)**
- Primary: 220 70% 50% (University blue - trust and academic authority)
- Primary Hover: 220 70% 45%
- Secondary: 150 50% 45% (Success green for "sold" states)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Border: 220 15% 90%
- Text Primary: 220 20% 15%
- Text Secondary: 220 10% 45%

**Accent Colors**
- Warning (pending): 40 90% 55%
- Error: 0 70% 50%
- Success: 150 50% 45%

---

## Typography

**Fonts**
- Primary: 'Noto Sans KR' (Google Fonts) - Excellent Hangul rendering
- Fallback: -apple-system, 'Malgun Gothic', sans-serif

**Type Scale**
- Hero/H1: text-4xl font-bold (36px)
- H2 (Section): text-2xl font-semibold (24px)
- H3 (Cards): text-lg font-semibold (18px)
- Body: text-base (16px)
- Small/Meta: text-sm (14px)
- Micro: text-xs (12px)

**Korean-Specific Considerations**
- Increased line-height for Hangul: leading-relaxed (1.625) for body text
- Slightly wider letter-spacing for readability: tracking-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 8, 12, 16** consistently
- Micro spacing: p-2, gap-2
- Component padding: p-4, p-6
- Section spacing: py-12, py-16
- Large gaps: gap-8, space-y-8

**Container Widths**
- Max content width: max-w-7xl
- Form containers: max-w-2xl
- Card grids: grid with responsive columns

**Responsive Grid**
```
Mobile (default): Single column, full-width cards
Tablet (md:): 2 columns for book listings
Desktop (lg:): 3 columns for book listings
Admin Dashboard: 2-column layout (sidebar + content)
```

---

## Component Library

### Navigation
**Top Navigation Bar**
- Fixed position with subtle shadow (shadow-sm)
- Height: h-16
- Contains: Logo (left), Menu items (center/right), Auth buttons
- Mobile: Hamburger menu with slide-out drawer
- Background: Surface white with border-b

**Menu Items**
- "전체 도서" (All Books)
- "판매하기" (Sell) - Triggers auth check
- "판매 책 관리" (My Listings) - Auth required
- User profile icon (when logged in)

### Book Listing Cards
**Card Structure** (Material Design elevation-1)
- Image: aspect-[3/4], object-cover, rounded-t-lg
- Padding: p-4
- Title: text-lg font-semibold, line-clamp-2
- Metadata: Department badge, course name
- Price: text-2xl font-bold, primary color
- Condition badge: Small pill (rounded-full px-3 py-1)
- Seller info: Small text with student ID (partially masked)
- Action button: Full-width, mt-4

**Card Hover State**
- Subtle lift: hover:shadow-lg transition
- Border highlight: hover:border-primary

### Forms
**Input Fields** (Material Design style)
- Label: text-sm font-medium mb-2
- Input: border rounded-lg p-3, focus:ring-2 focus:ring-primary
- Helper text: text-xs text-gray-500 mt-1
- Error state: border-red-500, text-red-600

**Form Sections**
1. Book Information (image upload, title, course, department)
2. Pricing & Condition (price input, condition dropdown)
3. Seller Information (auto-filled from auth, email/phone)
4. Submit button: Large, primary, full-width on mobile

**Image Upload Zone**
- Dashed border: border-2 border-dashed
- Large dropzone: min-h-48
- Icon + "사진 등록" text
- Preview thumbnails: grid-cols-2 gap-4

### Buttons
**Primary Button**
- Solid background: bg-primary text-white
- Padding: px-6 py-3
- Rounded: rounded-lg
- Hover: brightness-110

**Secondary Button**
- Outline: border-2 border-primary text-primary
- Same padding and rounding
- Hover: bg-primary/10

**Success Button** (판매완료)
- bg-green-600 text-white
- Used only for "Mark as Sold" action

### Modals & Overlays
**Authentication Modal**
- Centered overlay with backdrop-blur
- Modal: max-w-md, rounded-xl, shadow-2xl
- Tabs for 회원가입 (Signup) / 로그인 (Login)
- Email validation for @kookmin.ac.kr domain

**Purchase Contact Modal**
- Shows seller details in structured layout
- Call/Email buttons with icons
- "구매 관심 있음" quick action
- Close button: top-right with X icon

### Admin Dashboard
**Layout**
- Left sidebar (w-64): Navigation menu
- Main content: Expandable data tables
- Stats cards at top: Total listings, Active, Sold, Ads

**Data Tables**
- Sticky header
- Alternating row colors: odd:bg-gray-50
- Action buttons in last column
- Pagination at bottom

### Footer
**Three Sections** (grid-cols-1 md:grid-cols-3)
1. About/Links
2. Advertiser Recruitment Notice
3. Ad Application Form (inline, simple)

---

## Images

**Hero Section**: None - This is a utility marketplace, lead directly with book listings

**Book Images**: User-uploaded photos of textbooks
- Consistent aspect ratio enforcement (3:4)
- Placeholder for no-image: Gray background with book icon
- Multiple images per listing (carousel on detail view)

**Decorative Elements**
- University logo in navigation (small, h-8)
- Empty state illustrations (e.g., "아직 등록된 책이 없습니다")

---

## Animations
Use sparingly - Material Design motion principles:
- Page transitions: None (instant load preferred)
- Modal entrance: Fade + subtle scale (200ms)
- Button interactions: Standard hover brightness
- Loading states: Skeleton screens (pulse animation)

---

## Mobile Optimization
- Bottom navigation for key actions (optional)
- Sticky "판매하기" FAB (Floating Action Button) bottom-right
- Touch-friendly targets: min-h-12 for all interactive elements
- Swipe gestures for image galleries
- Collapsible filters for book search

---

## Trust & Safety Elements
- Verified email badge: Small checkmark icon next to @kookmin.ac.kr
- Student ID partial display: 2019****
- "안전거래 팁" (Safe Trading Tips) section in footer
- Report listing button (flag icon, subtle)