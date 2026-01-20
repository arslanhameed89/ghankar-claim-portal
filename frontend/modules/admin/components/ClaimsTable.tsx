'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CAUSE_OPTIONS, ClaimStatus } from '@/types/common.types';
import { ClaimListItem } from '../types';
import { StatusDropdown } from './StatusDropdown';

interface ClaimsTableProps {
  claims: ClaimListItem[];
  onStatusChange: (claimId: string, status: ClaimStatus) => void;
  isUpdating: boolean;
  updatingClaimId: string | null;
}

function formatDate(dateString: string): string {
  // Handle dd/mm/yyyy format from backend
  const parts = dateString.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return new Date(`${year}-${month}-${day}`).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  // Fallback for ISO format
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getCauseLabel(cause: string): string {
  const option = CAUSE_OPTIONS.find((o) => o.value === cause);
  return option?.label || cause;
}

export function ClaimsTable({
  claims,
  onStatusChange,
  isUpdating,
  updatingClaimId,
}: ClaimsTableProps) {
  if (claims.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12">
        <p className="text-lg font-medium text-muted-foreground">No Claims Yet</p>
        <p className="text-sm text-muted-foreground">
          Claims will appear here once submitted.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Claim ID</TableHead>
            <TableHead>Policy ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Cause</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {claims.map((claim) => (
            <TableRow key={claim.id}>
              <TableCell className="font-mono text-xs">
                {claim.id.slice(0, 8)}...
              </TableCell>
              <TableCell className="font-medium">{claim.policyId}</TableCell>
              <TableCell>{formatDate(claim.dateOfOccurrence)}</TableCell>
              <TableCell className="max-w-[150px] truncate">
                {claim.location}
              </TableCell>
              <TableCell>{getCauseLabel(claim.cause)}</TableCell>
              <TableCell>
                <StatusDropdown
                  currentStatus={claim.status}
                  onStatusChange={(status) => onStatusChange(claim.id, status)}
                  disabled={isUpdating && updatingClaimId === claim.id}
                />
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatDate(claim.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
