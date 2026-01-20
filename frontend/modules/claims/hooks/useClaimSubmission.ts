'use client';

import { useState, useCallback } from 'react';
import { claimsService } from '../services';
import { ClaimFormData, SubmissionState, CreateClaimRequest } from '../types';
import { CauseOfOccurrence } from '@/types/common.types';

interface UseClaimSubmissionReturn {
  state: SubmissionState;
  submitClaim: (formData: ClaimFormData, files: File[]) => Promise<void>;
  reset: () => void;
}

export function useClaimSubmission(): UseClaimSubmissionReturn {
  const [state, setState] = useState<SubmissionState>({
    status: 'idle',
  });

  const submitClaim = useCallback(async (formData: ClaimFormData, files: File[]) => {
    try {
      // Validate cause is selected
      if (!formData.cause) {
        throw new Error('Please select a cause of occurrence');
      }

      let documentIds: string[] = [];

      // Step 1: Upload files if any
      if (files.length > 0) {
        setState({ status: 'uploading' });

        // Create a temporary claim ID for file upload
        // We need to create the claim first, then upload files
        // OR we upload files without claimId first and link them later
        // For MVP, we'll create claim first, then upload
      }

      // Step 2: Create claim
      setState({ status: 'submitting' });

      const createRequest: CreateClaimRequest = {
        policyId: formData.policyId,
        dateOfOccurrence: formData.dateOfOccurrence,
        location: formData.location,
        cause: formData.cause as CauseOfOccurrence,
        description: formData.description,
        documentIds,
      };

      const claim = await claimsService.createClaim(createRequest);

      // Step 3: Upload files if any (now we have claimId)
      if (files.length > 0) {
        setState({ status: 'uploading' });
        try {
          await claimsService.uploadDocuments(claim.id, files);
        } catch (uploadError) {
          // Log but don't fail the whole submission
          console.error('File upload failed:', uploadError);
        }
      }

      setState({
        status: 'success',
        claimId: claim.id,
      });
    } catch (error) {
      setState({
        status: 'error',
        error: error instanceof Error ? error.message : 'An error occurred',
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: 'idle' });
  }, []);

  return {
    state,
    submitClaim,
    reset,
  };
}
