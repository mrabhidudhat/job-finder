import useSWR from 'swr';
import { fetchJobs } from '@/lib/actions';
import { JobFilters } from '@/types';

// SWR key can be a string or array. For server actions, we might just wrap the call.
// However, SWR expects a fetcher.
// Since we are using Server Actions, we can use them directly in useEffect,
// or use SWR with a fetcher that calls the action.

const jobsFetcher = async (filters: JobFilters) => {
    return await fetchJobs(filters);
};

export function useJobs(filters: JobFilters = {}) {
    // Serialize filters to create a stable key for SWR
    const key = ['jobs', JSON.stringify(filters)];

    const { data, error, isLoading, mutate } = useSWR(key, () => jobsFetcher(filters), {
        keepPreviousData: true,
    });

    return {
        jobs: data?.jobs || [],
        total: data?.total || 0,
        totalPages: data?.totalPages || 0,
        isLoading,
        isError: error,
        mutate,
    };
}
