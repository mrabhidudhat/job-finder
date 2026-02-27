import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatRelativeTime(dateString: string) {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

export function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
