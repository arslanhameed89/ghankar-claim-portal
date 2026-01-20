# 04 - Claims API - Design

## Approach
Create a claims module following NestJS modular architecture. Use DTOs for validation, repository pattern for data access, and services for business logic.

## Module Structure
```
/backend/src/modules/claims
├── claims.module.ts
├── /controllers
│   └── claims.controller.ts
├── /services
│   └── claims.service.ts
├── /repositories
│   └── claims.repository.ts
├── /entities
│   ├── claim.entity.ts
│   └── document.entity.ts
├── /dto
│   ├── create-claim.dto.ts
│   ├── update-claim-status.dto.ts
│   ├── claim-query.dto.ts
│   └── claim-response.dto.ts
├── /interfaces
│   └── claim.interface.ts
└── /enums
    ├── claim-status.enum.ts
    └── cause-of-occurrence.enum.ts
```

## API Contract

### POST /claims
Create a new claim.

**Request:**
```json
{
  "policyId": "POL-12345",
  "dateOfOccurrence": "2024-01-15",
  "location": "Dubai Marina",
  "cause": "accident",
  "description": "Vehicle collision at intersection...",
  "documentIds": ["uuid-1", "uuid-2"]
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "policyId": "POL-12345",
  "dateOfOccurrence": "2024-01-15",
  "location": "Dubai Marina",
  "cause": "accident",
  "description": "Vehicle collision at intersection...",
  "status": "submitted",
  "documents": [
    {
      "id": "uuid-1",
      "originalName": "police-report.pdf",
      "mimeType": "application/pdf"
    }
  ],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### GET /claims
List claims with optional filtering and sorting.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| status | string | Filter by status (submitted, inReview, approved, rejected) |
| sortBy | string | Sort field (createdAt, dateOfOccurrence) - default: createdAt |
| sortOrder | string | Sort direction (asc, desc) - default: desc |

**Response (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "policyId": "POL-12345",
      "dateOfOccurrence": "2024-01-15",
      "location": "Dubai Marina",
      "cause": "accident",
      "status": "submitted",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 25
}
```

### PATCH /claims/:id
Update claim status.

**Request:**
```json
{
  "status": "inReview"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "policyId": "POL-12345",
  "dateOfOccurrence": "2024-01-15",
  "location": "Dubai Marina",
  "cause": "accident",
  "description": "Vehicle collision at intersection...",
  "status": "inReview",
  "documents": [...],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T11:00:00Z"
}
```

## Error Response Format
```json
{
  "statusCode": 400,
  "message": ["policyId must be a string"],
  "error": "Bad Request"
}
```

## Validation Rules

### Create Claim DTO
| Field | Rules |
|-------|-------|
| policyId | Required, string, max 100 chars |
| dateOfOccurrence | Required, valid date, not in future |
| location | Required, string, max 255 chars |
| cause | Required, valid enum value |
| description | Required, string, min 10 chars |
| documentIds | Optional, array of UUIDs |

### Update Status DTO
| Field | Rules |
|-------|-------|
| status | Required, valid enum value |

### Query DTO
| Field | Rules |
|-------|-------|
| status | Optional, valid enum value |
| sortBy | Optional, one of: createdAt, dateOfOccurrence |
| sortOrder | Optional, one of: asc, desc |
