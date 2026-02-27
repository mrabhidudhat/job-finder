"use client";

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Check, ChevronRight, ChevronLeft, Upload, User, FileText, Briefcase, Eye, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Job } from '@/types';

const applySchema = z.object({
    // Step 1: Personal Info
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().min(7, 'Phone number is required'),
    location: z.string().min(1, 'Location is required'),
    // Step 2: Resume & Links
    resumeFile: z.any().optional(),
    portfolioUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
    linkedinUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
    // Step 3: Cover Letter
    coverLetter: z.string().min(50, 'Cover letter must be at least 50 characters'),
    // Step 4: Experience
    yearsExperience: z.string().min(1, 'Please select experience'),
    currentRole: z.string().optional(),
    noticePeriod: z.string().min(1, 'Please select notice period'),
    salaryExpectation: z.string().optional(),
    // Step 5: Questions
    whyInterested: z.string().min(30, 'Please elaborate (min 30 chars)'),
    additionalInfo: z.string().optional(),
});

type ApplyFormValues = z.infer<typeof applySchema>;

const STEPS = [
    { id: 1, name: 'Personal Info', icon: User },
    { id: 2, name: 'Resume', icon: Upload },
    { id: 3, name: 'Cover Letter', icon: FileText },
    { id: 4, name: 'Experience', icon: Briefcase },
    { id: 5, name: 'Review', icon: Eye },
];

interface JobApplyFormProps {
    job: Job;
}

export function JobApplyForm({ job }: JobApplyFormProps) {
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [resumeFileName, setResumeFileName] = useState<string>('');

    const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm<ApplyFormValues>({
        resolver: zodResolver(applySchema),
        defaultValues: { yearsExperience: '', noticePeriod: '' },
        mode: 'onChange',
    });

    const nextStep = async () => {
        let fields: any[] = [];
        if (currentStep === 1) fields = ['firstName', 'lastName', 'email', 'phone', 'location'];
        if (currentStep === 2) fields = ['portfolioUrl', 'linkedinUrl'];
        if (currentStep === 3) fields = ['coverLetter'];
        if (currentStep === 4) fields = ['yearsExperience', 'noticePeriod'];
        const valid = await trigger(fields);
        if (valid) setCurrentStep(p => p + 1);
    };

    const onSubmit: SubmitHandler<ApplyFormValues> = async (data) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 2000));
        setIsSubmitting(false);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="text-center py-16">
                <div className="mx-auto h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Application Submitted!</h2>
                <p className="text-slate-500 max-w-sm mx-auto mb-2">
                    Your application for <strong>{job.title}</strong> at <strong>{job.company.name}</strong> has been received.
                </p>
                <p className="text-slate-400 text-sm mb-8">The hiring team will review your application and get back to you within 5–7 business days.</p>
                <div className="flex justify-center gap-3">
                    <Button onClick={() => window.history.back()} variant="outline">Back to Job</Button>
                    <Button onClick={() => window.location.href = '/jobs'} className="bg-indigo-600 hover:bg-indigo-700">Browse More Jobs</Button>
                </div>
            </div>
        );
    }

    const inputClass = "w-full mt-1 rounded-xl border border-slate-200 text-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white transition";
    const errorClass = "text-xs text-red-500 mt-1";
    const labelClass = "text-sm font-semibold text-slate-700 block";

    return (
        <div className="max-w-2xl mx-auto">
            {/* Step indicator */}
            <div className="mb-8">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 top-4 w-full h-0.5 bg-slate-100 -z-10" />
                    <div
                        className="absolute left-0 top-4 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 -z-10 transition-all duration-500"
                        style={{ width: `${(currentStep - 1) / (STEPS.length - 1) * 100}%` }}
                    />
                    {STEPS.map((step) => {
                        const Icon = step.icon;
                        const done = step.id < currentStep;
                        const active = step.id === currentStep;
                        return (
                            <div key={step.id} className="flex flex-col items-center">
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 bg-white ${done ? 'bg-indigo-600 border-indigo-600' : active ? 'border-indigo-600 bg-indigo-600' : 'border-slate-200'}`}>
                                    {done ? <Check className="h-4 w-4 text-white" /> : <Icon className={`h-4 w-4 ${active ? 'text-white' : 'text-slate-400'}`} />}
                                </div>
                                <span className={`text-xs mt-2 font-medium hidden sm:block ${active || done ? 'text-indigo-600' : 'text-slate-400'}`}>{step.name}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <Card className="shadow-xl border-slate-200 rounded-2xl overflow-hidden">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="p-8">

                        {/* Step 1: Personal Info */}
                        {currentStep === 1 && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                                    <User className="h-5 w-5 text-indigo-600" /> Personal Information
                                </h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>First Name *</label>
                                        <input {...register('firstName')} className={inputClass} placeholder="John" />
                                        {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Last Name *</label>
                                        <input {...register('lastName')} className={inputClass} placeholder="Doe" />
                                        {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}>Email Address *</label>
                                    <input type="email" {...register('email')} className={inputClass} placeholder="john@example.com" />
                                    {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>Phone Number *</label>
                                        <input type="tel" {...register('phone')} className={inputClass} placeholder="+1 (555) 000-0000" />
                                        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Current Location *</label>
                                        <input {...register('location')} className={inputClass} placeholder="City, State" />
                                        {errors.location && <p className={errorClass}>{errors.location.message}</p>}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Resume & Links */}
                        {currentStep === 2 && (
                            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                                    <Upload className="h-5 w-5 text-indigo-600" /> Resume & Portfolio
                                </h2>
                                {/* Resume Upload */}
                                <div>
                                    <label className={labelClass + ' mb-2'}>Resume / CV</label>
                                    <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-indigo-300 rounded-xl cursor-pointer bg-indigo-50 hover:bg-indigo-100 transition-colors">
                                        <div className="flex flex-col items-center text-indigo-600">
                                            <Upload className="h-8 w-8 mb-2 opacity-70" />
                                            {resumeFileName ? (
                                                <>
                                                    <span className="font-semibold text-sm">{resumeFileName}</span>
                                                    <span className="text-xs text-indigo-400">Click to change</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="font-semibold text-sm">Drop your resume here or click to upload</span>
                                                    <span className="text-xs text-indigo-400 mt-1">PDF, DOC, DOCX up to 5MB</span>
                                                </>
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept=".pdf,.doc,.docx"
                                            {...register('resumeFile')}
                                            onChange={(e) => setResumeFileName(e.target.files?.[0]?.name || '')}
                                        />
                                    </label>
                                </div>
                                <div>
                                    <label className={labelClass}>LinkedIn Profile</label>
                                    <input {...register('linkedinUrl')} className={inputClass} placeholder="https://linkedin.com/in/yourname" />
                                    {errors.linkedinUrl && <p className={errorClass}>{errors.linkedinUrl.message}</p>}
                                </div>
                                <div>
                                    <label className={labelClass}>Portfolio / Website</label>
                                    <input {...register('portfolioUrl')} className={inputClass} placeholder="https://yourportfolio.com" />
                                    {errors.portfolioUrl && <p className={errorClass}>{errors.portfolioUrl.message}</p>}
                                </div>
                            </div>
                        )}

                        {/* Step 3: Cover Letter */}
                        {currentStep === 3 && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-indigo-600" /> Cover Letter
                                </h2>
                                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 text-sm text-indigo-700 mb-4">
                                    <strong>Tip:</strong> A strong cover letter explains why you are excited about <strong>{job.title}</strong> at <strong>{job.company.name}</strong> and what unique value you bring.
                                </div>
                                <div>
                                    <label className={labelClass}>Your Cover Letter *</label>
                                    <textarea
                                        {...register('coverLetter')}
                                        className={`${inputClass} h-52 resize-none`}
                                        placeholder={`Dear Hiring Manager,\n\nI am excited to apply for the ${job.title} position at ${job.company.name} because...`}
                                    />
                                    <div className="flex justify-between mt-1">
                                        {errors.coverLetter && <p className={errorClass}>{errors.coverLetter.message}</p>}
                                        <p className="text-xs text-slate-400 ml-auto">{(watch('coverLetter') || '').length} chars</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Experience */}
                        {currentStep === 4 && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                                    <Briefcase className="h-5 w-5 text-indigo-600" /> Experience & Availability
                                </h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>Years of Experience *</label>
                                        <select {...register('yearsExperience')} className={inputClass}>
                                            <option value="">Select...</option>
                                            <option value="0-1">Less than 1 year</option>
                                            <option value="1-3">1–3 years</option>
                                            <option value="3-5">3–5 years</option>
                                            <option value="5-10">5–10 years</option>
                                            <option value="10+">10+ years</option>
                                        </select>
                                        {errors.yearsExperience && <p className={errorClass}>{errors.yearsExperience.message}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Notice Period *</label>
                                        <select {...register('noticePeriod')} className={inputClass}>
                                            <option value="">Select...</option>
                                            <option value="immediately">Available Immediately</option>
                                            <option value="2weeks">2 Weeks</option>
                                            <option value="1month">1 Month</option>
                                            <option value="2months">2 Months</option>
                                            <option value="3months+">3+ Months</option>
                                        </select>
                                        {errors.noticePeriod && <p className={errorClass}>{errors.noticePeriod.message}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}>Current Role / Title</label>
                                    <input {...register('currentRole')} className={inputClass} placeholder="e.g. Software Engineer at Acme Corp" />
                                </div>
                                <div>
                                    <label className={labelClass}>Salary Expectation</label>
                                    <input {...register('salaryExpectation')} className={inputClass} placeholder="e.g. $80,000–$100,000 or Negotiable" />
                                </div>
                                <div>
                                    <label className={labelClass}>Why are you interested in this role? *</label>
                                    <textarea
                                        {...register('whyInterested')}
                                        className={`${inputClass} h-28 resize-none`}
                                        placeholder="Tell us what excites you about this specific opportunity..."
                                    />
                                    {errors.whyInterested && <p className={errorClass}>{errors.whyInterested.message}</p>}
                                </div>
                            </div>
                        )}

                        {/* Step 5: Review */}
                        {currentStep === 5 && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                                    <Eye className="h-5 w-5 text-indigo-600" /> Review Application
                                </h2>
                                <div className="bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 rounded-2xl p-6 space-y-4">
                                    {/* Job summary */}
                                    <div className="border-b border-indigo-100 pb-4">
                                        <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">Applying for</p>
                                        <p className="font-bold text-slate-900">{job.title}</p>
                                        <p className="text-sm text-slate-600">{job.company.name} · {job.location}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Name</p>
                                            <p className="font-medium">{watch('firstName')} {watch('lastName')}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Email</p>
                                            <p className="font-medium">{watch('email')}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Phone</p>
                                            <p className="font-medium">{watch('phone')}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Location</p>
                                            <p className="font-medium">{watch('location')}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Experience</p>
                                            <p className="font-medium">{watch('yearsExperience')} years</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Notice</p>
                                            <p className="font-medium">{watch('noticePeriod')}</p>
                                        </div>
                                    </div>
                                    {resumeFileName && (
                                        <div className="border-t border-indigo-100 pt-4">
                                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Resume</p>
                                            <p className="text-sm font-medium text-indigo-700">{resumeFileName}</p>
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-slate-400 text-center">
                                    By submitting, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between px-8 py-5 bg-slate-50 border-t border-slate-100">
                        <Button type="button" variant="outline" onClick={() => setCurrentStep(p => p - 1)} disabled={currentStep === 1} className="rounded-xl">
                            <ChevronLeft className="h-4 w-4 mr-1" /> Back
                        </Button>
                        {currentStep < 5 ? (
                            <Button type="button" onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 rounded-xl px-6">
                                Next <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                        ) : (
                            <Button type="submit" disabled={isSubmitting} className="bg-emerald-600 hover:bg-emerald-700 rounded-xl px-8">
                                {isSubmitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Submitting...</> : 'Submit Application'}
                            </Button>
                        )}
                    </div>
                </form>
            </Card>
        </div>
    );
}
