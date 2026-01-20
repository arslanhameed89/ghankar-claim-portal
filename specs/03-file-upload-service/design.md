# 03 - File Upload Service - Design

## Approach
Create a dedicated upload module with a storage service that supports S3 with local fallback. Use strategy pattern to switch between storage providers.

## Module Structure
```
/backend/src/modules/upload
├── upload.module.ts
├── /controllers
│   └── upload.controller.ts
├── /services
│   ├── upload.service.ts
│   ├── storage.service.ts
│   ├── s3-storage.service.ts
│   └── local-storage.service.ts
├── /interfaces
│   ├── storage-provider.interface.ts
│   └── upload-result.interface.ts
└── /dto
    └── upload-response.dto.ts
```

## API Contract

### POST /upload/documents
Upload documents for a claim.

**Request:**
- Content-Type: multipart/form-data
- Body:
  - `files`: File[] (multiple files)
  - `claimId`: string (UUID)

**Response (201):**
```json
{
  "success": true,
  "files": [
    {
      "id": "uuid",
      "fileName": "stored-name.pdf",
      "originalName": "my-document.pdf",
      "mimeType": "application/pdf",
      "size": 102400,
      "storageType": "s3"
    }
  ]
}
```

**Errors:**
- 400: Invalid file type
- 400: File too large
- 413: Payload too large
- 500: Storage error

## Storage Strategy
```typescript
interface StorageProvider {
  upload(file: Express.Multer.File): Promise<StorageResult>;
  getUrl(storagePath: string): string;
}
```

### S3 Configuration
```
Bucket: ghankar-claims-documents
Region: from env
Access: Private (signed URLs for access)
Path: claims/{claimId}/{uuid}-{originalName}
```

### Local Fallback
```
Directory: ./uploads/claims/{claimId}/
Naming: {uuid}-{originalName}
```

## Validation
- Allowed MIME types:
  - `application/pdf`
  - `application/msword`
  - `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- Max size: 10MB (10 * 1024 * 1024 bytes)
- Max files per request: 5

## Environment Variables
```
# S3 Configuration
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET=ghankar-claims-documents

# Local fallback
UPLOAD_DIR=./uploads
STORAGE_PROVIDER=s3  # or 'local'
```
