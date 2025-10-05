# Kookmin University Textbook Marketplace

## Overview

A specialized web platform for Kookmin University students to buy and sell used textbooks. The marketplace facilitates peer-to-peer transactions within the university community, focusing on academic materials with features for listing management, direct contact between buyers and sellers, and advertising opportunities for businesses.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript
- Vite as the build tool and development server
- Wouter for client-side routing
- TanStack Query (React Query) for server state management

**UI Framework:**
- Shadcn/ui component library (New York style variant)
- Radix UI primitives for accessible components
- Tailwind CSS for styling with custom design system
- Material Design principles for information-dense academic interface

**Design System:**
- Korean-first typography using 'Noto Sans KR' font
- Mobile-first responsive design approach
- Custom color palette with university blue (220 70% 50%) as primary
- HSL-based theming with light mode as default
- Material Design patterns for academic professionalism

**Key Components:**
- `Header` - Navigation with authentication state
- `BookCard` - Product listing display
- `AuthModal` - Login/signup with university email validation (@kookmin.ac.kr)
- `BookListingForm` - Create new listings with image upload
- `PurchaseContactModal` - Seller contact information display
- `Footer` - Advertisement submission form

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ES modules (type: "module")
- Session-based authentication using express-session
- PostgreSQL session store (connect-pg-simple)

**API Design:**
- RESTful API endpoints under `/api` namespace
- Session-based auth (no JWT)
- Cookie-based session persistence (30-day expiry)

**Key Routes:**
- `POST /api/auth/signup` - User registration with university validation
- `POST /api/auth/login` - Session-based authentication
- `POST /api/auth/logout` - Session destruction
- `GET /api/auth/me` - Current user retrieval
- `GET /api/books` - List all books
- `GET /api/books/my` - User's listings
- `POST /api/books` - Create book listing
- `PATCH /api/books/:id/sold` - Mark as sold
- `POST /api/ads` - Advertisement submission
- `GET /api/admin/books` - Admin book management
- `GET /api/admin/ads` - Admin advertisement management

### Data Storage

**Database:**
- PostgreSQL via Neon serverless
- Drizzle ORM for type-safe database operations
- WebSocket-based connection (neonConfig.webSocketConstructor)

**Schema Design:**

*Users Table:*
- UUID primary key (gen_random_uuid)
- University email (unique constraint)
- Plain text password (no hashing - security concern)
- Student ID, name, department, phone
- Created timestamp

*Books Table:*
- UUID primary key
- Title, course name, department
- Integer price, condition text
- Description, optional image URL
- Seller email (foreign relationship)
- Boolean sold status
- Created timestamp

*Ads Table:*
- UUID primary key
- Company name, CEO name
- Contact phone and email
- Created timestamp

**Data Access Layer:**
- `DbStorage` class implementing `IStorage` interface
- Methods for CRUD operations on users, books, and ads
- Drizzle ORM query builder with type safety
- Zod schemas (drizzle-zod) for validation

### External Dependencies

**Database Service:**
- Neon Postgres serverless database
- WebSocket-based connection protocol
- Environment variable: `DATABASE_URL`

**Session Management:**
- PostgreSQL-backed session store
- Auto-creation of session table
- 30-day cookie lifetime
- Environment variable: `SESSION_SECRET` (defaults to insecure value)

**Development Tools:**
- Replit-specific plugins (cartographer, dev-banner, runtime-error-modal)
- Vite HMR over HTTP server
- TSX for TypeScript execution in development

**UI Component Libraries:**
- 30+ Radix UI primitives (@radix-ui/react-*)
- Embla Carousel for image galleries
- Lucide React for icons
- date-fns for date formatting
- cmdk for command palette patterns

**Build Pipeline:**
- Vite for frontend bundling
- esbuild for server-side bundling
- PostCSS with Tailwind and Autoprefixer
- Drizzle Kit for database migrations

**Form Management:**
- React Hook Form with Zod resolvers
- Type-safe form validation
- Integration with Shadcn/ui form components

**Security Considerations:**
- Plain text password storage (needs bcrypt/argon2)
- Default session secret in code (needs environment override)
- University email validation for signup (@kookmin.ac.kr domain)
- Session-only authentication (no token refresh mechanism)