import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Shield } from 'lucide-react';

export const metadata = {
    title: 'Privacy Policy — JobFinder',
    description: 'Learn how JobFinder collects, uses, and protects your personal information.',
};

const SECTIONS = [
    {
        title: '1. Information We Collect',
        content: [
            'When you apply for a job through JobFinder, we collect the information you voluntarily provide in your application form. This includes your name, email address, phone number, current location, resume/CV file, LinkedIn profile URL, portfolio URL, cover letter text, years of experience, current role, notice period, and salary expectations.',
            'When you browse job listings, we may collect technical data such as your browser type, IP address, device type, and page interaction data (anonymized) for analytics and performance improvements. We do not attach this technical data to your personal identity.',
            'If you use the "Save Job" feature, this data is stored exclusively in your own browser\'s local storage and is never transmitted to our servers.',
        ],
    },
    {
        title: '2. How We Use Your Information',
        content: [
            'Application Data: When you submit a job application, your information is shared with the relevant employer for candidate review purposes only.',
            'Analytics: Anonymized usage data helps us improve the platform — for example, understanding which job categories are searched most often.',
            'Communications: If you contact us via email, we use your email address to respond. We do not add you to marketing lists without your explicit consent.',
            'We do not sell, rent, or share your personal data with third parties for marketing purposes.',
        ],
    },
    {
        title: '3. Cookies & Local Storage',
        content: [
            'JobFinder uses browser local storage (not cookies) to persist your saved jobs and view preferences (e.g., grid vs. list layout). This data never leaves your device.',
            'We may use cookies for essential site functionality and anonymized analytics (e.g., Google Analytics without personally identifiable identifiers). You can disable cookies in your browser settings, though this may affect some functionality.',
        ],
    },
    {
        title: '4. Data Retention',
        content: [
            'Application submissions: Your application data is retained as long as the job listing is active. Employers are required to delete candidate data within 90 days of closing a position, in accordance with applicable data protection laws.',
            'Analytics data: Anonymized analytics data is retained for up to 24 months.',
            'Local storage data: Only you control and can delete your local storage data through your browser settings.',
        ],
    },
    {
        title: '5. Data Security',
        content: [
            'We use industry-standard encryption (TLS/HTTPS) for all data transmitted between your browser and our servers. Application data is stored in access-controlled environments and never stored in plain text.',
            'Despite these measures, no system is 100% secure. We encourage you not to share sensitive financial or identity document data (e.g., Aadhaar, passport numbers) in cover letters or application fields — employers should not be requesting this at the application stage.',
        ],
    },
    {
        title: '6. Your Rights',
        content: [
            'You have the right to: (a) request access to the personal data we hold about you; (b) request correction of inaccurate data; (c) request deletion of your personal data; (d) object to processing of your data.',
            'To exercise any of these rights, contact us at privacy@jobfinder.example.com. We will respond within 30 days.',
        ],
    },
    {
        title: '7. Third-Party Links',
        content: [
            'Job listings may contain links to employer websites, portfolios, or other external sites. JobFinder is not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policy of any website you visit.',
        ],
    },
    {
        title: '8. Children\'s Privacy',
        content: [
            'JobFinder is intended for individuals who are 16 years of age or older. We do not knowingly collect personal data from children under 16. If you believe we have inadvertently collected such data, please contact us immediately.',
        ],
    },
    {
        title: '9. Changes to This Policy',
        content: [
            'We may update this Privacy Policy periodically. We will notify users of significant changes by posting a notice on our homepage. Continued use of JobFinder after changes constitutes acceptance of the revised policy.',
            'Last updated: February 27, 2026.',
        ],
    },
    {
        title: '10. Contact Us',
        content: [
            'For any privacy-related questions or requests, please contact: privacy@jobfinder.example.com',
        ],
    },
];

export default function PrivacyPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1">
                {/* Hero */}
                <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 px-4 text-center">
                    <div className="container mx-auto max-w-2xl">
                        <div className="h-14 w-14 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Shield className="h-7 w-7 text-indigo-400" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Privacy Policy</h1>
                        <p className="text-slate-300">Effective date: February 27, 2026</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-3xl">
                        <p className="text-slate-600 leading-relaxed mb-10 text-base">
                            At JobFinder, we take your privacy seriously. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use our platform. Please read this policy carefully.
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
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
