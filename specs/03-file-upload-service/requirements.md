# 03 - File Upload Service

## User Story
As a customer, I want to upload supporting documents with my claim so that the insurance company can review evidence.

## Acceptance Criteria
- [ ] Support PDF and Word documents (.pdf, .doc, .docx)
- [ ] Primary storage: AWS S3
- [ ] Fallback storage: Local filesystem
- [ ] Max file size: 10MB per file
- [ ] Multiple files can be uploaded per claim
- [ ] Files are associated with a claim via claimId
- [ ] Return file metadata after successful upload

## Out of Scope
- File preview/viewing
- File deletion endpoint
- Virus scanning
- Image optimization
