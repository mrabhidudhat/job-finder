import { fetchJobs, fetchCompanies } from '@/lib/actions';
import { Hero } from '@/components/home/Hero';
import { FeaturedJobs } from '@/components/home/FeaturedJobs';
import { Categories } from '@/components/home/Categories';
import { HowItWorks } from '@/components/home/HowItWorks';
import { CompaniesHiring } from '@/components/home/CompaniesHiring';
import { CTA } from '@/components/home/CTA';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default async function Home() {
  // Fetch data on the server
  const { jobs } = await fetchJobs({ limit: 6, sort: 'newest' });
  const companies = await fetchCompanies();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <FeaturedJobs jobs={jobs} />
        <HowItWorks />
        <CompaniesHiring companies={companies} />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
