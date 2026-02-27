import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Users, Target, Globe, Award, Heart, Zap } from 'lucide-react';

export const metadata = {
    title: 'About Us — JobFinder',
    description: 'Learn about JobFinder — our mission, story, and the team behind the platform.',
};

const STATS = [
    { value: '10,000+', label: 'Jobs Listed' },
    { value: '800+', label: 'Companies' },
    { value: '10', label: 'Collar Categories' },
    { value: '1.2k+', label: 'Successful Hires' },
];

const VALUES = [
    { icon: Target, title: 'Clarity', desc: 'We cut through the noise. Every job listing is clear, honest, and detailed so candidates know exactly what they\'re applying for.' },
    { icon: Heart, title: 'Inclusivity', desc: 'From boardroom to construction site, we believe every profession deserves equal visibility and respect.' },
    { icon: Zap, title: 'Speed', desc: 'We make the job search fast. Find, filter, and apply in minutes — no unnecessary steps or gatekeeping.' },
    { icon: Globe, title: 'Accessibility', desc: 'Built for everyone — whether you\'re a fresh graduate, a seasoned professional, or a skilled tradesperson.' },
    { icon: Award, title: 'Quality', desc: 'We work only with legitimate employers and verify companies so candidates can apply with confidence.' },
    { icon: Users, title: 'Community', desc: 'We\'re building more than a job board — a network where professions of all kinds are celebrated.' },
];

const TEAM = [
    { name: 'Priya Mehta', role: 'CEO & Co-founder', initials: 'PM', gradient: 'from-indigo-500 to-violet-600' },
    { name: 'Rahul Sharma', role: 'CTO & Co-founder', initials: 'RS', gradient: 'from-sky-500 to-indigo-600' },
    { name: 'Aisha Nair', role: 'Head of Product', initials: 'AN', gradient: 'from-pink-500 to-rose-600' },
    { name: 'Dev Patel', role: 'Head of Operations', initials: 'DP', gradient: 'from-emerald-500 to-teal-600' },
];

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />

            <main className="flex-1">
                {/* Hero */}
                <section className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-24 px-4 text-center overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-15" />
                        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600 rounded-full blur-3xl opacity-15" />
                    </div>
                    <div className="container mx-auto relative z-10 max-w-3xl">
                        <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-white/80 text-sm font-medium mb-6">
                            Our Story
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Jobs for <span className="gradient-text">Every Collar</span>
                        </h1>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            JobFinder was built with a simple belief: every profession matters. Whether you wear a white collar, a hard hat, or scrubs — you deserve a platform that sees you.
                        </p>
                    </div>
                </section>

                {/* Stats */}
                <section className="bg-indigo-600 py-14 px-4">
                    <div className="container mx-auto max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                        {STATS.map((s) => (
                            <div key={s.label}>
                                <div className="text-3xl md:text-4xl font-extrabold mb-1">{s.value}</div>
                                <div className="text-indigo-200 text-sm font-medium">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Mission */}
                <section className="py-20 px-4">
                    <div className="container mx-auto max-w-3xl text-center">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Our Mission</h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            JobFinder is India's most inclusive job discovery platform. We cover <strong>all 10 professional collar categories</strong> — from white-collar executive roles and gold-collar specialists to blue-collar trades, green-collar sustainability jobs, and new-collar tech careers.
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            We started in 2024 after noticing that most job platforms catered almost exclusively to desk workers. Millions of skilled professionals — electricians, solar installers, nurses, government workers, creative directors — were underserved. We set out to fix that.
                        </p>
                    </div>
                </section>

                {/* Values */}
                <section className="bg-slate-50 py-20 px-4">
                    <div className="container mx-auto max-w-5xl">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-4">What We Stand For</h2>
                        <p className="text-slate-500 text-center mb-14 max-w-xl mx-auto">Our core values shape everything we build and every decision we make.</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {VALUES.map(({ icon: Icon, title, desc }) => (
                                <div key={title} className="bg-white rounded-2xl border border-slate-200 p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                                    <div className="h-12 w-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-5">
                                        <Icon className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 mb-2 text-lg">{title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team */}
                <section className="py-20 px-4">
                    <div className="container mx-auto max-w-4xl">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-4">Meet the Team</h2>
                        <p className="text-slate-500 text-center mb-14">The people working every day to connect talent with opportunity.</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {TEAM.map((member) => (
                                <div key={member.name} className="text-center">
                                    <div className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                                        <span className="text-white font-extrabold text-xl">{member.initials}</span>
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-sm">{member.name}</h3>
                                    <p className="text-slate-500 text-xs mt-0.5">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="bg-gradient-to-r from-indigo-600 to-violet-600 py-16 px-4 text-center">
                    <div className="container mx-auto max-w-2xl">
                        <h2 className="text-3xl font-extrabold text-white mb-4">Ready to find your next role?</h2>
                        <p className="text-indigo-200 mb-8">Browse thousands of jobs across every profession type — all in one place.</p>
                        <a href="/jobs" className="inline-block bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
                            Browse Jobs
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
