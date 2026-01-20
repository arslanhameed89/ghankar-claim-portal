# 02 - Database Schema

## User Story
As a system, I want a properly designed database schema so that claims data can be stored and retrieved efficiently.

## Acceptance Criteria
- [ ] Claims table created with all required fields
- [ ] Documents table created for file metadata (linked to claims)
- [ ] Status enum properly defined
- [ ] Cause enum properly defined
- [ ] Timestamps (createdAt, updatedAt) on all tables
- [ ] Proper indexes for filtering and sorting
- [ ] TypeORM migrations set up

## Out of Scope
- Policy table (policyId stored as string for MVP, extensible later)
- User/Authentication tables
- Audit logging tables
