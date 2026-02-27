"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { Accordion, AccordionItem } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';

const COLLAR_TYPES = [
    { value: 'white-collar', label: '💼 White-Collar', desc: 'Office & Admin' },
    { value: 'blue-collar', label: '🔧 Blue-Collar', desc: 'Trades & Labor' },
    { value: 'pink-collar', label: '💗 Pink-Collar', desc: 'Service & Care' },
    { value: 'green-collar', label: '🌿 Green-Collar', desc: 'Sustainability' },
    { value: 'grey-collar', label: '🩺 Grey-Collar', desc: 'Hybrid Roles' },
    { value: 'gold-collar', label: '✨ Gold-Collar', desc: 'Highly Skilled' },
    { value: 'black-collar', label: '⛏️ Black-Collar', desc: 'Heavy Industry' },
    { value: 'red-collar', label: '🏛️ Red-Collar', desc: 'Government' },
    { value: 'yellow-collar', label: '🎨 Yellow-Collar', desc: 'Creative' },
    { value: 'new-collar', label: '💻 New-Collar', desc: 'Tech & Skills' },
];

const CATEGORIES = ['Development', 'Design', 'Marketing', 'Sales', 'Customer Support', 'Data Science', 'HR', 'Finance', 'Legal', 'Operations', 'Healthcare', 'Education', 'Engineering', 'Construction', 'Renewable Energy', 'Government', 'Creative', 'DevOps', 'Cloud', 'Cybersecurity', 'Trades', 'Mining', 'Environmental', 'IT Support', 'Social Services', 'Law Enforcement', 'Leadership'];
const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const WORKPLACE_TYPES = ['Remote', 'Hybrid', 'On-site'];
const EXPERIENCE_LEVELS = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];
const DATE_POSTED_OPTIONS = [
    { label: 'Last 24 hours', value: '24h' },
    { label: 'Last 7 days', value: '7d' },
    { label: 'Last 30 days', value: '30d' },
    { label: 'Anytime', value: 'all' },
];

export function JobFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (['categories', 'employmentTypes', 'workplaceTypes', 'experienceLevels', 'collarTypes'].includes(name)) {
                const current = params.getAll(name);
                if (current.includes(value)) {
                    const newValues = current.filter(v => v !== value);
                    params.delete(name);
                    newValues.forEach(v => params.append(name, v));
                } else {
                    params.append(name, value);
                }
            } else {
                if (value === '') { params.delete(name); } else { params.set(name, value); }
            }
            params.set('page', '1');
            return params.toString();
        },
        [searchParams]
    );

    const handleSearch = (term: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (term) { params.set('search', term); } else { params.delete('search'); }
        params.set('page', '1');
        router.push(`?${params.toString()}`);
    };

    const navigate = (name: string, value: string) => {
        router.push(`?${createQueryString(name, value)}`);
    };

    const isChecked = (name: string, value: string) => {
        return searchParams.getAll(name).includes(value);
    };

    const clearAll = () => { router.push('/jobs'); };

    // Count active filters
    const activeCount = ['categories', 'collarTypes', 'employmentTypes', 'workplaceTypes', 'experienceLevels', 'datePosted', 'search']
        .reduce((acc, key) => acc + searchParams.getAll(key).length, 0);

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    Filters
                    {activeCount > 0 && (
                        <span className="bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                            {activeCount}
                        </span>
                    )}
                </h3>
                {activeCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearAll} className="text-red-500 hover:text-red-600 hover:bg-red-50 text-xs h-7 gap-1">
                        <X className="h-3 w-3" /> Clear All
                    </Button>
                )}
            </div>

            <div className="relative">
                <Input
                    placeholder="Search keywords..."
                    icon={<Search className="h-4 w-4" />}
                    defaultValue={searchParams.get('search')?.toString()}
                    onChange={(e) => {
                        const value = e.target.value;
                        const timeoutId = setTimeout(() => handleSearch(value), 500);
                        return () => clearTimeout(timeoutId);
                    }}
                />
            </div>

            <Accordion>
                {/* Collar Type Filter — Primary */}
                <AccordionItem title="Profession Type" defaultOpen={true}>
                    <div className="space-y-1.5">
                        {COLLAR_TYPES.map((collar) => (
                            <label key={collar.value} className="flex items-center gap-2 cursor-pointer group rounded-lg px-2 py-1.5 hover:bg-indigo-50 transition-colors">
                                <input
                                    type="checkbox"
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={isChecked('collarTypes', collar.value)}
                                    onChange={() => navigate('collarTypes', collar.value)}
                                />
                                <span className="text-slate-700 group-hover:text-indigo-700 text-sm transition-colors flex-1">{collar.label}</span>
                                <span className="text-xs text-slate-400">{collar.desc}</span>
                            </label>
                        ))}
                    </div>
                </AccordionItem>

                <AccordionItem title="Category" defaultOpen={false}>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {CATEGORIES.map((cat) => (
                            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={isChecked('categories', cat)}
                                    onChange={() => navigate('categories', cat)}
                                />
                                <span className="text-slate-600 group-hover:text-indigo-600 text-sm transition-colors">{cat}</span>
                            </label>
                        ))}
                    </div>
                </AccordionItem>

                <AccordionItem title="Employment Type" defaultOpen={true}>
                    <div className="space-y-1.5">
                        {EMPLOYMENT_TYPES.map((type) => (
                            <label key={type} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={isChecked('employmentTypes', type)}
                                    onChange={() => navigate('employmentTypes', type)}
                                />
                                <span className="text-slate-600 group-hover:text-indigo-600 text-sm transition-colors">{type}</span>
                            </label>
                        ))}
                    </div>
                </AccordionItem>

                <AccordionItem title="Workplace Type" defaultOpen={true}>
                    <div className="space-y-1.5">
                        {WORKPLACE_TYPES.map((type) => (
                            <label key={type} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={isChecked('workplaceTypes', type)}
                                    onChange={() => navigate('workplaceTypes', type)}
                                />
                                <span className="text-slate-600 group-hover:text-indigo-600 text-sm transition-colors">{type}</span>
                            </label>
                        ))}
                    </div>
                </AccordionItem>

                <AccordionItem title="Experience Level">
                    <div className="space-y-1.5">
                        {EXPERIENCE_LEVELS.map((level) => (
                            <label key={level} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={isChecked('experienceLevels', level)}
                                    onChange={() => navigate('experienceLevels', level)}
                                />
                                <span className="text-slate-600 group-hover:text-indigo-600 text-sm transition-colors">{level}</span>
                            </label>
                        ))}
                    </div>
                </AccordionItem>

                <AccordionItem title="Date Posted">
                    <div className="space-y-1.5">
                        {DATE_POSTED_OPTIONS.map((option) => (
                            <label key={option.value} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="radio"
                                    name="datePosted"
                                    className="text-indigo-600 focus:ring-indigo-500 border-slate-300"
                                    checked={searchParams.get('datePosted') === option.value}
                                    onChange={() => navigate('datePosted', option.value)}
                                />
                                <span className="text-slate-600 group-hover:text-indigo-600 text-sm transition-colors">{option.label}</span>
                            </label>
                        ))}
                    </div>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
