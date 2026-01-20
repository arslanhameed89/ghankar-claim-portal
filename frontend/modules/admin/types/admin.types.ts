import { CauseOfOccurrence, ClaimStatus } from '@/types/common.types';

export interface ClaimListItem {
  id: string;
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  status: ClaimStatus;
  createdAt: string;
}

export interface ClaimsResponse {
  data: ClaimListItem[];
  total: number;
}

export interface ClaimsQueryParams {
  status?: ClaimStatus | '';
  sortBy: 'createdAt' | 'dateOfOccurrence';
  sortOrder: 'asc' | 'desc';
}

export interface UpdateStatusRequest {
  status: ClaimStatus;
}
