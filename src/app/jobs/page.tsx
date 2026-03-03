import { Suspense } from 'react';
import { fetchJobs } from '@/lib/actions';
import { JobFilters } from '@/components/jobs/JobFilters';
import { JobListingLayout } from '@/components/jobs/JobListingLayout';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { JobFilters as FilterType } from '@/types';

export const dynamic = 'force-dynamic';

async function JobsContent({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    const params = await searchParams;

    const filters: FilterType = {
        search: params.search as string,
        categories: typeof params.categories === 'string' ? [params.categories] : params.categories as string[],
        collarTypes: typeof params.collarTypes === 'string' ? [params.collarTypes as any] : params.collarTypes as any[],
        employmentTypes: typeof params.employmentTypes === 'string' ? [params.employmentTypes] : params.employmentTypes as any[],
        workplaceTypes: typeof params.workplaceTypes === 'string' ? [params.workplaceTypes] : params.workplaceTypes as any[],
        experienceLevels: typeof params.experienceLevels === 'string' ? [params.experienceLevels] : params.experienceLevels as any[],
        datePosted: params.datePosted as any,
        sort: params.sort as any,
        page: params.page ? parseInt(params.page as string) : 1,
        limit: 10,
    };

    const { jobs, total, totalPages } = await fetchJobs(filters);

    return (
        <JobListingLayout
            jobs={jobs}
            total={total}
            totalPages={totalPages}
            currentPage={filters.page || 1}
        />
    );
}

export default async function JobsPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />
            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar — Suspense here is in a static server component, satisfying Next.js requirement */}
                    <aside className="hidden md:block w-64 flex-shrink-0">
                        <div className="sticky top-20">
                            <Suspense fallback={
                                <div className="animate-pulse space-y-3">
                                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                                    <div className="h-4 bg-slate-200 rounded w-1/2" />
                                    <div className="h-4 bg-slate-200 rounded w-2/3" />
                                </div>
                            }>
                                <JobFilters />
                            </Suspense>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        <Suspense fallback={
                            <div className="animate-pulse space-y-4">
                                <div className="h-8 bg-slate-200 rounded w-1/3 mb-6" />
                                {[...Array(5)].map((_, i) => <div key={i} className="h-28 bg-slate-200 rounded-2xl" />)}
                            </div>
                        }>
                            <JobsContent searchParams={searchParams} />
                        </Suspense>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
