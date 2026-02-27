import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ChevronDown } from 'lucide-react';

export const metadata = {
    title: 'FAQs — JobFinder',
    description: 'Frequently asked questions about JobFinder — how to search jobs, apply, save listings, and more.',
};

const FAQ_SECTIONS = [
    {
        section: 'For Job Seekers',
        faqs: [
            {
                q: 'How do I search for jobs on JobFinder?',
                a: 'Use the search bar on the homepage or the /jobs page to search by job title, keywords, or skills. You can also filter by location, collar type, employment type, and experience level using the sidebar filters.'
            },
            {
                q: 'What are the different collar types?',
                a: 'JobFinder supports 10 profession categories: White-Collar (office/professional), Blue-Collar (trades/labor), Pink-Collar (service/care), Green-Collar (sustainability), Grey-Collar (hybrid tech/manual), Gold-Collar (highly skilled specialists), Black-Collar (heavy industry/mining), Red-Collar (government), Yellow-Collar (creative industries), and New-Collar (tech without degrees).'
            },
            {
                q: 'Is it free to apply for jobs?',
                a: 'Yes — applying for any job on JobFinder is completely free for candidates. There are no hidden fees or subscription requirements to browse or apply.'
            },
            {
                q: 'How do I save a job to apply later?',
                a: 'Click the bookmark icon on any job card or job detail page to save it. You can view all your saved jobs on the Saved Jobs page. Saved jobs are stored in your browser and don\'t require an account.'
            },
            {
                q: 'What information do I need to apply for a job?',
                a: 'Our 5-step application form asks for: personal info (name, email, phone, location), your resume (PDF/DOC), optional LinkedIn/portfolio links, a cover letter, and your experience level and availability. Each step is saved as you progress.'
            },
            {
                q: 'How long does it take to hear back after applying?',
                a: 'This depends entirely on the employer. Typical response times range from 3–14 business days. JobFinder doesn\'t control employer response timelines, but most listings indicate their expected hiring speed.'
            },
            {
                q: 'Can I apply for multiple jobs at once?',
                a: 'Yes! You can apply to as many jobs as you like. Each application is separate, so you can tailor your cover letter and details for each role.'
            },
        ],
    },
    {
        section: 'Account & Technical',
        faqs: [
            {
                q: 'Do I need an account to use JobFinder?',
                a: 'No account is required to browse jobs, use filters, or apply. Saved jobs are stored in your browser\'s local storage. Creating an account (coming soon) will allow you to sync saves across devices and track your applications.'
            },
            {
                q: 'Why can\'t I see my saved jobs?',
                a: 'Saved jobs are stored in your browser\'s local storage. If you cleared your browser data, switched browsers, or are using a different device, your saved jobs won\'t appear. Account-based saving is coming soon.'
            },
            {
                q: 'The page isn\'t loading correctly. What should I do?',
                a: 'Try a hard refresh (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac). If the issue persists, clear your browser cache or try a different browser. You can also contact us at support@jobfinder.example.com.'
            },
        ],
    },
    {
        section: 'Jobs & Listings',
        faqs: [
            {
                q: 'How are jobs verified on JobFinder?',
                a: 'We manually review company registrations and flag any listings that appear spam-like or misleading. However, we recommend always researching a company independently before sharing personal information beyond the application form.'
            },
            {
                q: 'What does "Remote", "Hybrid", and "On-site" mean?',
                a: '"Remote" means the role is fully work-from-home. "Hybrid" means a mix of in-office and home work (schedule varies by employer). "On-site" means physical presence is required at the employer\'s location.'
            },
            {
                q: 'How current are the job listings?',
                a: 'Job listing dates are shown on each card. We refresh our listings regularly, but we recommend applying as soon as you find a match — many roles fill quickly.'
            },
        ],
    },
];

export default function FAQsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1">
                {/* Hero */}
                <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 px-4 text-center">
                    <div className="container mx-auto max-w-2xl">
                        <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-white/80 text-sm font-medium mb-6">Help Center</span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Frequently Asked Questions</h1>
                        <p className="text-slate-300 text-base">Everything you need to know about using JobFinder. Can't find an answer? <a href="mailto:support@jobfinder.example.com" className="text-indigo-400 hover:text-indigo-300 underline">Contact us.</a></p>
                    </div>
                </section>

                {/* FAQs */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-3xl space-y-14">
                        {FAQ_SECTIONS.map((section) => (
                            <div key={section.section}>
                                <h2 className="text-xl font-bold text-indigo-600 mb-6 pb-2 border-b border-indigo-100">{section.section}</h2>
                                <div className="space-y-4">
                                    {section.faqs.map((faq, i) => (
                                        <details key={i} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden">
                                            <summary className="flex items-center justify-between cursor-pointer p-5 hover:bg-slate-50 transition-colors list-none">
                                                <span className="font-semibold text-slate-800 text-sm pr-4">{faq.q}</span>
                                                <ChevronDown className="h-4 w-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                                            </summary>
                                            <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                                                {faq.a}
                                            </div>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact CTA */}
                <section className="bg-slate-50 py-14 px-4 text-center">
                    <div className="container mx-auto max-w-xl">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Still have questions?</h2>
                        <p className="text-slate-500 mb-6">Our team is happy to help. Reach out and we'll get back to you within 1 business day.</p>
                        <a href="mailto:support@jobfinder.example.com" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors shadow-lg shadow-indigo-500/20">
                            Email Support
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
