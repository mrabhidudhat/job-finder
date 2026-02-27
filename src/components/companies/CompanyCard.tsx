import Link from 'next/link';
import { Company } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { MapPin, Briefcase, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompanyCardProps {
    company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
    return (
        <Card className="h-full hover:shadow-lg transition-all duration-300 group flex flex-col overflow-hidden border-slate-200">
            <div className="h-24 bg-gradient-to-r from-slate-100 to-slate-200 relative">
                <div className="absolute -bottom-6 left-6">
                    <div className="h-16 w-16 bg-white rounded-xl flex items-center justify-center p-2 border border-slate-100 shadow-sm">
                        {company.logo ? (
                            <img src={company.logo} alt={company.name} className="h-full w-full object-contain" />
                        ) : (
                            <Building2 className="h-8 w-8 text-slate-400" />
                        )}
                    </div>
                </div>
            </div>

            <div className="pt-8 px-6 pb-4 flex-grow">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {company.name}
                </h3>
                <p className="text-sm text-slate-500 mb-4">{company.industry}</p>
                <p className="text-sm text-slate-600 line-clamp-2">
                    {company.description}
                </p>
            </div>

            <CardFooter className="px-6 py-4 border-t border-slate-50 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center text-xs text-slate-500">
                    <MapPin className="h-3 w-3 mr-1" />
                    {company.headquarters.split(',')[0]}
                </div>
                <Link href={`/companies/${company.id}`}>
                    <Button variant="outline" size="sm" className="text-xs h-8">
                        {company.activeJobs} Jobs
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
