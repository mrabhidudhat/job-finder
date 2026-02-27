import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CTA() {
    return (
        <section className="py-20 bg-gradient-to-r from-indigo-600 to-violet-600">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Ready to Find Your Next Opportunity?
                </h2>
                <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-10">
                    Browse thousands of jobs across every profession type — from white-collar to new-collar. Your next chapter starts here.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/jobs">
                        <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 w-full sm:w-auto font-semibold">
                            Browse All Jobs
                        </Button>
                    </Link>
                    <Link href="/about">
                        <Button size="lg" variant="outline" className="border-white text-white hover:bg-indigo-700 w-full sm:w-auto">
                            Learn About Us
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
