# 01 - Project Setup - Design

## Approach
Create a monorepo structure with separate backend and frontend directories. Each follows a modular architecture with clear separation of concerns.

## Project Structure

### Backend (NestJS - Modular Architecture)
```
/backend
├── package.json
├── tsconfig.json
├── nest-cli.json
├── .env.example
├── .env
└── /src
    ├── main.ts
    ├── app.module.ts
    ├── /config
    │   ├── config.module.ts
    │   ├── database.config.ts
    │   └── app.config.ts
    ├── /common
    │   ├── /decorators
    │   ├── /filters
    │   │   └── http-exception.filter.ts
    │   ├── /interceptors
    │   ├── /guards
    │   └── /pipes
    │       └── validation.pipe.ts
    └── /modules
        └── /claims  (example module structure)
            ├── claims.module.ts
            ├── /controllers
            │   └── claims.controller.ts
            ├── /services
            │   └── claims.service.ts
            ├── /repositories
            │   └── claims.repository.ts
            ├── /entities
            │   └── claim.entity.ts
            ├── /dto
            │   ├── create-claim.dto.ts
            │   └── update-claim.dto.ts
            └── /interfaces
                └── claim.interface.ts
```

### Frontend (Next.js - Modular Architecture)
```
/frontend
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── .env.local.example
├── .env.local
├── /app
│   ├── layout.tsx
│   ├── page.tsx
│   └── /globals.css
├── /components
│   ├── /ui (shadcn components)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   └── ...
│   └── /common
│       ├── header.tsx
│       └── footer.tsx
├── /modules
│   ├── /claims
│   │   ├── /screens
│   │   │   └── ClaimSubmissionScreen.tsx
│   │   ├── /components
│   │   │   ├── ClaimForm.tsx
│   │   │   └── DocumentUpload.tsx
│   │   ├── /hooks
│   │   │   └── useClaimSubmission.ts
│   │   ├── /services
│   │   │   └── claims.service.ts
│   │   └── /types
│   │       └── claim.types.ts
│   └── /admin
│       ├── /screens
│       │   └── ClaimsQueueScreen.tsx
│       ├── /components
│       │   ├── ClaimsTable.tsx
│       │   ├── ClaimFilters.tsx
│       │   └── StatusBadge.tsx
│       ├── /hooks
│       │   └── useClaimsQuery.ts
│       └── /types
│           └── admin.types.ts
├── /lib
│   ├── utils.ts
│   └── api-client.ts
└── /types
    └── common.types.ts
```

## Backend Configuration
- NestJS 10.x with Fastify adapter
- TypeORM with Postgres driver
- Class-validator for DTO validation
- Class-transformer for serialization
- Custom repository pattern for data access
- Environment: PORT=3001

## Frontend Configuration
- Next.js 14 with App Router
- shadcn/ui components
- Tailwind CSS
- Axios for API calls
- React Query for server state (optional, can use fetch)
- Environment: NEXT_PUBLIC_API_URL=http://localhost:3001

## Database Connection
```
Host: localhost
Port: 5400
User: admin
Password: DB-Admin
Database: claims_db (will create if not exists)
```

## Key Architectural Decisions

### Backend Separation of Concerns
| Layer | Responsibility |
|-------|----------------|
| Controller | HTTP handling, request/response, routing |
| DTO | Request validation, data transfer shapes |
| Interface | Type definitions, contracts |
| Service | Business logic, orchestration |
| Repository | Data access, database queries |
| Entity | Database table mapping |

### Frontend Separation of Concerns
| Layer | Responsibility |
|-------|----------------|
| Screens | Page-level components, layout composition |
| Components | Reusable UI pieces, presentational logic |
| Hooks | State management, side effects |
| Services | API calls, data transformation |
| Types | TypeScript interfaces, enums |
