import { UserPlus, Search, Send } from 'lucide-react';

export function HowItWorks() {
    const steps = [
        {
            icon: UserPlus,
            title: 'Create Account',
            description: 'Sign up for a free account to get started with your job search journey.',
        },
        {
            icon: Search,
            title: 'Search Jobs',
            description: 'Browse thousands of job openings from top companies and startups.',
        },
        {
            icon: Send,
            title: 'Apply Directly',
            description: 'Apply to your dream job with just a few clicks and get hired.',
        },
    ];

    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h2>
                <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
                    Finding your next job is easier than ever with our simple three-step process.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform duration-300">
                            <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                                <step.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-slate-900">{step.title}</h3>
                            <p className="text-slate-500">{step.description}</p>

                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t-2 border-slate-200 border-dashed transform -translate-y-1/2"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
