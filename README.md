# Ghankar Claims Portal

A full-stack insurance claims management system built with NestJS and Next.js.

## Features

### Customer Portal
- Submit insurance claims with policy ID, date, location, cause, and description
- Upload supporting documents (PDF, Word - max 5 files, 10MB each)
- Track claim status

### Admin Portal
- View all submitted claims in a table
- Filter claims by status (Submitted, In Review, Approved, Rejected)
- Sort by date of occurrence or creation date
- Update claim status with one click

## Tech Stack

### Backend
- **Framework**: NestJS with Fastify
- **Database**: PostgreSQL with TypeORM
- **File Storage**: Local filesystem (development) / AWS S3 (production)
- **Validation**: class-validator, class-transformer

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: React hooks

## Project Structure

```
ghankar-claim-portal/
├── backend/
│   └── src/
│       ├── config/           # App and database configuration
│       ├── modules/
│       │   ├── claims/       # Claims module
│       │   │   ├── controllers/
│       │   │   ├── services/
│       │   │   ├── repositories/
│       │   │   ├── entities/
│       │   │   ├── dto/
│       │   │   └── enums/
│       │   └── upload/       # File upload module
│       │       ├── controllers/
│       │       ├── services/
│       │       └── dto/
│       └── main.ts
├── frontend/
│   ├── app/                  # Next.js app router pages
│   ├── components/           # Shared UI components
│   ├── lib/                  # Utilities and API client
│   ├── modules/
│   │   ├── claims/           # Customer claims module
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   └── types/
│   │   └── admin/            # Admin module
│   │       ├── screens/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── services/
│   │       └── types/
│   └── types/                # Shared types
└── specs/                    # Feature specifications
```

## Prerequisites

- Node.js 18+
- Yarn package manager
- PostgreSQL 14+ (or Docker)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd ghankar-claim-portal
```

### 2. Set up the database

Using Docker:
```bash
docker run -d \
  --name claims-postgres \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=claims_db \
  -p 5400:5432 \
  postgres:14
```

### 3. Configure environment variables

**Backend:**
```bash
cd backend
cp .env.example .env
# Edit .env with your database credentials
```

**Frontend:**
```bash
cd frontend
cp .env.local.example .env.local
# Edit if backend is not on localhost:3001
```

### 4. Install dependencies

```bash
# Backend
cd backend
yarn install

# Frontend
cd ../frontend
yarn install
```

### 5. Start the development servers

**Backend** (runs on http://localhost:3001):
```bash
cd backend
yarn start:dev
```

**Frontend** (runs on http://localhost:3000):
```bash
cd frontend
yarn dev
```

## API Endpoints

### Claims

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/claims` | Create a new claim |
| GET | `/claims` | List all claims (with filters) |
| PATCH | `/claims/:id` | Update claim status |

### Upload

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload/documents` | Upload documents for a claim |

### Query Parameters (GET /claims)

| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | Filter by status: submitted, inReview, approved, rejected |
| sortBy | string | Sort field: createdAt, dateOfOccurrence |
| sortOrder | string | Sort direction: ASC, DESC |

## Usage

### Submit a Claim (Customer)

1. Navigate to `http://localhost:3000/claims/submit?policyId=YOUR_POLICY_ID`
2. Fill in the claim details
3. Upload supporting documents (optional)
4. Submit the claim

### Manage Claims (Admin)

1. Navigate to `http://localhost:3000/admin`
2. View all claims in the table
3. Use filters to find specific claims
4. Click the status dropdown to update claim status

## Claim Statuses

| Status | Description |
|--------|-------------|
| Submitted | Initial state when claim is created |
| In Review | Claim is being reviewed by an admin |
| Approved | Claim has been approved |
| Rejected | Claim has been rejected |

## Cause of Occurrence Options

- Accident
- Theft
- Damage
- Delay / Interruption
- Other

## File Upload

- **Supported formats**: PDF, DOC, DOCX
- **Max file size**: 10MB per file
- **Max files**: 5 per upload
- **Storage**: Local filesystem (dev) or S3 (production)

## Development

### Running Tests

```bash
# Backend
cd backend
yarn test

# Frontend
cd frontend
yarn test
```

### Building for Production

```bash
# Backend
cd backend
yarn build

# Frontend
cd frontend
yarn build
```

## Environment Variables

### Backend (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3001 |
| NODE_ENV | Environment | development |
| CORS_ORIGIN | Allowed CORS origin | http://localhost:3000 |
| DB_HOST | PostgreSQL host | localhost |
| DB_PORT | PostgreSQL port | 5400 |
| DB_USERNAME | Database username | - |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | claims_db |
| STORAGE_PROVIDER | Storage type (local/s3) | local |
| UPLOAD_DIR | Local upload directory | ./uploads |
| AWS_REGION | AWS region (for S3) | - |
| AWS_ACCESS_KEY_ID | AWS access key | - |
| AWS_SECRET_ACCESS_KEY | AWS secret key | - |
| AWS_S3_BUCKET | S3 bucket name | - |

### Frontend (.env.local)

| Variable | Description | Default |
|----------|-------------|---------|
| NEXT_PUBLIC_API_URL | Backend API URL | http://localhost:3001 |

## License

Private - All rights reserved.
