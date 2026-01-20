'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ClaimForm } from '../components';
import { useClaimSubmission } from '../hooks';
import { ClaimFormData } from '../types';

export function ClaimSubmissionScreen() {
  const searchParams = useSearchParams();
  const policyId = searchParams.get('policyId') || 'POL-DEFAULT';

  const { state, submitClaim, reset } = useClaimSubmission();

  const handleSubmit = async (formData: ClaimFormData, files: File[]) => {
    await submitClaim(formData, files);
  };

  // Success State
  if (state.status === 'success') {
    return (
      <div className="container mx-auto max-w-2xl py-12 px-4">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Claim Submitted Successfully!</CardTitle>
            <CardDescription className="text-base">
              Your claim has been received and is being processed.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-muted-foreground">Claim ID</p>
              <p className="font-mono text-lg font-semibold">{state.claimId}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              We will review your claim and contact you within 2-3 business days.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button onClick={reset} variant="outline">
                Submit Another Claim
              </Button>
              <Button asChild>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error State
  if (state.status === 'error') {
    return (
      <div className="container mx-auto max-w-2xl py-12 px-4">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <XCircle className="h-10 w-10 text-red-600" />
            </div>
            <CardTitle className="text-2xl">Submission Failed</CardTitle>
            <CardDescription className="text-base">
              Something went wrong while submitting your claim.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm text-red-600">{state.error}</p>
            </div>
            <Button onClick={reset}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Form State
  return (
    <div className="container mx-auto max-w-2xl py-8 px-4">
      <Link
        href="/"
        className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Home
      </Link>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Submit Insurance Claim</CardTitle>
          <CardDescription>
            Fill out the form below to submit your insurance claim. All fields marked
            with * are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ClaimForm
            policyId={policyId}
            onSubmit={handleSubmit}
            isSubmitting={
              state.status === 'uploading' || state.status === 'submitting'
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
