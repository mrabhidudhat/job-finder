import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchCompany, fetchJobs } from '@/lib/actions';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { JobCard } from '@/components/jobs/JobCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Globe, MapPin, Users, Calendar, ArrowLeft, Building2, Twitter, Linkedin, Facebook } from 'lucide-react';

export default async function CompanyProfilePage({ params }: { params: { id: string } }) {
    const company = await fetchCompany(params.id);

    if (!company) {
        notFound();
    }

    // Fetch active jobs for this company
    // fetchJobs filter by company name is not directly supported by our strict filter logic in storage.ts
    // which filters by exact category/type etc.
    // But our boolean search logic checks company name in keyword search.
    // However, `getFilteredJobs` doesn't strictly filter by companyId.
    // I should probably add `companyId` to `JobFilters` or just filter manually here for now since it's "mock" small data.
    // Or update storage.ts. For now, I'll fetch all and filter client-side (or here in server component).
    const { jobs: allJobs } = await fetchJobs({ limit: 100 });
    const companyJobs = allJobs.filter(job => job.companyId === company.id);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1 bg-slate-50/50">
                {/* Cover Image */}
                <div className="h-64 bg-slate-900 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 opacity-90"></div>
                    <div className="container mx-auto px-4 h-full relative z-10 flex flex-col justify-end pb-8">
                        <Link href="/companies" className="text-white/80 hover:text-white inline-flex items-center text-sm font-medium mb-auto pt-8">
                            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Companies
                        </Link>
                    </div>
                </div>

                <div className="container mx-auto px-4 pb-20 -mt-16 relative z-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Sidebar / Info */}
                        <aside className="space-y-6">
                            <Card className="p-6 border-slate-200">
                                <div className="h-24 w-24 bg-white rounded-xl shadow-md flex items-center justify-center p-2 mb-4 -mt-16">
                                    {company.logo ? (
                                        <img src={company.logo} alt={company.name} className="h-full w-full object-contain" />
                                    ) : (
                                        <Building2 className="h-10 w-10 text-slate-400" />
                                    )}
                                </div>

                                <h1 className="text-2xl font-bold text-slate-900 mb-1">{company.name}</h1>
                                <p className="text-slate-500 mb-6">{company.industry}</p>

                                <div className="space-y-4 text-sm">
                                    {company.website && (
                                        <a href={company.website} target="_blank" rel="noopener noreferrer" className="block">
                                            <Button variant="outline" className="w-full gap-2 text-slate-700">
                                                <Globe className="h-4 w-4" /> Visit Website
                                            </Button>
                                        </a>
                                    )}

                                    <div className="flex items-center gap-3 text-slate-600">
                                        <MapPin className="h-4 w-4 text-slate-400" />
                                        {company.headquarters}
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Users className="h-4 w-4 text-slate-400" />
                                        {company.size}
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-600">
                                        <Calendar className="h-4 w-4 text-slate-400" />
                                        Founded {company.foundedYear}
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-slate-100 flex gap-4">
                                    {company.socialLinks?.twitter && (
                                        <a href={company.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400">
                                            <Twitter className="h-5 w-5" />
                                        </a>
                                    )}
                                    {company.socialLinks?.linkedin && (
                                        <a href={company.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-700">
                                            <Linkedin className="h-5 w-5" />
                                        </a>
                                    )}
                                    {company.socialLinks?.facebook && (
                                        <a href={company.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600">
                                            <Facebook className="h-5 w-5" />
                                        </a>
                                    )}
                                </div>
                            </Card>
                        </aside>

                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8 mt-6 lg:mt-0">
                            <Card className="p-8 border-slate-200">
                                <h2 className="text-xl font-bold text-slate-900 mb-4">About {company.name}</h2>
                                <p className="text-slate-600 whitespace-pre-line leading-relaxed">
                                    {company.description}
                                </p>
                            </Card>

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-6">Open Positions ({companyJobs.length})</h2>
                                {companyJobs.length > 0 ? (
                                    <div className="space-y-4">
                                        {companyJobs.map(job => (
                                            <JobCard key={job.id} job={job} layout="list" />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center bg-white rounded-lg border border-slate-200 text-slate-500">
                                        No open positions at the moment.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
