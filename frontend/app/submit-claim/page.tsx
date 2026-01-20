import { Suspense } from 'react';
import { ClaimSubmissionScreen } from '@/modules/claims/screens/ClaimSubmissionScreen';

export default function SubmitClaimPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20">Loading...</div>}>
      <ClaimSubmissionScreen />
    </Suspense>
  );
}
