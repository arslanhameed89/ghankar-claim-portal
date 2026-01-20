'use client';

import { Badge } from '@/components/ui/badge';
import { ClaimStatus, STATUS_COLORS } from '@/types/common.types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: ClaimStatus;
}

const STATUS_LABELS: Record<ClaimStatus, string> = {
  [ClaimStatus.SUBMITTED]: 'Submitted',
  [ClaimStatus.IN_REVIEW]: 'In Review',
  [ClaimStatus.APPROVED]: 'Approved',
  [ClaimStatus.REJECTED]: 'Rejected',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge variant="secondary" className={cn(STATUS_COLORS[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  );
}
