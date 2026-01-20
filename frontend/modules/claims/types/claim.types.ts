import { CauseOfOccurrence, ClaimStatus, StorageType } from '@/types/common.types';

export interface DocumentResponse {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  storageType: StorageType;
}

export interface ClaimResponse {
  id: string;
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  description: string;
  status: ClaimStatus;
  documents: DocumentResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateClaimRequest {
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence;
  description: string;
  documentIds?: string[];
}

export interface ClaimFormData {
  policyId: string;
  dateOfOccurrence: string;
  location: string;
  cause: CauseOfOccurrence | '';
  description: string;
}

export interface UploadedFileInfo {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  storageType: StorageType;
}

export interface UploadResponse {
  success: boolean;
  files: UploadedFileInfo[];
}

export type SubmissionStatus = 'idle' | 'uploading' | 'submitting' | 'success' | 'error';

export interface SubmissionState {
  status: SubmissionStatus;
  claimId?: string;
  error?: string;
}
