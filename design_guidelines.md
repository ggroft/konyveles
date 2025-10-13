# Design Guidelines: Sewing Recipe Manager

## Design Approach
**System-Based Approach**: Modern utility design inspired by productivity tools like Notion and Linear, adapted for a craft-focused application. The interface prioritizes clarity, efficient data management, and a warm, approachable aesthetic suitable for creative hobbyists.

## Core Design Principles
1. **Clarity First**: Information hierarchy supports quick scanning of recipes and materials
2. **Craft Warmth**: Professional tool with inviting, creative touches
3. **Efficient Workflows**: Minimal clicks for common CRUD operations
4. **Visual Organization**: Clear separation between recipes, materials, and their relationships

## Color Palette

**Light Mode:**
- Primary: 25 60% 55% (warm terracotta/coral - evokes fabric and craft)
- Secondary: 210 15% 40% (neutral slate for text and borders)
- Background: 30 20% 98% (warm off-white)
- Surface: 0 0% 100% (pure white for cards)
- Success: 142 70% 45% (for confirmations)
- Destructive: 0 72% 50% (for delete actions)

**Dark Mode:**
- Primary: 25 65% 60% (lighter terracotta for contrast)
- Secondary: 210 15% 70% (lighter slate)
- Background: 220 15% 12% (deep charcoal)
- Surface: 220 13% 18% (elevated surfaces)
- Muted text: 210 10% 60%

## Typography
- **Primary Font**: Inter (via Google Fonts) - clean, readable
- **Headings**: Font weight 600-700, sizes: text-3xl (recipes), text-2xl (sections), text-xl (cards)
- **Body**: Font weight 400, text-base for descriptions, text-sm for metadata
- **Labels**: Font weight 500, text-sm, uppercase tracking-wide for section headers

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 or p-8
- Section spacing: mb-8 or mb-12
- Grid gaps: gap-6 for cards, gap-4 for list items
- Form field spacing: space-y-4

**Container Strategy:**
- Max width: max-w-7xl for main content
- Two-column layouts: 2/3 (main content) + 1/3 (sidebar) on desktop
- Responsive breakpoints: mobile-first, stack columns at md breakpoint

## Component Library

**Navigation:**
- Top navbar with logo, main navigation links (Recipes, Materials, Settings)
- Active state with subtle underline or background highlight
- Mobile: Hamburger menu with slide-out drawer

**Recipe Cards:**
- Rounded corners (rounded-lg)
- Subtle shadow (shadow-sm, hover:shadow-md transition)
- Thumbnail area at top (if image exists), title, brief description
- Footer with material count badge and action buttons (Edit, Delete)
- Grid layout: 1 column mobile, 2-3 columns desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

**Material Table/List:**
- Data table with columns: Name, Type, Color, Quantity, Actions
- Sortable headers
- Row hover states with slight background change
- Inline edit capability or quick action buttons
- Search/filter bar above table

**Forms (Add/Edit):**
- Modal dialogs or slide-over panels for add/edit operations
- Clearly labeled inputs with helper text
- Material selection uses multi-select with quantity inputs
- Primary action button (Save) prominent and right-aligned
- Cancel/Close as secondary action

**Recipe Detail View:**
- Hero section with recipe name and description
- Tabbed or sectioned layout: Instructions | Required Materials
- Materials shown as a clean list with quantities
- Edit and Delete buttons in header area

**Buttons:**
- Primary: Filled with primary color for main actions
- Secondary: Outline style for alternative actions
- Destructive: Red/error color for delete operations
- Icon buttons for quick actions in cards/tables

**Data Display:**
- Badges for categories, material counts (rounded-full, small text)
- Status indicators using color-coded dots or pills
- Empty states with friendly illustrations and "Add Recipe" CTAs

**Search & Filter:**
- Sticky search bar at top of recipe/material lists
- Filter chips below search for active filters
- Clear all filters option

## Interactions & Animations
- Subtle hover states on cards and buttons (transform scale or shadow changes)
- Smooth transitions for modals/dialogs (fade + slide)
- Loading states with spinners for data operations
- Toast notifications for success/error feedback (top-right corner)
- Minimal page transitions - prefer instant updates with optimistic UI

## Images
**No Large Hero Image** - This is a utility application focused on data management.

**Material Thumbnails**: Optional small square thumbnails (80x80px or 120x120px) for fabric swatches/colors in material lists - use placeholder colored squares if no images

**Recipe Images**: Optional rectangular images (16:9 aspect ratio) for recipe cards to show finished projects - these should be modest in size, not hero-scale

## Accessibility
- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Focus states clearly visible with outline rings
- Keyboard navigation for all interactive elements
- Screen reader labels for icon-only buttons
- Form validation with clear error messages below inputs

## Special Considerations
- Quick Add buttons prominently placed (floating action button or header CTA)
- Breadcrumbs for navigation within recipe details
- Confirmation dialogs for destructive actions
- Autosave indicators for long forms
- Material linking interface uses drag-and-drop or checkbox selection with quantity inputs