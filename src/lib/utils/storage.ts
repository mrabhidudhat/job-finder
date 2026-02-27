import fs from 'fs/promises';
import path from 'path';
import { Job, Company, JobFilters } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const JOBS_FILE = path.join(process.cwd(), 'src/lib/data/jobs.json');
const COMPANIES_FILE = path.join(process.cwd(), 'src/lib/data/companies.json');

// --- Helper Functions ---

async function ensureFile(filePath: string, defaultValue: any) {
    try {
        await fs.access(filePath);
    } catch (error) {
        await fs.writeFile(filePath, JSON.stringify(defaultValue, null, 2));
    }
}

// --- Jobs Data Access ---

export async function readJobs(): Promise<Job[]> {
    await ensureFile(JOBS_FILE, []);
    const data = await fs.readFile(JOBS_FILE, 'utf-8');
    return JSON.parse(data) as Job[];
}

export async function writeJobs(jobs: Job[]): Promise<void> {
    await fs.writeFile(JOBS_FILE, JSON.stringify(jobs, null, 2));
}

export async function getJobById(id: string): Promise<Job | undefined> {
    const jobs = await readJobs();
    return jobs.find((job) => job.id === id);
}

export async function getFilteredJobs(filters: JobFilters) {
    const jobs = await readJobs();
    let filtered = jobs.filter(job => job.status === 'active'); // Default to active jobs

    if (filters.search) {
        const query = filters.search.toLowerCase();
        filtered = filtered.filter((job) =>
            job.title.toLowerCase().includes(query) ||
            job.company.name.toLowerCase().includes(query) ||
            job.description.toLowerCase().includes(query)
        );
    }

    if (filters.categories && filters.categories.length > 0) {
        filtered = filtered.filter((job) => filters.categories!.includes(job.category));
    }

    if (filters.collarTypes && filters.collarTypes.length > 0) {
        filtered = filtered.filter((job) => filters.collarTypes!.includes(job.collarType));
    }

    if (filters.employmentTypes && filters.employmentTypes.length > 0) {
        filtered = filtered.filter((job) => filters.employmentTypes!.includes(job.employmentType));
    }

    if (filters.workplaceTypes && filters.workplaceTypes.length > 0) {
        filtered = filtered.filter((job) => filters.workplaceTypes!.includes(job.workplaceType));
    }

    if (filters.experienceLevels && filters.experienceLevels.length > 0) {
        filtered = filtered.filter((job) => filters.experienceLevels!.includes(job.experienceLevel));
    }

    if (filters.salaryMin !== undefined) {
        filtered = filtered.filter((job) => job.salary.min >= filters.salaryMin!);
    }

    if (filters.salaryMax !== undefined) {
        filtered = filtered.filter((job) => job.salary.max <= filters.salaryMax!);
    }

    if (filters.datePosted) {
        const now = new Date();
        filtered = filtered.filter((job) => {
            const posted = new Date(job.postedDate);
            const diffTime = Math.abs(now.getTime() - posted.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            switch (filters.datePosted) {
                case '24h': return diffDays <= 1;
                case '7d': return diffDays <= 7;
                case '30d': return diffDays <= 30;
                default: return true;
            }
        });
    }

    // Sorting
    if (filters.sort) {
        switch (filters.sort) {
            case 'newest':
                filtered.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
                break;
            case 'oldest':
                filtered.sort((a, b) => new Date(a.postedDate).getTime() - new Date(b.postedDate).getTime());
                break;
            case 'salary-high':
                filtered.sort((a, b) => b.salary.max - a.salary.max); // Sort by max salary
                break;
            case 'salary-low':
                filtered.sort((a, b) => a.salary.min - b.salary.min); // Sort by min salary
                break;
            // 'relevant' could be complex, for now default to newest if no search query, or keep search order
        }
    } else {
        // Default sort newest
        filtered.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    }

    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedJobs = filtered.slice(startIndex, endIndex);

    return {
        jobs: paginatedJobs,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
    };
}

export async function addJob(newJob: Omit<Job, 'id' | 'postedDate' | 'applicationsCount' | 'views' | 'status'> & { id?: string }): Promise<Job> {
    const jobs = await readJobs();
    const job: Job = {
        ...newJob,
        id: newJob.id || uuidv4(),
        postedDate: new Date().toISOString(),
        applicationsCount: 0,
        views: 0,
        status: 'active',
        // Ensure company is fully populated if not passed, but assumption is it is passed or we look it up.
        // For this mock, we assume the frontend passes the company object or we look it up by ID.
        // If company is just ID, we need to fetch it.
    };

    // If company details aren't fully provided, fetch from companies.
    if (!job.company.name && job.companyId) {
        const company = await getCompanyById(job.companyId);
        if (company) {
            job.company = company;
        }
    }

    jobs.push(job);
    await writeJobs(jobs);
    return job;
}

// --- Companies Data Access ---

export async function readCompanies(): Promise<Company[]> {
    await ensureFile(COMPANIES_FILE, []);
    const data = await fs.readFile(COMPANIES_FILE, 'utf-8');
    return JSON.parse(data) as Company[];
}

export async function getCompanyById(id: string): Promise<Company | undefined> {
    const companies = await readCompanies();
    return companies.find(c => c.id === id);
}

// Additional company functions (add, update) can be added here if needed.
