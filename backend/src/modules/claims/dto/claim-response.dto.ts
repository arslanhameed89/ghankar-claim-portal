import { CauseOfOccurrence, ClaimStatus, StorageType } from '../enums';

export class DocumentResponseDto {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  storageType: StorageType;
}

export class ClaimResponseDto {
  id: string;
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  description: string;
  status: ClaimStatus;
  documents: DocumentResponseDto[];
  createdAt: string;
  updatedAt: string;
}

export class ClaimListItemDto {
  id: string;
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  status: ClaimStatus;
  createdAt: string;
}

export class ClaimsListResponseDto {
  data: ClaimListItemDto[];
  total: number;
}
