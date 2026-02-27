import { fetchJobs } from '@/lib/actions';
import { JobFilters } from '@/components/jobs/JobFilters';
import { JobListingLayout } from '@/components/jobs/JobListingLayout';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { JobFilters as FilterType } from '@/types';

export default async function JobsPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    // Parse search params into FilterType
    const filters: FilterType = {
        search: searchParams.search as string,
        categories: typeof searchParams.categories === 'string' ? [searchParams.categories] : searchParams.categories as string[],
        collarTypes: typeof searchParams.collarTypes === 'string' ? [searchParams.collarTypes as any] : searchParams.collarTypes as any[],
        employmentTypes: typeof searchParams.employmentTypes === 'string' ? [searchParams.employmentTypes] : searchParams.employmentTypes as any[],
        workplaceTypes: typeof searchParams.workplaceTypes === 'string' ? [searchParams.workplaceTypes] : searchParams.workplaceTypes as any[],
        experienceLevels: typeof searchParams.experienceLevels === 'string' ? [searchParams.experienceLevels] : searchParams.experienceLevels as any[],
        datePosted: searchParams.datePosted as any,
        sort: searchParams.sort as any,
        page: searchParams.page ? parseInt(searchParams.page as string) : 1,
        limit: 10,
    };

    const { jobs, total, totalPages } = await fetchJobs(filters);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="hidden md:block w-64 flex-shrink-0">
                        <div className="sticky top-20">
                            <JobFilters />
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        <JobListingLayout
                            jobs={jobs}
                            total={total}
                            totalPages={totalPages}
                            currentPage={filters.page || 1}
                        />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
