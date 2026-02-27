import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { FileText } from 'lucide-react';

export const metadata = {
    title: 'Terms of Service — JobFinder',
    description: 'Read the Terms of Service for JobFinder — the rules and guidelines for using our platform.',
};

const SECTIONS = [
    {
        title: '1. Acceptance of Terms',
        content: [
            'By accessing or using JobFinder ("the Platform"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Platform.',
            'These Terms apply to all visitors, registered users, and employers who access or use the Platform. JobFinder reserves the right to update these Terms at any time. Continued use of the Platform following notification of changes constitutes your acceptance of the updated Terms.',
        ],
    },
    {
        title: '2. Eligibility',
        content: [
            'You must be at least 16 years of age to use JobFinder. By using the Platform, you represent and warrant that you meet this minimum age requirement.',
            'If you are using the Platform on behalf of a company or organization, you represent that you have the authority to bind that entity to these Terms.',
        ],
    },
    {
        title: '3. Use of the Platform',
        content: [
            'JobFinder grants you a limited, non-exclusive, non-transferable, revocable license to use the Platform for the purpose of searching for employment opportunities and submitting job applications.',
            'You agree not to: (a) use the Platform for any unlawful purpose; (b) post false, inaccurate, or misleading information in job applications; (c) attempt to gain unauthorized access to any part of the Platform; (d) scrape, crawl, or extract data from the Platform without written permission; (e) submit spam or automated applications; (f) impersonate any person or entity.',
        ],
    },
    {
        title: '4. Job Listings',
        content: [
            'JobFinder acts as an intermediary between job seekers and employers. We do not guarantee the accuracy, completeness, or timeliness of any job listing.',
            'We are not a party to any employment agreement between a candidate and an employer. JobFinder is not responsible for: (a) employer decisions regarding hiring; (b) the accuracy of job descriptions; (c) workplace conditions; (d) salary information provided by employers.',
            'We make reasonable efforts to verify employers before listing their jobs, but we encourage all candidates to independently research any employer before applying or attending an interview.',
        ],
    },
    {
        title: '5. Applications & Personal Data',
        content: [
            'When you submit a job application through JobFinder, your application data (including your resume, cover letter, and contact details) is transmitted to the relevant employer. You consent to this transmission by submitting an application.',
            'JobFinder is not responsible for how employers handle your personal data after receiving your application. We recommend reviewing the employer\'s own privacy policy before applying.',
            'You are responsible for the accuracy and truthfulness of all information you provide in applications. Submitting false information may result in your applications being rejected and your access to the Platform being suspended.',
        ],
    },
    {
        title: '6. Intellectual Property',
        content: [
            'All content on the Platform, including the JobFinder logo, user interface design, text, graphics, and software, is owned by or licensed to JobFinder and protected by applicable intellectual property laws.',
            'Job listings remain the property of the respective employers who post them. Candidates may not reproduce, distribute, or use job listing content outside of the Platform without employer permission.',
        ],
    },
    {
        title: '7. Disclaimers & Limitation of Liability',
        content: [
            'THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. JOBFINDER DOES NOT WARRANT THAT THE PLATFORM WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.',
            'TO THE MAXIMUM EXTENT PERMITTED BY LAW, JOBFINDER SHALL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF OR INABILITY TO USE THE PLATFORM, INCLUDING BUT NOT LIMITED TO LOSS OF DATA, EMPLOYMENT OPPORTUNITIES, OR REVENUE.',
        ],
    },
    {
        title: '8. Indemnification',
        content: [
            'You agree to indemnify, defend, and hold harmless JobFinder and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses arising from your use of the Platform, your violation of these Terms, or your violation of any rights of another party.',
        ],
    },
    {
        title: '9. Termination',
        content: [
            'JobFinder reserves the right to suspend or terminate your access to the Platform at any time, without notice, for conduct that we believe violates these Terms or is harmful to other users, employers, or the Platform.',
        ],
    },
    {
        title: '10. Governing Law',
        content: [
            'These Terms are governed by and construed in accordance with the laws of India. Any disputes arising from these Terms or your use of the Platform shall be subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.',
        ],
    },
    {
        title: '11. Contact',
        content: [
            'If you have any questions about these Terms, please contact us at: legal@jobfinder.example.com',
            'Last updated: February 27, 2026.',
        ],
    },
];

export default function TermsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1">
                {/* Hero */}
                <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 px-4 text-center">
                    <div className="container mx-auto max-w-2xl">
                        <div className="h-14 w-14 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <FileText className="h-7 w-7 text-indigo-400" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Terms of Service</h1>
                        <p className="text-slate-300">Effective date: February 27, 2026</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-3xl">
                        <p className="text-slate-600 leading-relaxed mb-10 text-base">
                            Please read these Terms of Service carefully before using JobFinder. These terms govern your access to and use of the JobFinder platform, including all related services and features.
                        </p>

                        <div className="space-y-10">
                            {SECTIONS.map((section) => (
                                <div key={section.title}>
                                    <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">{section.title}</h2>
                                    <div className="space-y-3">
                                        {section.content.map((para, i) => (
                                            <p key={i} className="text-slate-600 text-sm leading-relaxed">{para}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Quick links */}
                        <div className="mt-14 p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
                            <p className="font-semibold text-indigo-900 mb-3">Related Documents</p>
                            <div className="flex flex-wrap gap-3">
                                <a href="/privacy" className="text-sm text-indigo-600 hover:text-indigo-800 underline">Privacy Policy</a>
                                <span className="text-slate-300">·</span>
                                <a href="/faqs" className="text-sm text-indigo-600 hover:text-indigo-800 underline">FAQs</a>
                                <span className="text-slate-300">·</span>
                                <a href="/about" className="text-sm text-indigo-600 hover:text-indigo-800 underline">About Us</a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
