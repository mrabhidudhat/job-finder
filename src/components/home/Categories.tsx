import Link from 'next/link';

const COLLAR_CATEGORIES = [
    {
        label: 'White-Collar',
        value: 'white-collar',
        emoji: '💼',
        description: 'Office, admin & professional',
        count: 1240,
        gradient: 'from-blue-500 to-indigo-600',
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
        hoverBorder: 'hover:border-blue-400',
    },
    {
        label: 'Blue-Collar',
        value: 'blue-collar',
        emoji: '🔧',
        description: 'Trades, labor & manufacturing',
        count: 870,
        gradient: 'from-sky-500 to-cyan-600',
        bg: 'bg-sky-50',
        text: 'text-sky-700',
        border: 'border-sky-200',
        hoverBorder: 'hover:border-sky-400',
    },
    {
        label: 'Pink-Collar',
        value: 'pink-collar',
        emoji: '💗',
        description: 'Service & care roles',
        count: 650,
        gradient: 'from-pink-500 to-rose-600',
        bg: 'bg-pink-50',
        text: 'text-pink-700',
        border: 'border-pink-200',
        hoverBorder: 'hover:border-pink-400',
    },
    {
        label: 'Green-Collar',
        value: 'green-collar',
        emoji: '🌿',
        description: 'Sustainability & renewables',
        count: 430,
        gradient: 'from-emerald-500 to-green-600',
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        hoverBorder: 'hover:border-emerald-400',
    },
    {
        label: 'Grey-Collar',
        value: 'grey-collar',
        emoji: '🩺',
        description: 'Hybrid tech & manual roles',
        count: 520,
        gradient: 'from-slate-500 to-zinc-600',
        bg: 'bg-slate-50',
        text: 'text-slate-700',
        border: 'border-slate-200',
        hoverBorder: 'hover:border-slate-400',
    },
    {
        label: 'Gold-Collar',
        value: 'gold-collar',
        emoji: '✨',
        description: 'Doctors, engineers, scientists',
        count: 310,
        gradient: 'from-amber-500 to-yellow-600',
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-200',
        hoverBorder: 'hover:border-amber-400',
    },
    {
        label: 'Black-Collar',
        value: 'black-collar',
        emoji: '⛏️',
        description: 'Mining, oil & heavy industry',
        count: 185,
        gradient: 'from-zinc-600 to-neutral-800',
        bg: 'bg-zinc-50',
        text: 'text-zinc-700',
        border: 'border-zinc-200',
        hoverBorder: 'hover:border-zinc-400',
    },
    {
        label: 'Red-Collar',
        value: 'red-collar',
        emoji: '🏛️',
        description: 'Government & public sector',
        count: 720,
        gradient: 'from-red-500 to-rose-700',
        bg: 'bg-red-50',
        text: 'text-red-700',
        border: 'border-red-200',
        hoverBorder: 'hover:border-red-400',
    },
    {
        label: 'Yellow-Collar',
        value: 'yellow-collar',
        emoji: '🎨',
        description: 'Creative & media industries',
        count: 390,
        gradient: 'from-yellow-400 to-orange-500',
        bg: 'bg-yellow-50',
        text: 'text-yellow-700',
        border: 'border-yellow-200',
        hoverBorder: 'hover:border-yellow-400',
    },
    {
        label: 'New-Collar',
        value: 'new-collar',
        emoji: '💻',
        description: 'Tech roles, skills over degrees',
        count: 960,
        gradient: 'from-violet-500 to-purple-700',
        bg: 'bg-violet-50',
        text: 'text-violet-700',
        border: 'border-violet-200',
        hoverBorder: 'hover:border-violet-400',
    },
];

export function Categories() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-14">
                    <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 text-sm font-semibold rounded-full border border-indigo-100 mb-4">
                        All Profession Types
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                        Browse by{' '}
                        <span className="gradient-text">Collar Category</span>
                    </h2>
                    <p className="text-slate-500 max-w-xl mx-auto">
                        Every kind of professional role in one place — from the boardroom to the job site, the classroom to the lab.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {COLLAR_CATEGORIES.map((cat) => (
                        <Link
                            key={cat.value}
                            href={`/jobs?collarTypes=${cat.value}`}
                            className={`group relative rounded-2xl border-2 ${cat.border} ${cat.hoverBorder} ${cat.bg} p-5 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden`}
                        >
                            {/* Gradient top strip */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />

                            <div className="text-3xl mb-3">{cat.emoji}</div>
                            <h3 className={`font-bold text-sm ${cat.text} mb-1`}>{cat.label}</h3>
                            <p className="text-slate-500 text-xs mb-2 leading-tight">{cat.description}</p>
                            <span className={`text-xs font-semibold ${cat.text} `}>{cat.count.toLocaleString()} jobs</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
