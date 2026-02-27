import Link from 'next/link';
import { Company } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Building2 } from 'lucide-react';

interface CompaniesHiringProps {
    companies: Company[];
}

export function CompaniesHiring({ companies }: CompaniesHiringProps) {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">Top Companies Hiring</h2>
                        <p className="text-slate-500 mt-2">
                            Work for the best companies in the world.
                        </p>
                    </div>
                    <Link href="/companies" className="hidden md:inline-block">
                        <Button variant="outline" className="gap-2">
                            View All Companies <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {companies.slice(0, 4).map((company) => (
                        <Link key={company.id} href={`/companies/${company.id}`} className="group block">
                            <Card className="h-full hover:shadow-lg transition-shadow duration-200 border-slate-100 p-6 flex flex-col items-center text-center">
                                <div className="h-20 w-20 rounded-xl bg-slate-50 flex items-center justify-center mb-4 p-2 border border-slate-100 group-hover:scale-105 transition-transform">
                                    {company.logo ? (
                                        <img src={company.logo} alt={company.name} className="h-full w-full object-contain" />
                                    ) : (
                                        <Building2 className="h-10 w-10 text-slate-400" />
                                    )}
                                </div>
                                <h3 className="font-semibold text-lg text-slate-900 group-hover:text-blue-600">
                                    {company.name}
                                </h3>
                                <p className="text-sm text-slate-500 mt-1">{company.industry}</p>
                                <div className="mt-4 inline-flex items-center text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full group-hover:bg-blue-100 transition-colors">
                                    {company.activeJobs} Open Jobs
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
                <div className="mt-10 text-center md:hidden">
                    <Link href="/companies">
                        <Button variant="outline" className="w-full gap-2">
                            View All Companies <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
