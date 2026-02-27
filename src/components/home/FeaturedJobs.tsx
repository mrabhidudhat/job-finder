import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Job } from '@/types';
import { JobCard } from '@/components/jobs/JobCard';
import { Button } from '@/components/ui/button';

interface FeaturedJobsProps {
    jobs: Job[];
}

export function FeaturedJobs({ jobs }: FeaturedJobsProps) {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">Featured Jobs</h2>
                        <p className="text-slate-500 mt-2">
                            Discover premium opportunities picked just for you.
                        </p>
                    </div>
                    <Link href="/jobs" className="hidden md:inline-block">
                        <Button variant="outline" className="gap-2">
                            View All Jobs <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.slice(0, 6).map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>

                <div className="mt-10 text-center md:hidden">
                    <Link href="/jobs">
                        <Button variant="outline" className="w-full gap-2">
                            View All Jobs <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
