# Internship & Opportunity Aggregator Platform

A full-stack web application for managing internship and career opportunities. Built with Next.js 14, TypeScript, Prisma, and SQLite.

## Features

### For Students
- 🔍 Browse and search opportunities
- 🏷️ Filter opportunities by domain (Web Development, Machine Learning, Core CS)
- 🔖 Bookmark opportunities for later
- ✅ Apply to opportunities and track applications
- 📊 Personal dashboard to manage bookmarks and applications

### For Admins
- ➕ Create new internship opportunities
- 📋 View all posted opportunities
- 🔐 Role-based access control

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict mode) |
| Database | SQLite |
| ORM | Prisma |
| Authentication | JWT (HTTP-only cookies) |
| Password Hashing | bcrypt |
| Styling | TailwindCSS |
| Deployment | Docker |

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── signup/route.ts    # POST - User registration
│   │   │   └── login/route.ts     # POST - User login
│   │   ├── opportunities/
│   │   │   ├── route.ts           # GET (public) / POST (admin)
│   │   │   └── [id]/
│   │   │       ├── apply/route.ts     # POST - Apply to opportunity
│   │   │       └── bookmark/route.ts  # POST - Toggle bookmark
│   │   └── user/
│   │       ├── bookmarks/route.ts     # GET - User's bookmarks
│   │       └── applications/route.ts  # GET - User's applications
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── dashboard/
│   │   ├── admin/page.tsx
│   │   └── student/page.tsx
│   ├── opportunities/
│   │   └── [id]/page.tsx
│   ├── layout.tsx
│   └── page.tsx                   # Public opportunity listing
├── components/
│   ├── Navbar.tsx
│   ├── OpportunityCard.tsx
│   └── ProtectedRoute.tsx
├── lib/
│   ├── prisma.ts                  # Prisma client singleton
│   ├── auth.ts                    # JWT/bcrypt utilities
│   └── apiResponse.ts             # Standardized API responses
└── styles/
    └── globals.css
```

## Database Schema

### User
- `id`: UUID (Primary Key)
- `name`: String
- `email`: String (Unique)
- `password`: String (bcrypt hashed)
- `role`: Enum (ADMIN | STUDENT)
- `createdAt`: DateTime

### Opportunity
- `id`: UUID (Primary Key)
- `title`: String
- `company`: String
- `description`: String
- `domain`: Enum (WEB | ML | CORE_CS)
- `location`: String
- `applicationLink`: String
- `createdBy`: UUID (Foreign Key → User)
- `createdAt`: DateTime

### Application
- `id`: UUID (Primary Key)
- `userId`: UUID (Foreign Key → User)
- `opportunityId`: UUID (Foreign Key → Opportunity)
- `appliedAt`: DateTime
- Unique constraint: (userId, opportunityId)

### Bookmark
- `id`: UUID (Primary Key)
- `userId`: UUID (Foreign Key → User)
- `opportunityId`: UUID (Foreign Key → Opportunity)
- `bookmarkedAt`: DateTime
- Unique constraint: (userId, opportunityId)

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

### Opportunities

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/opportunities` | List all opportunities (supports `?domain=` filter) | No |
| POST | `/api/opportunities` | Create opportunity | Admin |
| POST | `/api/opportunities/[id]/apply` | Apply to opportunity | Student |
| POST | `/api/opportunities/[id]/bookmark` | Toggle bookmark | Student |

### User

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/user/bookmarks` | Get user's bookmarks | Student |
| GET | `/api/user/applications` | Get user's applications | Student |

### HTTP Status Codes

| Status | Meaning |
|--------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthenticated |
| 403 | Forbidden (wrong role) |
| 409 | Conflict (duplicate) |
| 500 | Server Error |

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd internship-aggregator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

4. Generate Prisma client and run migrations:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Docker Deployment

### Build the Docker image:
```bash
docker build -t internship-aggregator .
```

### Run the container:
```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="file:./dev.db" \
  -e JWT_SECRET="your-production-secret" \
  internship-aggregator
```

## Development Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:studio` | Open Prisma Studio |

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client (Browser)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │    Pages    │  │ Components  │  │   Client-side State     │  │
│  │ (App Router)│  │   (React)   │  │   (localStorage + JWT)  │  │
│  └──────┬──────┘  └──────┬──────┘  └────────────┬────────────┘  │
│         │                │                       │                │
├─────────┴────────────────┴───────────────────────┴───────────────┤
│                         API Layer (Next.js)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│  │   Auth Routes   │  │ Opportunity API │  │    User API     │  │
│  │ (signup/login)  │  │   (CRUD)        │  │ (bookmarks/apps)│  │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘  │
│           │                    │                     │           │
│  ┌────────┴────────────────────┴─────────────────────┴────────┐  │
│  │                    Prisma ORM                              │  │
│  └────────────────────────────┬───────────────────────────────┘  │
│                               │                                   │
├───────────────────────────────┴───────────────────────────────────┤
│                         SQLite Database                           │
│                          (dev.db)                                 │
└───────────────────────────────────────────────────────────────────┘
```

## Security Features

- **Password Hashing**: bcrypt with 10 salt rounds
- **JWT Storage**: HTTP-only cookies (prevents XSS)
- **Role-based Access**: Middleware enforces ADMIN/STUDENT permissions
- **Input Validation**: Server-side validation on all endpoints
- **CSRF Protection**: SameSite cookie attribute

## License

MIT
