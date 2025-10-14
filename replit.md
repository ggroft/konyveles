# Sewing Recipe Manager

## Overview

The Sewing Recipe Manager is a full-stack web application designed to help users organize and manage their sewing projects. The application allows users to create and manage sewing recipes (project patterns), track materials inventory, and maintain customer information. Built with a modern tech stack, it provides an intuitive interface for managing the complete lifecycle of sewing projects from planning to execution.

## Recent Changes (October 14, 2025)

### Configurable Data Source (Latest)
- Added configuration file (`server/config.ts`) to switch between MySQL and mock data
- Two storage modes available: MySQL (production) and Mock (development/testing)
- Mock storage implementation with in-memory data for offline development
- Environment variable `DATA_SOURCE` controls which storage to use
- Default mode is 'mock' for easy setup without database configuration
- See `CONFIG_README.md` for detailed setup instructions
- Server logs indicate current data source on startup

### MySQL Decimal Field Handling (October 13, 2025)
- Fixed decimal field handling for MySQL compatibility
- All decimal fields (prices, totals, discounts) now properly handled as strings from database
- Updated frontend to parse string decimals before arithmetic operations
- Order form and customer detail pages properly display decimal values
- Date fields support both Date objects and string formats
- Mock data updated to match MySQL data types

### Customer Order History Feature
- Added comprehensive order tracking for customers
- Click on any customer in the table to view their order history
- Customer detail page displays customer information and complete order history
- Order history includes: order number, dates (order/deadline/shipment), shipment type, payment status, payment type, discount, bill number, and total amount
- Payment status displayed as color-coded badges (paid/pending/overdue/cancelled)
- CustomerContext manages customer and order state globally
- Changes in customer list immediately reflect in detail pages
- Empty state shows "No orders found" for customers without orders

### Recipe Image Upload Feature
- Added image upload/modify/delete functionality to recipe forms
- Images are stored as base64 data URLs for easy preview and display
- Recipe cards now display uploaded images with resize-to-fit (object-contain)
- Recipe detail pages show full-size recipe images
- Upload UI includes file selection button
- Change and remove buttons available when image is present

### Recipe Image Size Configuration
- Admin settings now include recipe image size configuration
- Three size options: Small (h-32), Medium (h-48), Large (h-64)
- Size setting applies globally to all recipe cards
- Changes in admin propagate immediately to recipe displays
- Settings persisted in application context (SettingsContext)

### Settings Context Enhancements
- Centralized application settings management
- Currency settings (code and symbol)
- Units of measure configuration
- Material types management
- Recipe image size preference
- All settings accessible throughout the application

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & UI Library**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing instead of React Router
- **Tailwind CSS** for utility-first styling with custom design tokens

**Component Strategy**
- **shadcn/ui** component library (New York style variant) providing pre-built, accessible UI components
- Component library is locally managed with path aliases (@/components, @/lib, @/hooks)
- Design system based on HSL color values with CSS custom properties for theming
- Supports light/dark mode with theme persistence via localStorage

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- **React Context** for global state (SettingsContext, CustomerContext)
- Currently using in-memory mock data (marked with "todo: remove mock functionality")
- CustomerContext manages customer and order data globally
- Optimistic updates and caching strategies configured via queryClient

**Design Principles**
- System-based design approach inspired by Notion and Linear
- Warm terracotta/coral primary color (HSL: 25 60% 55%) to evoke craft aesthetic
- Mobile-first responsive design with breakpoints at md (768px)
- Spacing system based on Tailwind units (2, 4, 6, 8, 12, 16, 20, 24)
- Inter font family for clean, readable typography

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript running on Node.js
- Custom Vite integration for development with middleware mode
- Request/response logging middleware for API monitoring
- Error handling middleware for centralized error responses

**Database Layer**
- **MySQL Database** on user's home server for offline operation
- **Drizzle ORM** configured for MySQL
- Schema defined in TypeScript with Drizzle-Zod integration for validation
- Migration management via drizzle-kit
- Decimal fields stored as strings (MySQL standard)
- Full transaction support for atomic multi-table operations

**Storage Pattern**
- Abstract `IStorage` interface defining CRUD operations
- **Two implementations available**:
  1. `MySQLStorage` - Production database on home server
  2. `MockStorage` - In-memory storage for development/testing
- Configurable via `DATA_SOURCE` environment variable ('mysql' or 'mock')
- Default mode is 'mock' for easy development without database setup
- Both implementations provide identical API interface
- Mock storage includes pre-populated test data and settings

**API Design**
- RESTful API structure with `/api` prefix convention
- JSON request/response bodies
- Session management ready (connect-pg-simple for PostgreSQL sessions)
- Routes registered via centralized `registerRoutes` function

### Data Models

**Core Entities**
1. **Recipes** - Sewing project patterns with name, description, instructions, associated materials, and optional image
2. **Materials** - Inventory items with properties like name, type, unit of measure, dimensions, quantity, and unit price
3. **Customers** - Client information including contact details, location (country/county/city), and referral source
4. **Orders** - Customer order tracking with order number, dates (order/deadline/shipment), shipment type, payment status/type, discount, bill number, and total amount
5. **Recipe Materials** - Junction table linking recipes to materials with quantities
6. **Application Settings** - Centralized configuration for currency, units of measure, material types, and recipe image display preferences

**Schema Features**
- UUID primary keys generated via PostgreSQL `gen_random_uuid()`
- Zod schemas derived from Drizzle tables for runtime validation
- Type inference for Insert and Select operations

### Build & Deployment

**Development Workflow**
- `npm run dev` - Development mode with tsx for TypeScript execution
- `npm run build` - Production build (Vite for frontend, esbuild for backend)
- `npm run db:push` - Push Drizzle schema changes to database
- Replit-specific plugins for development (cartographer, dev-banner, runtime error overlay)

**Production Strategy**
- Frontend builds to `dist/public` directory
- Backend bundles to `dist/index.js` as ESM module
- Static file serving from built frontend
- Environment variable `DATABASE_URL` required for database connection

## External Dependencies

### Third-Party UI Components
- **Radix UI** - Headless UI primitives for accessibility (dialogs, dropdowns, popovers, etc.)
- **Lucide React** - Icon library for consistent iconography
- **cmdk** - Command menu component for search/filter functionality
- **embla-carousel-react** - Carousel/slider component

### Database & ORM
- **Neon Database** (@neondatabase/serverless) - Serverless PostgreSQL provider
- **Drizzle ORM** - TypeScript ORM with zod integration for schema validation
- **connect-pg-simple** - PostgreSQL session store for Express sessions

### Development Tools
- **Replit Plugins** - Development tooling for Replit environment (cartographer, dev-banner, runtime-error-modal)
- **date-fns** - Date utility library for formatting and manipulation
- **class-variance-authority (CVA)** - Utility for managing component variants
- **clsx** & **tailwind-merge** - Utility functions for conditional className composition

### Validation & Forms
- **Zod** - Schema validation library
- **React Hook Form** with @hookform/resolvers for form state management and validation

### Notes
- Application is set up with Drizzle but currently uses mock in-memory data
- Authentication infrastructure is partially in place (user schema, session store) but not fully implemented
- Design guidelines document suggests a two-column layout (2/3 main + 1/3 sidebar) for desktop views