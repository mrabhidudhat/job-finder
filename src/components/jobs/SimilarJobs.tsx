import { Job } from '@/types';
import { JobCard } from '@/components/jobs/JobCard';

interface SimilarJobsProps {
    jobs: Job[];
}

export function SimilarJobs({ jobs }: SimilarJobsProps) {
    if (jobs.length === 0) return null;

    return (
        <div className="mt-12">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Similar Jobs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>
        </div>
    );
}
