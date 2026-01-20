'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ClaimStatus, STATUS_OPTIONS } from '@/types/common.types';
import { ClaimsQueryParams } from '../types';

interface ClaimFiltersProps {
  params: ClaimsQueryParams;
  onParamsChange: (params: Partial<ClaimsQueryParams>) => void;
}

const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Created Date' },
  { value: 'dateOfOccurrence', label: 'Occurrence Date' },
];

const ORDER_OPTIONS = [
  { value: 'desc', label: 'Newest First' },
  { value: 'asc', label: 'Oldest First' },
];

export function ClaimFilters({ params, onParamsChange }: ClaimFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <div className="w-[180px]">
        <Select
          value={params.status || 'all'}
          onValueChange={(value) =>
            onParamsChange({
              status: value === 'all' ? '' : (value as ClaimStatus),
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUS_OPTIONS.filter((o) => o.value).map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="w-[180px]">
        <Select
          value={params.sortBy}
          onValueChange={(value) =>
            onParamsChange({
              sortBy: value as 'createdAt' | 'dateOfOccurrence',
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="w-[180px]">
        <Select
          value={params.sortOrder}
          onValueChange={(value) =>
            onParamsChange({ sortOrder: value as 'asc' | 'desc' })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Order" />
          </SelectTrigger>
          <SelectContent>
            {ORDER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
