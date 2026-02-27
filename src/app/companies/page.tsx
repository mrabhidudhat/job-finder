import { fetchCompanies } from '@/lib/actions';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CompanyCard } from '@/components/companies/CompanyCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default async function CompaniesPage() {
    const companies = await fetchCompanies();
    // Filter logic could be added here or via server params similar to jobs

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1 bg-slate-50/50 py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl font-bold text-slate-900 mb-4">Top Companies Hiring</h1>
                        <p className="text-slate-500 max-w-2xl mx-auto mb-8">
                            Discover companies that share your values and offer great career opportunities.
                        </p>

                        <div className="max-w-md mx-auto relative">
                            <Input
                                placeholder="Search companies..."
                                icon={<Search className="h-4 w-4" />}
                                className="h-12 border-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {companies.map((company) => (
                            <div key={company.id}>
                                <CompanyCard company={company} />
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
