import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 text-center px-4">
            <div className="space-y-4">
                <h1 className="text-9xl font-extrabold text-blue-600">404</h1>
                <h2 className="text-2xl font-bold text-slate-900">Page Not Found</h2>
                <p className="text-slate-500 max-w-md mx-auto">
                    Sorry, we couldn't find the page you're looking for. It might have been removed or doesn't exist.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                    <Link href="/">
                        <Button className="gap-2">
                            <Home className="h-4 w-4" /> Go Home
                        </Button>
                    </Link>
                    <Link href="/jobs">
                        <Button variant="outline" className="gap-2">
                            <Search className="h-4 w-4" /> Browse Jobs
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
