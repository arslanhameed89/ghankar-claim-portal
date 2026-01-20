'use client';

import { ClaimStatus } from '@/types/common.types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClaimFilters, ClaimsTable } from '../components';
import { useClaimsQuery, useUpdateClaimStatus } from '../hooks';

export function ClaimsQueueScreen() {
  const { claims, total, isLoading, error, params, setParams, refetch } =
    useClaimsQuery();

  const { updateStatus, isUpdating, updatingClaimId } = useUpdateClaimStatus(refetch);

  const handleStatusChange = async (claimId: string, status: ClaimStatus) => {
    await updateStatus(claimId, status);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-2xl">Claims Management</CardTitle>
            <ClaimFilters params={params} onParamsChange={setParams} />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-12 animate-pulse rounded-md bg-gray-100"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-lg bg-red-50 p-4 text-center text-red-600">
              {error}
            </div>
          ) : (
            <>
              <ClaimsTable
                claims={claims}
                onStatusChange={handleStatusChange}
                isUpdating={isUpdating}
                updatingClaimId={updatingClaimId}
              />
              <p className="mt-4 text-sm text-muted-foreground">
                Showing {claims.length} of {total} claims
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
