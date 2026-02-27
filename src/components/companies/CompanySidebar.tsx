import Link from 'next/link';
import { Company } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Globe, MapPin, Users, Calendar } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils/helpers';

interface CompanySidebarProps {
    company: Company;
}

export function CompanySidebar({ company }: CompanySidebarProps) {
    return (
        <Card className="border-slate-200">
            <CardHeader className="text-center border-b border-slate-50 pb-6">
                <div className="mx-auto h-20 w-20 bg-slate-50 rounded-xl flex items-center justify-center mb-4 border border-slate-100 p-2">
                    {company.logo ? (
                        <img src={company.logo} alt={company.name} className="h-full w-full object-contain" />
                    ) : (
                        <Building2 className="h-10 w-10 text-slate-400" />
                    )}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{company.name}</h3>
                <Link href={`/companies/${company.id}`} className="text-sm text-blue-600 hover:underline">
                    View Profile
                </Link>
            </CardHeader>

            <CardContent className="space-y-4 pt-6">
                <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-slate-400 mt-1" />
                    <div>
                        <span className="block text-xs font-semibold text-slate-500 uppercase">Location</span>
                        <span className="text-sm text-slate-700">{company.headquarters}</span>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Users className="h-4 w-4 text-slate-400 mt-1" />
                    <div>
                        <span className="block text-xs font-semibold text-slate-500 uppercase">Size</span>
                        <span className="text-sm text-slate-700">{company.size}</span>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Calendar className="h-4 w-4 text-slate-400 mt-1" />
                    <div>
                        <span className="block text-xs font-semibold text-slate-500 uppercase">Founded</span>
                        <span className="text-sm text-slate-700">{company.foundedYear}</span>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Building2 className="h-4 w-4 text-slate-400 mt-1" />
                    <div>
                        <span className="block text-xs font-semibold text-slate-500 uppercase">Industry</span>
                        <span className="text-sm text-slate-700">{company.industry}</span>
                    </div>
                </div>

                <div className="pt-4">
                    <a href={company.website} target="_blank" rel="noopener noreferrer" className="w-full block">
                        <Button variant="outline" className="w-full gap-2 text-slate-600">
                            <Globe className="h-4 w-4" /> Website
                        </Button>
                    </a>
                </div>
            </CardContent>
        </Card>
    );
}
