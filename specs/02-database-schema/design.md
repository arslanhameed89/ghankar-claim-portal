# 02 - Database Schema - Design

## Approach
Create TypeORM entities with proper relationships. Use enums for status and cause fields. Design for extensibility (e.g., policyId as string now, can link to Policy entity later).

## Entity Relationship Diagram
```
┌─────────────────────────────────────────────────┐
│                    claims                        │
├─────────────────────────────────────────────────┤
│ id              UUID (PK)                       │
│ policyId        VARCHAR(100) - indexed          │
│ dateOfOccurrence DATE                           │
│ location        VARCHAR(255)                    │
│ cause           ENUM                            │
│ description     TEXT                            │
│ status          ENUM (default: submitted)       │
│ createdAt       TIMESTAMP (indexed)             │
│ updatedAt       TIMESTAMP                       │
└──────────────────────┬──────────────────────────┘
                       │ 1:N
                       ▼
┌─────────────────────────────────────────────────┐
│                  documents                       │
├─────────────────────────────────────────────────┤
│ id              UUID (PK)                       │
│ claimId         UUID (FK → claims.id)           │
│ fileName        VARCHAR(255)                    │
│ originalName    VARCHAR(255)                    │
│ mimeType        VARCHAR(100)                    │
│ size            INTEGER                         │
│ storageType     ENUM (s3, local)               │
│ storagePath     VARCHAR(500)                    │
│ createdAt       TIMESTAMP                       │
└─────────────────────────────────────────────────┘
```

## Enums

### ClaimStatus
```typescript
enum ClaimStatus {
  SUBMITTED = 'submitted',
  IN_REVIEW = 'inReview',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}
```

### CauseOfOccurrence
```typescript
enum CauseOfOccurrence {
  ACCIDENT = 'accident',
  THEFT = 'theft',
  DAMAGE = 'damage',
  DELAY_INTERRUPTION = 'delayInterruption',
  OTHER = 'other'
}
```

### StorageType
```typescript
enum StorageType {
  S3 = 's3',
  LOCAL = 'local'
}
```

## Indexes
- `claims.policyId` - for filtering by policy
- `claims.status` - for filtering by status
- `claims.createdAt` - for sorting
- `claims.dateOfOccurrence` - for sorting
- `documents.claimId` - for joining

## Migration Strategy
- Use TypeORM migrations for schema changes
- Initial migration creates both tables with enums
- Synchronize disabled in production
