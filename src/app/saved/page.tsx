"use client";

import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { JobCard } from '@/components/jobs/JobCard';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { fetchJob } from '@/lib/actions'; // We need this to fetch validation or full details if local storage only stores IDs.
import { Job } from '@/types';
import { Button } from '@/components/ui/button';
import { Bookmark, Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import useSWR from 'swr';

// Helper component to resolve job IDs to Job objects
// In a real app, we might store minimal job info in localStorage or specific saved jobs API.
// Here we have IDs in localStorage and need to fetch the job data.
// We can use SWR with a multi-fetcher or just Promise.all in useEffect.
// Since `fetchJob` is a server action, we can call it.

export default function SavedJobsPage() {
    const [savedJobIds, setSavedJobIds] = useLocalStorage<string[]>('savedJobs', []);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadSavedJobs = async () => {
            if (savedJobIds.length === 0) {
                setJobs([]);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            try {
                // Fetch in parallel
                const jobPromises = savedJobIds.map(id => fetchJob(id));
                const results = await Promise.all(jobPromises);
                setJobs(results.filter((j): j is Job => !!j));
            } catch (error) {
                console.error("Failed to load saved jobs", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadSavedJobs();
    }, [savedJobIds]);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1 bg-slate-50/50 py-12">
                <div className="container mx-auto px-4">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-slate-900">Saved Jobs</h1>
                        <p className="text-slate-500 mt-2">
                            {savedJobIds.length} jobs saved
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center py-20">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                        </div>
                    ) : jobs.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {jobs.map(job => (
                                <JobCard key={job.id} job={job} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-lg border border-dashed border-slate-300">
                            <div className="mx-auto h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                                <Bookmark className="h-8 w-8 text-slate-300" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 mb-2">No saved jobs yet</h2>
                            <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                                Jobs you save will appear here so you can apply to them later.
                            </p>
                            <Link href="/jobs">
                                <Button className="gap-2">
                                    Browse Jobs <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
