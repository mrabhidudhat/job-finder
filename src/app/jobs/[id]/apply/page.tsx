import { notFound } from 'next/navigation';
import { fetchJob } from '@/lib/actions';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { JobApplyForm } from '@/components/jobs/JobApplyForm';
import { ArrowLeft, MapPin, Building2 } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils/helpers';

export default async function ApplyPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const job = await fetchJob(id);

    if (!job) {
        notFound();
    }

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <Header />

            <main className="flex-1">
                {/* Top banner */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-10 px-4">
                    <div className="container mx-auto">
                        <Link href={`/jobs/${job.id}`} className="inline-flex items-center text-white/70 hover:text-white text-sm mb-4 transition-colors">
                            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Job
                        </Link>
                        <h1 className="text-2xl md:text-3xl font-extrabold mb-2">Apply for {job.title}</h1>
                        <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                            <span className="flex items-center gap-1.5">
                                <Building2 className="h-4 w-4" />{job.company.name}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4" />{job.location}
                            </span>
                            <span className="font-semibold text-white bg-white/20 rounded-full px-3 py-0.5">
                                {formatCurrency(job.salary.min)} – {formatCurrency(job.salary.max)}/yr
                            </span>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-12">
                    <JobApplyForm job={job} />
                </div>
            </main>

            <Footer />
        </div>
    );
}
