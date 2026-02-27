"use client";

import { useState } from 'react';
import { Job } from '@/types';
import { JobCard } from '@/components/jobs/JobCard';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { LayoutGrid, List as ListIcon, SlidersHorizontal } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { JobFilters } from './JobFilters';
import { Modal } from '@/components/ui/modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface JobListingLayoutProps {
    jobs: Job[];
    total: number;
    totalPages: number;
    currentPage: number;
}

export function JobListingLayout({ jobs, total, totalPages, currentPage }: JobListingLayoutProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [viewMode, setViewMode] = useLocalStorage<'grid' | 'list'>('jobViewMode', 'list');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('sort', e.target.value);
        router.push(`?${params.toString()}`);
    };

    const handlePageChange = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString());
        router.push(`?${params.toString()}`);
    };

    return (
        <div>
            {/* Mobile Filters Toggle */}
            <div className="md:hidden mb-4">
                <Button variant="outline" className="w-full gap-2" onClick={() => setIsMobileFiltersOpen(true)}>
                    <SlidersHorizontal className="h-4 w-4" /> Filters
                </Button>
            </div>

            <Modal
                isOpen={isMobileFiltersOpen}
                onClose={() => setIsMobileFiltersOpen(false)}
                title="Filter Jobs"
            >
                <div className="max-h-[70vh] overflow-y-auto pr-2">
                    <JobFilters />
                </div>
                <div className="mt-4 pt-4 border-t sticky bottom-0 bg-white">
                    <Button onClick={() => setIsMobileFiltersOpen(false)} className="w-full">
                        Show Results
                    </Button>
                </div>
            </Modal>

            {/* Header / Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <h2 className="text-xl font-semibold text-slate-900">
                    Showing {total} Jobs
                </h2>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Select
                        className="w-full sm:w-[180px]"
                        value={searchParams.get('sort') || 'newest'}
                        onChange={handleSortChange}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="salary-high">Salary: High to Low</option>
                        <option value="salary-low">Salary: Low to High</option>
                    </Select>

                    <div className="bg-slate-100 p-1 rounded-md hidden sm:flex">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-sm transition-all ${viewMode === 'grid' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <LayoutGrid className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-sm transition-all ${viewMode === 'list' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <ListIcon className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Job Grid/List */}
            {jobs.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                    <h3 className="text-lg font-medium text-slate-900">No jobs found</h3>
                    <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
                    <Button variant="outline" className="mt-4" onClick={() => router.push('/jobs')}>
                        Clear Filters
                    </Button>
                </div>
            ) : (
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4' : 'flex flex-col gap-4'}>
                    {jobs.map((job) => (
                        <JobCard key={job.id} job={job} layout={viewMode} />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-10">
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={currentPage <= 1}
                        onClick={() => handlePageChange(currentPage - 1)}
                    >
                        Previous
                    </Button>

                    <span className="text-sm font-medium text-slate-700">
                        Page {currentPage} of {totalPages}
                    </span>

                    <Button
                        variant="outline"
                        size="sm"
                        disabled={currentPage >= totalPages}
                        onClick={() => handlePageChange(currentPage + 1)}
                    >
                        Next
                    </Button>
                </div>
            )}
        </div>
    );
}
