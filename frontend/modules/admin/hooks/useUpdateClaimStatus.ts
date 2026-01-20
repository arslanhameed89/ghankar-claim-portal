'use client';

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { adminService } from '../services';
import { ClaimStatus } from '@/types/common.types';

interface UseUpdateClaimStatusReturn {
  updateStatus: (claimId: string, status: ClaimStatus) => Promise<boolean>;
  isUpdating: boolean;
  updatingClaimId: string | null;
}

export function useUpdateClaimStatus(
  onSuccess?: () => void
): UseUpdateClaimStatusReturn {
  const [isUpdating, setIsUpdating] = useState(false);
  const [updatingClaimId, setUpdatingClaimId] = useState<string | null>(null);

  const updateStatus = useCallback(
    async (claimId: string, status: ClaimStatus): Promise<boolean> => {
      try {
        setIsUpdating(true);
        setUpdatingClaimId(claimId);
        await adminService.updateClaimStatus(claimId, status);
        toast.success('Status updated successfully');
        onSuccess?.();
        return true;
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : 'Failed to update status'
        );
        return false;
      } finally {
        setIsUpdating(false);
        setUpdatingClaimId(null);
      }
    },
    [onSuccess]
  );

  return {
    updateStatus,
    isUpdating,
    updatingClaimId,
  };
}
