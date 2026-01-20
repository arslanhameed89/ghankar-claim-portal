# 07 - Admin Claims Queue - Design

## Approach
Create an admin module with a claims queue screen featuring filtering, sorting, and status management. Use React Query pattern for data fetching and optimistic updates.

## Module Structure
```
/frontend/modules/admin
├── /screens
│   └── ClaimsQueueScreen.tsx
├── /components
│   ├── ClaimsTable.tsx
│   ├── ClaimFilters.tsx
│   ├── StatusBadge.tsx
│   ├── StatusDropdown.tsx
│   └── EmptyState.tsx
├── /hooks
│   ├── useClaimsQuery.ts
│   └── useUpdateClaimStatus.ts
├── /services
│   └── admin.service.ts
└── /types
    └── admin.types.ts
```

## Page Route
```
/admin
```

## Screen Wireframe
```
┌─────────────────────────────────────────────────────────────────────────┐
│  🏢 Ghankar Insurance                              [Home] [Submit Claim]│
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Claims Management                                                      │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                         │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐         │
│  │ Status: All   ▼ │  │ Sort: Created ▼ │  │ Order: Desc   ▼ │         │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘         │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Claim ID  │ Policy ID │ Date      │ Location │ Cause   │ Status │   │
│  ├───────────┼───────────┼───────────┼──────────┼─────────┼────────┤   │
│  │ CLM-001   │ POL-123   │ Jan 15    │ Dubai    │ Accident│ 🔵 New │▼│ │
│  │ CLM-002   │ POL-456   │ Jan 14    │ Abu Dhabi│ Theft   │ 🟡 Rev │▼│ │
│  │ CLM-003   │ POL-789   │ Jan 13    │ Sharjah  │ Damage  │ 🟢 App │▼│ │
│  │ CLM-004   │ POL-012   │ Jan 12    │ Ajman    │ Other   │ 🔴 Rej │▼│ │
│  └───────────┴───────────┴───────────┴──────────┴─────────┴────────┘   │
│                                                                         │
│  Showing 4 claims                                                       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Status Badge Colors
| Status | Color | Badge Style |
|--------|-------|-------------|
| submitted | Blue | bg-blue-100 text-blue-800 |
| inReview | Yellow | bg-yellow-100 text-yellow-800 |
| approved | Green | bg-green-100 text-green-800 |
| rejected | Red | bg-red-100 text-red-800 |

## Status Dropdown (in each row)
```
┌──────────────────┐
│ ● Submitted      │
│ ○ In Review      │
│ ○ Approved       │
│ ○ Rejected       │
└──────────────────┘
```

## Empty State
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│                   📋 No Claims Yet                  │
│                                                     │
│     There are no claims matching your filters.      │
│     Claims will appear here once submitted.         │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Loading State
- Show skeleton rows (5 rows)
- Shimmer animation on cells

## Filter Options
```typescript
const STATUS_FILTER_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'inReview', label: 'In Review' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'dateOfOccurrence', label: 'Occurrence Date' },
];

const ORDER_OPTIONS = [
  { value: 'desc', label: 'Newest First' },
  { value: 'asc', label: 'Oldest First' },
];
```

## Types
```typescript
interface ClaimListItem {
  id: string;
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  status: ClaimStatus;
  createdAt: string;
}

interface ClaimsQueryParams {
  status?: ClaimStatus;
  sortBy: 'createdAt' | 'dateOfOccurrence';
  sortOrder: 'asc' | 'desc';
}

interface ClaimsResponse {
  data: ClaimListItem[];
  total: number;
}
```

## Interaction Flow
1. Page loads → fetch claims with default params
2. User changes filter → update query params → refetch
3. User clicks status dropdown → shows options
4. User selects new status → PATCH request → optimistic update → toast notification
5. On error → rollback → show error toast
