# 07 - Admin Claims Queue

## User Story
As an admin, I want to view and manage insurance claims so that I can process them efficiently.

## Acceptance Criteria
- [ ] Table view showing all claims
- [ ] Columns: Claim ID, Policy ID, Date of Occurrence, Location, Cause, Status, Created At
- [ ] Filter claims by status (All, Submitted, In Review, Approved, Rejected)
- [ ] Sort by createdAt or dateOfOccurrence (ascending/descending)
- [ ] Status badges with appropriate colors
- [ ] Ability to update claim status via dropdown
- [ ] Loading state while fetching data
- [ ] Empty state when no claims exist
- [ ] Auto-refresh after status update

## Out of Scope
- Claim detail modal/page
- Bulk status updates
- Search by claim ID or policy ID
- Pagination (MVP - all results shown)
- Export functionality
