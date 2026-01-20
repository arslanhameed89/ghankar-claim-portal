export enum ClaimStatus {
  SUBMITTED = 'submitted',
  IN_REVIEW = 'inReview',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum CauseOfOccurrence {
  ACCIDENT = 'accident',
  THEFT = 'theft',
  DAMAGE = 'damage',
  DELAY_INTERRUPTION = 'delayInterruption',
  OTHER = 'other',
}

export enum StorageType {
  S3 = 's3',
  LOCAL = 'local',
}

export const CAUSE_OPTIONS = [
  { value: CauseOfOccurrence.ACCIDENT, label: 'Accident' },
  { value: CauseOfOccurrence.THEFT, label: 'Theft' },
  { value: CauseOfOccurrence.DAMAGE, label: 'Damage' },
  { value: CauseOfOccurrence.DELAY_INTERRUPTION, label: 'Delay / Interruption' },
  { value: CauseOfOccurrence.OTHER, label: 'Other' },
];

export const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: ClaimStatus.SUBMITTED, label: 'Submitted' },
  { value: ClaimStatus.IN_REVIEW, label: 'In Review' },
  { value: ClaimStatus.APPROVED, label: 'Approved' },
  { value: ClaimStatus.REJECTED, label: 'Rejected' },
];

export const STATUS_COLORS: Record<ClaimStatus, string> = {
  [ClaimStatus.SUBMITTED]: 'bg-blue-100 text-blue-800',
  [ClaimStatus.IN_REVIEW]: 'bg-yellow-100 text-yellow-800',
  [ClaimStatus.APPROVED]: 'bg-green-100 text-green-800',
  [ClaimStatus.REJECTED]: 'bg-red-100 text-red-800',
};
