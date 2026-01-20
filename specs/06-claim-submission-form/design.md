# 06 - Claim Submission Form - Design

## Approach
Create a modular claim submission screen with form validation, file upload handling, and clear state management for loading/success/error states.

## Module Structure
```
/frontend/modules/claims
├── /screens
│   └── ClaimSubmissionScreen.tsx
├── /components
│   ├── ClaimForm.tsx
│   ├── DocumentUpload.tsx
│   ├── SuccessMessage.tsx
│   └── CauseSelect.tsx
├── /hooks
│   ├── useClaimSubmission.ts
│   └── useFileUpload.ts
├── /services
│   └── claims.service.ts
└── /types
    └── claim.types.ts
```

## Page Route
```
/submit-claim?policyId=POL-12345
```

## Screen Wireframe
```
┌─────────────────────────────────────────────────────────┐
│  🏢 Ghankar Insurance                    [Home] [Admin] │
├─────────────────────────────────────────────────────────┤
│  ← Back to Home                                         │
│                                                         │
│   ┌─────────────────────────────────────────────────┐   │
│   │              Submit Insurance Claim              │   │
│   │  ─────────────────────────────────────────────  │   │
│   │                                                 │   │
│   │  Policy ID                                      │   │
│   │  ┌────────────────────────────────────────┐    │   │
│   │  │ POL-12345 (readonly)                   │    │   │
│   │  └────────────────────────────────────────┘    │   │
│   │                                                 │   │
│   │  Date of Occurrence *                           │   │
│   │  ┌────────────────────────────────────────┐    │   │
│   │  │ 📅 Select date                         │    │   │
│   │  └────────────────────────────────────────┘    │   │
│   │                                                 │   │
│   │  Location *                                     │   │
│   │  ┌────────────────────────────────────────┐    │   │
│   │  │ Enter incident location                │    │   │
│   │  └────────────────────────────────────────┘    │   │
│   │                                                 │   │
│   │  Cause of Occurrence *                          │   │
│   │  ┌────────────────────────────────────────┐    │   │
│   │  │ Select cause                         ▼ │    │   │
│   │  └────────────────────────────────────────┘    │   │
│   │                                                 │   │
│   │  Description *                                  │   │
│   │  ┌────────────────────────────────────────┐    │   │
│   │  │ Describe the incident in detail...     │    │   │
│   │  │                                        │    │   │
│   │  │                                        │    │   │
│   │  └────────────────────────────────────────┘    │   │
│   │                                                 │   │
│   │  Supporting Documents                           │   │
│   │  ┌────────────────────────────────────────┐    │   │
│   │  │  📎 Drop files here or click to upload │    │   │
│   │  │     PDF, DOC, DOCX (max 10MB each)     │    │   │
│   │  └────────────────────────────────────────┘    │   │
│   │  📄 document1.pdf  ✕                           │   │
│   │  📄 document2.docx ✕                           │   │
│   │                                                 │   │
│   │              [Submit Claim]                     │   │
│   │                                                 │   │
│   └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Success State
```
┌─────────────────────────────────────────────────────┐
│                    ✅ Success!                      │
│                                                     │
│        Your claim has been submitted successfully   │
│                                                     │
│        Claim ID: CLM-2024-00123                     │
│                                                     │
│        We will review your claim and contact you    │
│        within 2-3 business days.                    │
│                                                     │
│              [Submit Another Claim]                 │
│              [Back to Home]                         │
└─────────────────────────────────────────────────────┘
```

## Error State
```
┌─────────────────────────────────────────────────────┐
│                    ❌ Error                         │
│                                                     │
│        Something went wrong while submitting        │
│        your claim. Please try again.                │
│                                                     │
│        Error: Network connection failed             │
│                                                     │
│              [Try Again]                            │
└─────────────────────────────────────────────────────┘
```

## Form Validation
| Field | Rules | Error Message |
|-------|-------|---------------|
| policyId | Required | Policy ID is required |
| dateOfOccurrence | Required, not future | Date cannot be in the future |
| location | Required, min 3 chars | Location must be at least 3 characters |
| cause | Required | Please select a cause |
| description | Required, min 10 chars | Description must be at least 10 characters |
| documents | Optional, valid types | Only PDF and Word documents allowed |

## Cause Options
```typescript
const CAUSE_OPTIONS = [
  { value: 'accident', label: 'Accident' },
  { value: 'theft', label: 'Theft' },
  { value: 'damage', label: 'Damage' },
  { value: 'delayInterruption', label: 'Delay / Interruption' },
  { value: 'other', label: 'Other' },
];
```

## Submission Flow
1. User fills form
2. User uploads documents (optional)
3. Files uploaded to `/upload/documents` first (get documentIds)
4. Claim created with `/claims` endpoint (with documentIds)
5. Show success or error state

## Types
```typescript
interface ClaimFormData {
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  description: string;
  documents: File[];
}

interface SubmissionState {
  status: 'idle' | 'uploading' | 'submitting' | 'success' | 'error';
  claimId?: string;
  error?: string;
}
```
