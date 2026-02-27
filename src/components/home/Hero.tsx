"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Briefcase, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const QUICK_CATEGORIES = [
    { label: '💼 White-Collar', value: 'white-collar' },
    { label: '🔧 Blue-Collar', value: 'blue-collar' },
    { label: '🌿 Green-Collar', value: 'green-collar' },
    { label: '✨ Gold-Collar', value: 'gold-collar' },
    { label: '💻 New-Collar', value: 'new-collar' },
    { label: '🎨 Yellow-Collar', value: 'yellow-collar' },
    { label: '🏛️ Red-Collar', value: 'red-collar' },
    { label: '🩺 Grey-Collar', value: 'grey-collar' },
    { label: '⛏️ Black-Collar', value: 'black-collar' },
    { label: '💗 Pink-Collar', value: 'pink-collar' },
];

export function Hero() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (location) params.set('location', location);
        router.push(`/jobs?${params.toString()}`);
    };

    const handleQuickFilter = (collarType: string) => {
        router.push(`/jobs?collarTypes=${collarType}`);
    };

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-24 px-4 md:py-36">
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 -left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20 animate-pulse" />
                <div className="absolute bottom-0 -right-1/4 w-96 h-96 bg-violet-600 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500 rounded-full blur-3xl opacity-5" />
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }} />
            </div>

            <div className="container mx-auto relative z-10 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-white/80 text-sm font-medium mb-6 backdrop-blur-sm">
                    <Zap className="h-3.5 w-3.5 text-yellow-400" />
                    <span>Over 10,000 jobs across all profession types</span>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                    Find Your Perfect{' '}
                    <span className="relative">
                        <span className="gradient-text">Career</span>
                    </span>
                    <br />In Any Field
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
                    From boardroom to workshop, classroom to cloud—discover opportunities across every profession type. Your next chapter starts here.
                </p>

                {/* Search Box */}
                <form onSubmit={handleSearch} className="max-w-4xl mx-auto glass rounded-2xl p-3 shadow-2xl flex flex-col md:flex-row gap-3">
                    <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                        <Search className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Job title, skills, or keywords..."
                            className="flex-1 bg-transparent text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                        <MapPin className="h-5 w-5 text-indigo-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="City, state, or Remote..."
                            className="flex-1 bg-transparent text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                    <Button
                        type="submit"
                        className="md:w-auto px-8 py-6 text-base font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 rounded-xl shadow-lg shadow-indigo-500/30 border-0"
                    >
                        Search Jobs
                    </Button>
                </form>

                {/* Quick Collar-Type Filters */}
                <div className="mt-8">
                    <p className="text-slate-400 text-sm mb-4 font-medium">Browse by profession type:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {QUICK_CATEGORIES.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => handleQuickFilter(cat.value)}
                                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white/80 hover:text-white text-xs font-medium transition-all duration-200 hover:scale-105 backdrop-blur-sm"
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="mt-14 flex justify-center gap-8 md:gap-16 text-white/80 text-sm font-medium">
                    {[
                        { value: '10k+', label: 'Jobs Posted' },
                        { value: '800+', label: 'Companies Hiring' },
                        { value: '10', label: 'Profession Types' },
                        { value: '1.2k+', label: 'Successful Hires' },
                    ].map((stat) => (
                        <div key={stat.label} className="flex flex-col items-center gap-1">
                            <span className="text-2xl md:text-3xl font-extrabold text-white">{stat.value}</span>
                            <span className="text-xs text-slate-400">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
