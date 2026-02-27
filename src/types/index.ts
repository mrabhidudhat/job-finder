export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance';
export type WorkplaceType = 'Remote' | 'Hybrid' | 'On-site';
export type ExperienceLevel = 'Entry' | 'Mid' | 'Senior' | 'Lead' | 'Executive';
export type JobStatus = 'active' | 'expired' | 'filled';

// The 10 collar-type classification system
export type CollarType =
  | 'white-collar'  // Professional, administrative, office workers
  | 'blue-collar'   // Manual labor, skilled trades, technical
  | 'pink-collar'   // Service-oriented, customer-facing roles
  | 'green-collar'  // Environmental, sustainability, renewables
  | 'grey-collar'   // Hybrid technical/manual (IT, police, nurses)
  | 'gold-collar'   // Highly skilled professionals (doctors, engineers)
  | 'black-collar'  // Dangerous / heavy industry (mining, oil)
  | 'red-collar'    // Government employees
  | 'yellow-collar' // Creative industries (photographers, filmmakers)
  | 'new-collar';   // Tech roles requiring skills not degrees

export interface Salary {
  min: number;
  max: number;
  currency: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  coverImage?: string;
  description: string;
  industry: string;
  size: string;
  foundedYear: number;
  headquarters: string;
  website: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  activeJobs: number;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  company: Company;
  location: string;
  industry: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  employmentType: EmploymentType;
  workplaceType: WorkplaceType;
  experienceLevel: ExperienceLevel;
  collarType: CollarType;
  category: string;
  salary: Salary;
  postedDate: string;
  deadline?: string;
  applicationsCount: number;
  views: number;
  featured: boolean;
  tags: string[];
  status: JobStatus;
}

export interface JobFilters {
  search?: string;
  categories?: string[];
  collarTypes?: CollarType[];
  employmentTypes?: EmploymentType[];
  workplaceTypes?: WorkplaceType[];
  experienceLevels?: ExperienceLevel[];
  salaryMin?: number;
  salaryMax?: number;
  datePosted?: '24h' | '7d' | '30d' | 'all';
  page?: number;
  limit?: number;
  sort?: 'newest' | 'oldest' | 'salary-high' | 'salary-low' | 'relevant';
}
