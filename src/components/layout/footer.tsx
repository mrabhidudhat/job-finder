import Link from 'next/link';
import { Briefcase, Twitter, Linkedin, Facebook, Github } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 font-bold text-xl text-white">
                            <Briefcase className="h-6 w-6" />
                            <span>JobFinder</span>
                        </div>
                        <p className="text-sm text-slate-400">
                            Connecting great talent with great companies — across every profession type.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Facebook className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Github className="h-5 w-5" /></Link>
                        </div>
                    </div>

                    {/* Candidates */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">For Candidates</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link></li>
                            <li><Link href="/companies" className="hover:text-white transition-colors">Browse Companies</Link></li>
                            <li><Link href="/saved" className="hover:text-white transition-colors">Saved Jobs</Link></li>
                            <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/faqs" className="hover:text-white transition-colors">Help Center</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
                    © {new Date().getFullYear()} JobFinder. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
