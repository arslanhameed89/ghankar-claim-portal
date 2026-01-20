import { apiClient } from '@/lib/api-client';
import {
  ClaimResponse,
  CreateClaimRequest,
  UploadResponse,
} from '../types';

export const claimsService = {
  async createClaim(data: CreateClaimRequest): Promise<ClaimResponse> {
    return apiClient.post<ClaimResponse>('/claims', data);
  },

  async uploadDocuments(
    claimId: string,
    files: File[]
  ): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('claimId', claimId);
    files.forEach((file) => {
      formData.append('files', file);
    });

    const response = await apiClient.uploadFiles('/upload/documents', formData);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(
        Array.isArray(error.message) ? error.message.join(', ') : error.message
      );
    }

    return response.json();
  },
};
