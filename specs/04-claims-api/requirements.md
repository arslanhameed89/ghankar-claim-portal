# 04 - Claims API

## User Story
As a system, I want REST API endpoints to create, list, and update claims so that the frontend can interact with claim data.

## Acceptance Criteria
- [ ] POST /claims - Create a new claim
- [ ] GET /claims - List claims with filtering and sorting
- [ ] PATCH /claims/:id - Update claim status
- [ ] Proper validation on all endpoints
- [ ] Consistent error response format
- [ ] Claims include associated documents in response

## Out of Scope
- GET /claims/:id (single claim detail) - can add if needed
- DELETE /claims/:id
- Bulk operations
- Pagination (MVP - will return all results)
