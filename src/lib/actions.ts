'use server';

import {
    readJobs,
    getJobById,
    getFilteredJobs,
    readCompanies,
    getCompanyById
} from '@/lib/utils/storage';
import { Job, JobFilters, Company } from '@/types';

export async function fetchJobs(filters: JobFilters = {}) {
    try {
        const data = await getFilteredJobs(filters);
        return data;
    } catch (error) {
        console.error('Failed to fetch jobs:', error);
        throw new Error('Failed to fetch jobs');
    }
}

export async function fetchJob(id: string) {
    try {
        const job = await getJobById(id);
        return job;
    } catch (error) {
        console.error('Failed to fetch job:', error);
        return undefined;
    }
}

export async function fetchCompanies() {
    try {
        const companies = await readCompanies();
        return companies;
    } catch (error) {
        console.error('Failed to fetch companies:', error);
        return [];
    }
}

export async function fetchCompany(id: string) {
    try {
        const company = await getCompanyById(id);
        return company;
    } catch (error) {
        console.error('Failed to fetch company:', error);
        return undefined;
    }
}
