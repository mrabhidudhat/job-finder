import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchJob, fetchJobs } from '@/lib/actions';
import { CompanySidebar } from '@/components/companies/CompanySidebar';
import { SimilarJobs } from '@/components/jobs/SimilarJobs';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { MapPin, Clock, ArrowLeft, Share2, Bookmark, Building2 } from 'lucide-react';
import { formatCurrency, formatRelativeTime } from '@/lib/utils/helpers';
import { CollarType } from '@/types';

const COLLAR_EMOJI: Record<CollarType, string> = {
    'white-collar': '💼', 'blue-collar': '🔧', 'pink-collar': '💗',
    'green-collar': '🌿', 'grey-collar': '🩺', 'gold-collar': '✨',
    'black-collar': '⛏️', 'red-collar': '🏛️', 'yellow-collar': '🎨', 'new-collar': '💻',
};
const COLLAR_COLORS: Record<CollarType, string> = {
    'white-collar': 'bg-blue-50 text-blue-700 border-blue-200',
    'blue-collar': 'bg-sky-50 text-sky-700 border-sky-200',
    'pink-collar': 'bg-pink-50 text-pink-700 border-pink-200',
    'green-collar': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'grey-collar': 'bg-slate-100 text-slate-700 border-slate-300',
    'gold-collar': 'bg-amber-50 text-amber-700 border-amber-200',
    'black-collar': 'bg-zinc-100 text-zinc-700 border-zinc-300',
    'red-collar': 'bg-red-50 text-red-700 border-red-200',
    'yellow-collar': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'new-collar': 'bg-violet-50 text-violet-700 border-violet-200',
};

export default async function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const job = await fetchJob(id);

    if (!job) {
        notFound();
    }

    // Fetch similar jobs (same category, excluding current job)
    const { jobs: similarJobs } = await fetchJobs({ categories: [job!.category], limit: 4 });
    const filteredSimilarJobs = similarJobs.filter(j => j.id !== job!.id).slice(0, 3);


    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1 bg-slate-50/50">
                {/* Breadcrumb / Back */}
                <div className="container mx-auto px-4 py-6">
                    <Link href="/jobs" className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 font-medium">
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Jobs
                    </Link>
                </div>

                <div className="container mx-auto px-4 pb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Header Card */}
                            <Card className="p-8 border-slate-200 shadow-sm relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-1">
                                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
                                        <div className="flex flex-wrap items-center gap-3 text-slate-500 text-sm">
                                            <span className="font-semibold text-slate-700 flex items-center">
                                                <Building2 className="h-4 w-4 mr-1" /> {job.company.name}
                                            </span>
                                            <span className="flex items-center">
                                                <MapPin className="h-4 w-4 mr-1" /> {job.location}
                                            </span>
                                            <span className="flex items-center">
                                                <Clock className="h-4 w-4 mr-1" /> {formatRelativeTime(job.postedDate)}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {job.collarType && (
                                                <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full border ${COLLAR_COLORS[job.collarType] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                                                    {COLLAR_EMOJI[job.collarType]} {job.collarType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                </span>
                                            )}
                                            <Badge>{job.employmentType}</Badge>
                                            <Badge variant="outline">{job.workplaceType}</Badge>
                                            <Badge variant="outline">{job.experienceLevel}</Badge>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-3 min-w-[180px]">
                                        <Link href={`/jobs/${job.id}/apply`}>
                                            <Button size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-500/20">
                                                Apply Now
                                            </Button>
                                        </Link>
                                        <div className="flex gap-2">
                                            <Button variant="outline" className="flex-1">
                                                <Bookmark className="h-4 w-4 mr-2" /> Save
                                            </Button>
                                            <Button variant="outline" size="icon">
                                                <Share2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Job Description */}
                            <Card className="p-8 border-slate-200 shadow-sm">
                                <h2 className="text-xl font-bold text-slate-900 mb-4">Job Description</h2>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p className="whitespace-pre-line">{job.description}</p>
                                </div>

                                {job.responsibilities && job.responsibilities.length > 0 && (
                                    <>
                                        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Key Responsibilities</h2>
                                        <ul className="list-disc pl-5 space-y-2 text-slate-600">
                                            {job.responsibilities.map((req, index) => (
                                                <li key={index}>{req}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}

                                {job.requirements && job.requirements.length > 0 && (
                                    <>
                                        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Requirements</h2>
                                        <ul className="list-disc pl-5 space-y-2 text-slate-600">
                                            {job.requirements.map((req, index) => (
                                                <li key={index}>{req}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}

                                {job.benefits && job.benefits.length > 0 && (
                                    <>
                                        <h2 className="text-xl font-bold text-slate-900 mt-8 mb-4">Benefits</h2>
                                        <ul className="list-disc pl-5 space-y-2 text-slate-600">
                                            {job.benefits.map((req, index) => (
                                                <li key={index}>{req}</li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                            </Card>

                            <SimilarJobs jobs={filteredSimilarJobs} />

                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-6">
                            <CompanySidebar company={job.company} />

                            {/* Job Fast Facts / Summary */}
                            <Card className="border-slate-200">
                                <div className="px-6 py-4 border-b border-slate-50">
                                    <h3 className="text-lg font-bold text-slate-900">Job Overview</h3>
                                </div>
                                <div className="p-6 space-y-4 text-sm">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <span className="block text-xs font-medium text-slate-500 uppercase mb-1">Posted</span>
                                            <span className="font-semibold text-slate-700">{new Date(job.postedDate).toLocaleDateString()}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs font-medium text-slate-500 uppercase mb-1">Salary</span>
                                            <span className="font-semibold text-slate-700">{formatCurrency(job.salary.min)} - {formatCurrency(job.salary.max)}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs font-medium text-slate-500 uppercase mb-1">Views</span>
                                            <span className="font-semibold text-slate-700">{job.views}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs font-medium text-slate-500 uppercase mb-1">Applications</span>
                                            <span className="font-semibold text-slate-700">{job.applicationsCount}</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </aside>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
