"use client";

import Link from 'next/link';
import { Job, CollarType } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, DollarSign, Bookmark, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { formatCurrency, formatRelativeTime } from '@/lib/utils/helpers';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { toast } from 'react-hot-toast';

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

const COLLAR_EMOJI: Record<CollarType, string> = {
    'white-collar': '💼',
    'blue-collar': '🔧',
    'pink-collar': '💗',
    'green-collar': '🌿',
    'grey-collar': '🩺',
    'gold-collar': '✨',
    'black-collar': '⛏️',
    'red-collar': '🏛️',
    'yellow-collar': '🎨',
    'new-collar': '💻',
};

const COLLAR_LABELS: Record<CollarType, string> = {
    'white-collar': 'White-Collar',
    'blue-collar': 'Blue-Collar',
    'pink-collar': 'Pink-Collar',
    'green-collar': 'Green-Collar',
    'grey-collar': 'Grey-Collar',
    'gold-collar': 'Gold-Collar',
    'black-collar': 'Black-Collar',
    'red-collar': 'Red-Collar',
    'yellow-collar': 'Yellow-Collar',
    'new-collar': 'New-Collar',
};

interface JobCardProps {
    job: Job;
    layout?: 'grid' | 'list';
}

function CompanyLogo({ job }: { job: Job }) {
    const initials = job.company.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return (
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center border border-indigo-100 flex-shrink-0">
            <span className="text-indigo-700 font-bold text-sm">{initials}</span>
        </div>
    );
}

export function JobCard({ job, layout = 'grid' }: JobCardProps) {
    const [savedJobs, setSavedJobs] = useLocalStorage<string[]>('savedJobs', []);
    const isSaved = savedJobs.includes(job.id);

    const toggleSave = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isSaved) {
            setSavedJobs(savedJobs.filter(id => id !== job.id));
            toast.success('Job removed from saved');
        } else {
            setSavedJobs([...savedJobs, job.id]);
            toast.success('Job saved!');
        }
    };

    const collarClass = COLLAR_COLORS[job.collarType] || 'bg-slate-50 text-slate-700 border-slate-200';
    const collarEmoji = COLLAR_EMOJI[job.collarType] || '💼';
    const collarLabel = COLLAR_LABELS[job.collarType] || job.collarType;

    if (layout === 'list') {
        return (
            <Link href={`/jobs/${job.id}`} className="block group">
                <div className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-200 card-glow p-5">
                    <div className="flex flex-col md:flex-row gap-5">
                        <CompanyLogo job={job} />
                        <div className="flex-grow min-w-0">
                            <div className="flex justify-between items-start gap-3">
                                <div className="min-w-0">
                                    <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors truncate">{job.title}</h3>
                                    <div className="flex flex-wrap items-center text-slate-500 text-sm mt-1 gap-x-2 gap-y-1">
                                        <span className="font-medium text-slate-700 flex items-center gap-1">
                                            {job.company.name}
                                            <CheckCircle2 className="h-3 w-3 text-indigo-500" />
                                        </span>
                                        <span>·</span>
                                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                                        <span>·</span>
                                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatRelativeTime(job.postedDate)}</span>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className={`flex-shrink-0 ${isSaved ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-600'}`} onClick={toggleSave}>
                                    <Bookmark className={isSaved ? 'fill-current h-4 w-4' : 'h-4 w-4'} />
                                </Button>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-3">
                                <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${collarClass}`}>
                                    {collarEmoji} {collarLabel}
                                </span>
                                <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">{job.employmentType}</span>
                                <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">{job.workplaceType}</span>
                                <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">{job.experienceLevel}</span>
                                <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                                    {formatCurrency(job.salary.min)}–{formatCurrency(job.salary.max)}
                                </span>
                            </div>

                            <p className="text-slate-500 text-sm line-clamp-2 mt-3 leading-relaxed">{job.description}</p>
                        </div>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link href={`/jobs/${job.id}`} className="block group h-full">
            <div className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 card-glow h-full flex flex-col p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <CompanyLogo job={job} />
                    <Button variant="ghost" size="icon" className={`-mr-2 -mt-2 ${isSaved ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-600'}`} onClick={toggleSave}>
                        <Bookmark className={isSaved ? 'fill-current h-4 w-4' : 'h-4 w-4'} />
                    </Button>
                </div>

                {/* Collar badge */}
                <span className={`self-start inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border mb-3 ${collarClass}`}>
                    {collarEmoji} {collarLabel}
                </span>

                <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-1">{job.title}</h3>
                <p className="text-sm text-slate-500 font-medium mb-3">{job.company.name}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{job.employmentType}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{job.workplaceType}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{job.experienceLevel}</span>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-sm text-slate-500 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />{job.location}
                    </div>
                    <div className="text-sm font-bold text-emerald-700">{formatCurrency(job.salary.min)}+</div>
                </div>

                <div className="text-xs text-slate-400 flex items-center gap-1 mt-2">
                    <Clock className="h-3 w-3" />{formatRelativeTime(job.postedDate)}
                </div>
            </div>
        </Link>
    );
}
