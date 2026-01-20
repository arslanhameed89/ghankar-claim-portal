import { apiClient } from '@/lib/api-client';
import { ClaimStatus } from '@/types/common.types';
import { ClaimsResponse, ClaimsQueryParams } from '../types';

export const adminService = {
  async getClaims(params: ClaimsQueryParams): Promise<ClaimsResponse> {
    const searchParams = new URLSearchParams();

    if (params.status) {
      searchParams.append('status', params.status);
    }
    searchParams.append('sortBy', params.sortBy);
    searchParams.append('sortOrder', params.sortOrder);

    const queryString = searchParams.toString();
    const url = `/claims${queryString ? `?${queryString}` : ''}`;

    return apiClient.get<ClaimsResponse>(url);
  },

  async updateClaimStatus(
    claimId: string,
    status: ClaimStatus
  ): Promise<void> {
    await apiClient.patch(`/claims/${claimId}`, { status });
  },
};
