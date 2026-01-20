'use client';

import { useState, useEffect, useCallback } from 'react';
import { adminService } from '../services';
import { ClaimListItem, ClaimsQueryParams } from '../types';

interface UseClaimsQueryReturn {
  claims: ClaimListItem[];
  total: number;
  isLoading: boolean;
  error: string | null;
  params: ClaimsQueryParams;
  setParams: (params: Partial<ClaimsQueryParams>) => void;
  refetch: () => void;
}

const DEFAULT_PARAMS: ClaimsQueryParams = {
  status: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export function useClaimsQuery(): UseClaimsQueryReturn {
  const [claims, setClaims] = useState<ClaimListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [params, setParamsState] = useState<ClaimsQueryParams>(DEFAULT_PARAMS);

  const fetchClaims = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await adminService.getClaims(params);
      setClaims(response.data);
      setTotal(response.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch claims');
    } finally {
      setIsLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchClaims();
  }, [fetchClaims]);

  const setParams = useCallback((newParams: Partial<ClaimsQueryParams>) => {
    setParamsState((prev) => ({ ...prev, ...newParams }));
  }, []);

  return {
    claims,
    total,
    isLoading,
    error,
    params,
    setParams,
    refetch: fetchClaims,
  };
}
