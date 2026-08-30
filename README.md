 CRM (MVP)

A lightweight, role-based Customer Relationship Management (CRM) platform built to manage sales leads, track opportunity pipelines through an interactive Kanban board, convert qualified prospects into customers, enforce access security, and maintain administrative audit trails.

 🛠️ Tech Stack & Technical Rationale

 Frontend
- React & TypeScript: Provides strong typing, reusability, and modular component design.
- Tailwind CSS: Delivers responsive, consistent layout styling without CSS bloat.
- @hello-pangea/dnd: Offers smooth, accessible drag-and-drop state management for the Kanban board.
- PapaParse: Enables fast client-side CSV parsing for bulk data import and export.

 Backend
- Node.js & Express: Lightweight, event-driven HTTP server architecture with middleware extensibility.
- TypeScript: Ensures end-to-end type safety between database entities, service layers, and API responses.
- Zod: Enforces strict runtime request payload validation across API routes.
- Prisma ORM: Handles type-safe SQL query generation, schema migrations, and relational mapping.
- Vitest & Supertest: Provides lightweight unit and integration testing capabilities for Express routes.

 Database
- PostgreSQL: Selected for strict relational integrity between Users, Leads, Customers, Opportunities, and Audit Logs.

 ✨ Core Features Implemented

1. Lead Management & Pipeline: Full Lead CRUD operations with status workflow (NEW, CONTACTED, QUALIFIED, LOST, CONVERTED).
2. Lead Conversion: Direct 1-to-1 conversion of qualified Leads into Customer records with duplicate prevention logic.
3. Interactive Opportunities Kanban Board: Drag-and-drop opportunity cards across stages (QUALIFICATION, PROPOSAL, NEGOTIATION, WON, LOST) with optimistic UI updates and real-time column total recalculations.
4. Role-Based Access Control (RBAC): Multi-tier access management (ADMIN, SALES_MANAGER, SALES_REP) enforced at both the API level (rbac.middleware.ts) and UI level (RoleGuard).
5. Data Import & Export: Client-side CSV parser allowing bulk lead creation and exporting existing lists.
6. Audit Trail Logging: Automatic database logging (AuditLog) capturing user IDs, action names (LEAD_CREATED, LEAD_CONVERTED, etc.), resource IDs, and timestamps for system operations.
7. Automated Testing: Endpoint integration tests using Vitest and Supertest.



 🚀 Getting Started & Installation

 Prerequisites
- Node.js (v18.x or higher)
- npm or yarn
- PostgreSQL instance running locally or via a cloud provider (e.g., Neon).

 1. Database & Backend Setup

```bash
# Navigate to the server folder
cd server

# Install dependencies
npm install

# Create environment configuration file
# Create a .env file inside /server with the following variables:
DATABASE_URL="postgresql://username:password@localhost:5432/cruvels_crm?schema=public"
JWT_SECRET="your_secure_jwt_secret_key"
PORT=5000

# Push Prisma schema to the database
npx prisma db push

# Start backend development server
npm run dev
```

### 2. Frontend Setup

```bash
# Navigate to the client folder in a new terminal
cd client

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

The frontend will start at `http://localhost:5173` and proxy requests to `http://localhost:5000`.

## 🧪 Running Tests

To run the automated backend test suite with Vitest:

```bash
cd server
npm test
```

## 📂 Project Architecture

```
crm/
├── client/                     # Frontend React Application
│   ├── src/
│   │   ├── components/         # Reusable UI components (LeadTable, RoleGuard)
│   │   ├── context/            # AuthContext & user state
│   │   ├── pages/              # Main route views (Leads, Opportunities Kanban, Dashboard)
│   │   └── services/           # Axios API client functions
│   └── package.json
│
├── server/                     # Backend Express API Application
│   ├── prisma/                 # Prisma Schema & Database Models
│   ├── src/
│   │   ├── __tests__/          # Vitest integration test suites
│   │   ├── controllers/        # Request handlers
│   │   ├── middleware/         # Auth JWT verification & RBAC access guards
│   │   ├── schemas/            # Zod validation schemas
│   │   ├── services/           # Business logic & Prisma ORM calls
│   │   ├── app.ts              # Express application configuration
│   │   └── server.ts           # HTTP server listener
│   └── package.json
└── README.md
```

## ⚖️ Engineering Decisions & Trade-offs

- Modular Express Structure: Separated app.ts (Express instance) from server.ts (app.listen) to allow supertest to run route tests cleanly without port collision issues.
- Focused MVP Scope: Prioritized core sales workflows (Leads, Deals, Drag-and-Drop Kanban, Conversion, Audit Logs, and RBAC) over complex ERP capabilities like invoice handling or payroll processing.
- Optimistic UI Updates: Drag-and-drop card movements update local UI state immediately to prevent layout stutter while background API calls save changes to the database.

## 🔒 Security & Safety

- Direct password storage is avoided using bcryptjs salted hashes.
- Stateless authorization is governed via JSON Web Tokens (JWT).
- Sensitive connection credentials are excluded from source control via .gitignore.
- All data displayed in the system consists of synthetic dummy data.
