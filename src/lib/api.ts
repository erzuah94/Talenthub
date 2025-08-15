// API Service Layer for TalentHub Recruitment Platform

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  type: 'candidate' | 'company';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Candidate extends User {
  type: 'candidate';
  profession: string;
  title?: string;
  location: string;
  experience: string;
  rating: number;
  skills: string[];
  bio: string;
  hasVideo: boolean;
  hasAudio: boolean;
  available?: boolean;
  preferredWorkType?: string;
  phone?: string;
  website?: string;
  resume?: string;
  portfolio?: string;
  videoUrl?: string;
  // Detailed profile information
  workExperience?: Array<{
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  education?: Array<{
    degree: string;
    institution: string;
    startDate: string;
    endDate: string;
    gpa?: string;
  }>;
  certifications?: Array<{
    name: string;
    issuer: string;
    issueDate: string;
    expiryDate?: string;
  }>;
}

export interface Company extends User {
  type: 'company';
  companyName: string;
  industry: string;
  size: string;
  location: string;
  logo?: string;
  rating: number;
  openPositions: number;
  description: string;
  benefits: string[];
  culture: string;
  hiringStat: string;
  employees: number;
  founded: number;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  company: {
    id: string;
    name: string;
    logo: string;
  };
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  deadline?: string;
  applications: number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidate: Candidate;
  status: 'pending' | 'reviewed' | 'interviewed' | 'offered' | 'rejected';
  appliedAt: string;
  coverLetter?: string;
  resume: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'file' | 'interview_request';
  sentAt: string;
  readAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  completed: boolean;
  progress: number;
}

export interface Statistics {
  totalCandidates: number;
  totalCompanies: number;
  successfulMatches: number;
  averageMatchTime: string;
  platformSuccessRate: string;
  companySatisfaction: string;
  timeToFirstResponse: string;
  globalReach: string;
}

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const API_TIMEOUT = 10000;
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || import.meta.env.DEV;

// API Client
class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor(baseURL: string, timeout: number) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('authToken');

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout');
        }
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: {
    email: string;
    password: string;
    name: string;
    type: 'candidate' | 'company';
    [key: string]: any;
  }): Promise<{ user: User; token: string }> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout(): Promise<void> {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  // User endpoints
  async getCurrentUser(): Promise<User> {
    return this.request('/user/me');
  }

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    return this.request(`/user/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Candidate endpoints
  async getCandidates(filters?: {
    search?: string;
    skills?: string[];
    location?: string;
    experience?: string;
  }): Promise<Candidate[]> {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.skills) params.append('skills', filters.skills.join(','));
    if (filters?.location) params.append('location', filters.location);
    if (filters?.experience) params.append('experience', filters.experience);

    return this.request(`/candidates?${params.toString()}`);
  }

  async getCandidate(id: string): Promise<Candidate> {
    return this.request(`/candidates/${id}`);
  }

  async updateCandidate(id: string, data: Partial<Candidate>): Promise<Candidate> {
    return this.request(`/candidates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Company endpoints
  async getCompanies(filters?: {
    search?: string;
    industry?: string;
    size?: string;
  }): Promise<Company[]> {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.industry) params.append('industry', filters.industry);
    if (filters?.size) params.append('size', filters.size);

    return this.request(`/companies?${params.toString()}`);
  }

  async getCompany(id: string): Promise<Company> {
    return this.request(`/companies/${id}`);
  }

  async updateCompany(id: string, data: Partial<Company>): Promise<Company> {
    return this.request(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Job endpoints
  async getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string;
    companyId?: string;
  }): Promise<Job[]> {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.location) params.append('location', filters.location);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.companyId) params.append('companyId', filters.companyId);

    return this.request(`/jobs?${params.toString()}`);
  }

  async getJob(id: string): Promise<Job> {
    return this.request(`/jobs/${id}`);
  }

  async createJob(data: Omit<Job, 'id' | 'company' | 'postedAt' | 'applications'>): Promise<Job> {
    return this.request('/jobs', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateJob(id: string, data: Partial<Job>): Promise<Job> {
    return this.request(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteJob(id: string): Promise<void> {
    return this.request(`/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  // Application endpoints
  async applyToJob(jobId: string, data: {
    coverLetter?: string;
    resume: string;
  }): Promise<Application> {
    return this.request(`/jobs/${jobId}/apply`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getApplications(filters?: {
    jobId?: string;
    candidateId?: string;
    companyId?: string;
    status?: string;
  }): Promise<Application[]> {
    const params = new URLSearchParams();
    if (filters?.jobId) params.append('jobId', filters.jobId);
    if (filters?.candidateId) params.append('candidateId', filters.candidateId);
    if (filters?.companyId) params.append('companyId', filters.companyId);
    if (filters?.status) params.append('status', filters.status);

    return this.request(`/applications?${params.toString()}`);
  }

  async updateApplication(id: string, status: Application['status']): Promise<Application> {
    return this.request(`/applications/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Message endpoints
  async getMessages(userId: string): Promise<Message[]> {
    return this.request(`/messages?userId=${userId}`);
  }

  async sendMessage(data: {
    receiverId: string;
    content: string;
    type: Message['type'];
  }): Promise<Message> {
    return this.request('/messages', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async markMessageAsRead(messageId: string): Promise<Message> {
    return this.request(`/messages/${messageId}/read`, {
      method: 'PUT',
    });
  }

  // Achievement endpoints
  async getAchievements(userId: string): Promise<Achievement[]> {
    return this.request(`/achievements?userId=${userId}`);
  }

  async getLeaderboard(): Promise<Array<{
    rank: number;
    name: string;
    points: number;
    badge: string;
  }>> {
    return this.request('/achievements/leaderboard');
  }

  // Statistics endpoints
  async getStatistics(): Promise<Statistics> {
    return this.request('/statistics');
  }

  async getIndustryStats(): Promise<Array<{
    name: string;
    candidates: number;
    companies: number;
    matchRate: string;
  }>> {
    return this.request('/statistics/industries');
  }

  async getLocationStats(): Promise<Array<{
    city: string;
    candidates: number;
    avgSalary: string;
    topSkill: string;
  }>> {
    return this.request('/statistics/locations');
  }

  // File upload
  async uploadFile(file: File, type: 'avatar' | 'resume' | 'video' | 'audio'): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    return this.request('/upload', {
      method: 'POST',
      headers: {
        // Don't set Content-Type for FormData
      },
      body: formData,
    });
  }

  async trackProfileView(candidateId: string): Promise<void> {
    return this.request(`/candidates/${candidateId}/view`, {
      method: 'POST',
    });
  }
}

// Mock API Client for development without a backend
class MockApiClient {
  private static USERS_KEY = 'mock_users';
  private static AUTH_USER_ID_KEY = 'mock_auth_user_id';

  private sanitizeUser(user: any): User {
    // Remove password or any non-User fields
    const { password: _password, ...rest } = user;
    return rest as User;
  }

  private loadUsers(): Array<User & { password?: string; [key: string]: any }> {
    const raw = localStorage.getItem(MockApiClient.USERS_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        // fallthrough to reseed
      }
    }
    const seeded = this.seedUsers();
    this.saveUsers(seeded);
    return seeded;
  }

  private saveUsers(users: any[]) {
    localStorage.setItem(MockApiClient.USERS_KEY, JSON.stringify(users));
  }

  private seedUsers() {
    const now = new Date().toISOString();
    return [
      {
        id: 'u_candidate_1',
        email: 'candidate@example.com',
        name: 'Demo Candidate',
        type: 'candidate' as const,
        profession: 'Software Developer',
        location: 'Remote',
        experience: '3 years',
        rating: 4.5,
        skills: ['React', 'TypeScript'],
        bio: 'Demo candidate account',
        hasVideo: false,
        hasAudio: false,
        createdAt: now,
        updatedAt: now,
        password: 'password123',
      },
      {
        id: 'u_company_1',
        email: 'company@example.com',
        name: 'Demo Company',
        type: 'company' as const,
        companyName: 'Demo Company LLC',
        industry: 'Technology',
        size: '50-200',
        location: 'Remote',
        logo: undefined,
        rating: 4.7,
        openPositions: 5,
        description: 'Demo company account',
        benefits: ['Remote', 'Health'],
        culture: 'Open',
        hiringStat: 'High',
        employees: 100,
        founded: 2020,
        createdAt: now,
        updatedAt: now,
        password: 'password123',
      },
    ];
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const users = this.loadUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) {
      throw new Error('Invalid email or password');
    }
    localStorage.setItem(MockApiClient.AUTH_USER_ID_KEY, found.id);
    const token = `mock-token-${found.id}`;
    return { user: this.sanitizeUser(found), token };
  }

  async register(userData: {
    email: string;
    password: string;
    name: string;
    type: 'candidate' | 'company';
    [key: string]: any;
  }): Promise<{ user: User; token: string }> {
    const users = this.loadUsers();
    const exists = users.some((u) => u.email.toLowerCase() === userData.email.toLowerCase());
    if (exists) {
      throw new Error('Email already registered');
    }
    const now = new Date().toISOString();
    const id = `u_${Date.now()}`;
    const baseUser = {
      id,
      email: userData.email,
      name: userData.name,
      type: userData.type,
      createdAt: now,
      updatedAt: now,
      password: userData.password,
    } as any;
    let newUser: any = baseUser;
    if (userData.type === 'candidate') {
      newUser = {
        ...baseUser,
        profession: userData.profession || 'New Candidate',
        location: userData.location || 'Remote',
        experience: '0 years',
        rating: 0,
        skills: userData.skills || [],
        bio: userData.bio || '',
        hasVideo: false,
        hasAudio: false,
      };
    } else {
      newUser = {
        ...baseUser,
        companyName: userData.name,
        industry: userData.industry || 'General',
        size: '1-10',
        location: 'Remote',
        rating: 0,
        openPositions: 0,
        description: '',
        benefits: [],
        culture: '',
        hiringStat: '',
        employees: 1,
        founded: new Date().getFullYear(),
      };
    }
    users.push(newUser);
    this.saveUsers(users);
    localStorage.setItem(MockApiClient.AUTH_USER_ID_KEY, id);
    const token = `mock-token-${id}`;
    return { user: this.sanitizeUser(newUser), token };
  }

  async logout(): Promise<void> {
    localStorage.removeItem('authToken');
    localStorage.removeItem(MockApiClient.AUTH_USER_ID_KEY);
  }

  async getCurrentUser(): Promise<User> {
    const id = localStorage.getItem(MockApiClient.AUTH_USER_ID_KEY);
    if (!id) {
      throw new Error('Not authenticated');
    }
    const users = this.loadUsers();
    const found = users.find((u) => u.id === id);
    if (!found) {
      throw new Error('User not found');
    }
    return this.sanitizeUser(found);
  }

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    const users = this.loadUsers();
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) {
      throw new Error('User not found');
    }
    const updated = { ...users[idx], ...data, updatedAt: new Date().toISOString() };
    users[idx] = updated;
    this.saveUsers(users);
    return this.sanitizeUser(updated);
  }

  // Read endpoints backed by mockData
  async getCandidates(): Promise<Candidate[]> {
    // Get demo users (real candidates who created accounts)
    const users = this.loadUsers();
    const demoCandidates = users.filter(user => user.type === 'candidate');
    const sanitizedDemoCandidates = demoCandidates.map(candidate => this.sanitizeUser(candidate)) as Candidate[];
    
    // Get first 10 mock candidates (reduced from 25)
    const mockCandidates = (mockData.candidates as unknown as Candidate[]).slice(0, 10);
    
    // Combine demo candidates with mock candidates
    return [...sanitizedDemoCandidates, ...mockCandidates];
  }

  async getCandidate(id: string): Promise<Candidate> {
    const c = (mockData.candidates as any[]).find((x) => x.id === id);
    if (!c) throw new Error('Candidate not found');
    return c as Candidate;
  }

  async updateCandidate(id: string, data: Partial<Candidate>): Promise<Candidate> {
    const idx = (mockData.candidates as any[]).findIndex((x) => x.id === id);
    if (idx === -1) throw new Error('Candidate not found');
    const updated = { ...(mockData.candidates as any[])[idx], ...data };
    (mockData.candidates as any[])[idx] = updated;
    return updated as Candidate;
  }

  async getCompanies(): Promise<Company[]> {
    // Get demo users (real companies who created accounts)
    const users = this.loadUsers();
    const demoCompanies = users.filter(user => user.type === 'company');
    const sanitizedDemoCompanies = demoCompanies.map(company => this.sanitizeUser(company)) as Company[];
    
    // Get first 10 mock companies (reduced from 15)
    const mockCompanies = (mockData.companies as unknown as Company[]).slice(0, 10);
    
    // Combine demo companies with mock companies
    return [...sanitizedDemoCompanies, ...mockCompanies];
  }

  async getCompany(id: string): Promise<Company> {
    const c = (mockData.companies as any[]).find((x) => x.id === id);
    if (!c) throw new Error('Company not found');
    return c as Company;
    }

  async updateCompany(id: string, data: Partial<Company>): Promise<Company> {
    const idx = (mockData.companies as any[]).findIndex((x) => x.id === id);
    if (idx === -1) throw new Error('Company not found');
    const updated = { ...(mockData.companies as any[])[idx], ...data };
    (mockData.companies as any[])[idx] = updated;
    return updated as Company;
  }

  async getJobs(): Promise<Job[]> {
    return mockData.jobs as unknown as Job[];
  }

  async getJob(id: string): Promise<Job> {
    const j = (mockData.jobs as any[]).find((x) => x.id === id);
    if (!j) throw new Error('Job not found');
    return j as Job;
  }

  async createJob(data: Omit<Job, 'id' | 'company' | 'postedAt' | 'applications'>): Promise<Job> {
    const newJob = {
      id: `job_${Date.now()}`,
      ...data,
      company: {
        id: mockData.companies[0].id,
        name: mockData.companies[0].companyName,
        logo: mockData.companies[0].logo || '🏢'
      },
      postedAt: new Date().toISOString(),
      applications: 0,
    };
    mockData.jobs.push(newJob);
    return newJob as Job;
  }

  async updateJob(id: string, data: Partial<Job>): Promise<Job> {
    const idx = (mockData.jobs as any[]).findIndex((x) => x.id === id);
    if (idx === -1) throw new Error('Job not found');
    const updated = { ...(mockData.jobs as any[])[idx], ...data };
    (mockData.jobs as any[])[idx] = updated;
    return updated as Job;
  }

  async deleteJob(id: string): Promise<void> {
    const initialLength = mockData.jobs.length;
    mockData.jobs = mockData.jobs.filter((job) => job.id !== id);
    if (mockData.jobs.length === initialLength - 1) {
      return;
    }
    throw new Error('Job not found');
  }

  async applyToJob(jobId: string, data: { coverLetter?: string; resume: string; }): Promise<Application> {
    const job = mockData.jobs.find((j) => j.id === jobId);
    if (!job) throw new Error('Job not found');

    // Get current user
    const currentUserId = localStorage.getItem(MockApiClient.AUTH_USER_ID_KEY);
    if (!currentUserId) throw new Error('User not authenticated');

    const users = this.loadUsers();
    const currentUser = users.find(u => u.id === currentUserId);
    if (!currentUser || currentUser.type !== 'candidate') {
      throw new Error('Only candidates can apply for jobs');
    }

    const newApplication = {
      id: `app_${Date.now()}`,
      jobId: jobId,
      candidateId: currentUserId,
      candidate: this.sanitizeUser(currentUser) as any,
      status: 'pending' as const,
      appliedAt: new Date().toISOString(),
      coverLetter: data.coverLetter,
      resume: data.resume,
    };
    mockData.applications.push(newApplication);
    return newApplication;
  }

  async getApplications(): Promise<Application[]> {
    // Get current user
    const currentUserId = localStorage.getItem(MockApiClient.AUTH_USER_ID_KEY);
    if (!currentUserId) return [];

    // Filter applications for current user
    return (mockData.applications as any[]).filter(app => app.candidateId === currentUserId);
  }

  async trackProfileView(candidateId: string): Promise<void> {
    // In a real app, this would increment the profile view count
    // For now, we'll just simulate the tracking
    console.log(`Profile view tracked for candidate: ${candidateId}`);
  }

  async updateApplication(id: string, status: Application['status']): Promise<Application> {
    const idx = (mockData.applications as any[]).findIndex((app) => app.id === id);
    if (idx === -1) throw new Error('Application not found');
    const updated = { ...(mockData.applications as any[])[idx], status };
    (mockData.applications as any[])[idx] = updated;
    return updated as Application;
  }

  async getMessages(userId: string): Promise<Message[]> {
    return [];
  }

  async sendMessage(data: { receiverId: string; content: string; type: Message['type']; }): Promise<Message> {
    return { id: `m_${Date.now()}`, senderId: 'me', receiverId: data.receiverId, content: data.content, type: data.type, sentAt: new Date().toISOString() };
  }
  async markMessageAsRead(messageId: string): Promise<Message> { throw new Error('Not implemented in mock'); }

  async getAchievements(userId: string): Promise<Achievement[]> { return []; }
  async getLeaderboard(): Promise<Array<{ rank: number; name: string; points: number; badge: string }>> { return []; }
  async getStatistics(): Promise<Statistics> {
    return {
      totalCandidates: 1,
      totalCompanies: 1,
      successfulMatches: 0,
      averageMatchTime: '—',
      platformSuccessRate: '—',
      companySatisfaction: '—',
      timeToFirstResponse: '—',
      globalReach: '—',
    };
  }
  async getIndustryStats(): Promise<Array<{ name: string; candidates: number; companies: number; matchRate: string }>> { return []; }
  async getLocationStats(): Promise<Array<{ city: string; candidates: number; avgSalary: string; topSkill: string }>> { return []; }

  async uploadFile(file: File, type: 'avatar' | 'resume' | 'video' | 'audio'): Promise<{ url: string }> {
    return { url: URL.createObjectURL(file) };
  }
}

// Create and export API instance
export const api = USE_MOCK ? new MockApiClient() : new ApiClient(API_BASE_URL, API_TIMEOUT);

// Error handling utilities
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Mock data for development (when API is not available)
export const mockData = {
  candidates: [
    {
      id: '1',
      email: 'sarah.johnson@example.com',
      name: 'Sarah Johnson',
      type: 'candidate' as const,
      profession: 'Full Stack Developer',
      title: 'Senior Full Stack Developer',
      location: 'Accra',
      experience: '5 years',
      rating: 4.9,
      skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB', 'Docker', 'Git'],
      bio: 'Passionate developer with expertise in modern web technologies and cloud infrastructure. I specialize in building scalable applications and have led development teams on multiple successful projects.',
      hasVideo: true,
      hasAudio: false,
      available: true,
      preferredWorkType: 'Full-time',
      phone: '+233 24 123 4567',
      website: 'https://sarahjohnson.dev',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      resume: 'https://example.com/resumes/sarah-johnson.pdf',
      videoUrl: 'https://example.com/videos/sarah-johnson-intro.mp4',
      workExperience: [
        {
          title: 'Senior Full Stack Developer',
          company: 'TechCorp Ghana',
          startDate: '2022-01',
          endDate: 'Present',
          description: 'Leading development of enterprise web applications using React, Node.js, and AWS. Mentoring junior developers and implementing best practices.'
        },
        {
          title: 'Full Stack Developer',
          company: 'Digital Solutions Ltd',
          startDate: '2020-03',
          endDate: '2021-12',
          description: 'Developed and maintained multiple client websites and web applications. Collaborated with design and product teams.'
        },
        {
          title: 'Junior Developer',
          company: 'StartupHub',
          startDate: '2019-06',
          endDate: '2020-02',
          description: 'Built frontend components and assisted with backend development. Learned modern development practices and tools.'
        }
      ],
      education: [
        {
          degree: 'Bachelor of Science in Computer Science',
          institution: 'University of Ghana',
          startDate: '2015-09',
          endDate: '2019-05',
          gpa: '3.8'
        }
      ],
      certifications: [
        {
          name: 'AWS Certified Developer',
          issuer: 'Amazon Web Services',
          issueDate: '2023-06',
          expiryDate: '2026-06'
        },
        {
          name: 'React Developer Certification',
          issuer: 'Meta',
          issueDate: '2022-11',
          expiryDate: null
        }
      ],
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    {
      id: '2',
      email: 'michael.chen@example.com',
      name: 'Michael Chen',
      type: 'candidate' as const,
      profession: 'Data Scientist',
      title: 'Senior Data Scientist',
      location: 'Kumasi',
      experience: '3 years',
      rating: 4.8,
      skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Pandas', 'Scikit-learn', 'Deep Learning'],
      bio: 'AI enthusiast specializing in predictive analytics and machine learning solutions. Passionate about solving complex business problems through data-driven insights.',
      hasVideo: true,
      hasAudio: true,
      available: true,
      preferredWorkType: 'Full-time',
      phone: '+233 20 987 6543',
      website: 'https://michaelchen.ai',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      resume: 'https://example.com/resumes/michael-chen.pdf',
      videoUrl: 'https://example.com/videos/michael-chen-intro.mp4',
      workExperience: [
        {
          title: 'Senior Data Scientist',
          company: 'DataTech Solutions',
          startDate: '2023-01',
          endDate: 'Present',
          description: 'Leading machine learning projects and developing predictive models for business intelligence.'
        },
        {
          title: 'Data Analyst',
          company: 'Analytics Pro',
          startDate: '2021-06',
          endDate: '2022-12',
          description: 'Performed data analysis and created dashboards for client reporting.'
        }
      ],
      education: [
        {
          degree: 'Master of Science in Data Science',
          institution: 'Kwame Nkrumah University',
          startDate: '2019-09',
          endDate: '2021-05',
          gpa: '3.9'
        },
        {
          degree: 'Bachelor of Science in Mathematics',
          institution: 'University of Ghana',
          startDate: '2015-09',
          endDate: '2019-05',
          gpa: '3.7'
        }
      ],
      certifications: [
        {
          name: 'Google Data Analytics Professional Certificate',
          issuer: 'Google',
          issueDate: '2022-08',
          expiryDate: null
        },
        {
          name: 'TensorFlow Developer Certificate',
          issuer: 'Google',
          issueDate: '2023-03',
          expiryDate: '2026-03'
        }
      ],
      createdAt: '2024-01-14T10:00:00Z',
      updatedAt: '2024-01-14T10:00:00Z',
    },
    {
      id: '3',
      email: 'emma.rodriguez@example.com',
      name: 'Emma Rodriguez',
      type: 'candidate' as const,
      profession: 'UX/UI Designer',
      location: 'Accra',
      experience: '4 years',
      rating: 4.9,
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      bio: 'Creative designer focused on user-centered design and digital experiences.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2024-01-13T10:00:00Z',
      updatedAt: '2024-01-13T10:00:00Z',
    },
    {
      id: '4',
      email: 'david.owusu@example.com',
      name: 'David Owusu',
      type: 'candidate' as const,
      profession: 'Professional Singer',
      location: 'Kumasi',
      experience: '8 years',
      rating: 4.7,
      skills: ['Vocal Performance', 'Music Theory', 'Stage Presence', 'Recording'],
      bio: 'Experienced vocalist with a passion for traditional and contemporary music.',
      hasVideo: true,
      hasAudio: true,
      createdAt: '2024-01-12T10:00:00Z',
      updatedAt: '2024-01-12T10:00:00Z',
    },
    {
      id: '5',
      email: 'grace.mensah@example.com',
      name: 'Grace Mensah',
      type: 'candidate' as const,
      profession: 'Professional Dancer',
      location: 'Accra',
      experience: '6 years',
      rating: 4.8,
      skills: ['Traditional Dance', 'Contemporary Dance', 'Choreography', 'Performance'],
      bio: 'Talented dancer specializing in traditional Ghanaian and modern dance forms.',
      hasVideo: true,
      hasAudio: false,
      createdAt: '2024-01-11T10:00:00Z',
      updatedAt: '2024-01-11T10:00:00Z',
    },
    {
      id: '6',
      email: 'kwame.adjei@example.com',
      name: 'Kwame Adjei',
      type: 'candidate' as const,
      profession: 'Carpenter',
      location: 'Cape Coast',
      experience: '10 years',
      rating: 4.6,
      skills: ['Woodworking', 'Furniture Making', 'Construction', 'Tool Maintenance'],
      bio: 'Skilled craftsman with extensive experience in custom furniture and construction.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-10T10:00:00Z',
    },
    {
      id: '7',
      email: 'abena.boateng@example.com',
      name: 'Abena Boateng',
      type: 'candidate' as const,
      profession: 'Chef',
      location: 'Kumasi',
      experience: '7 years',
      rating: 4.9,
      skills: ['Ghanaian Cuisine', 'International Cooking', 'Kitchen Management', 'Food Safety'],
      bio: 'Passionate chef specializing in traditional Ghanaian and international cuisine.',
      hasVideo: true,
      hasAudio: true,
      createdAt: '2024-01-09T10:00:00Z',
      updatedAt: '2024-01-09T10:00:00Z',
    },
    {
      id: '8',
      email: 'kofi.asante@example.com',
      name: 'Kofi Asante',
      type: 'candidate' as const,
      profession: 'Electrician',
      location: 'Sunyani',
      experience: '12 years',
      rating: 4.7,
      skills: ['Electrical Installation', 'Troubleshooting', 'Safety Protocols', 'Code Compliance'],
      bio: 'Certified electrician with expertise in residential and commercial electrical systems.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2024-01-08T10:00:00Z',
      updatedAt: '2024-01-08T10:00:00Z',
    },
    {
      id: '9',
      email: 'adwoa.ampah@example.com',
      name: 'Adwoa Ampah',
      type: 'candidate' as const,
      profession: 'Marketing Specialist',
      location: 'Accra',
      experience: '4 years',
      rating: 4.5,
      skills: ['Digital Marketing', 'Social Media', 'Content Creation', 'Analytics'],
      bio: 'Creative marketing professional with expertise in digital campaigns and brand development.',
      hasVideo: true,
      hasAudio: false,
      createdAt: '2024-01-07T10:00:00Z',
      updatedAt: '2024-01-07T10:00:00Z',
    },
    {
      id: '10',
      email: 'yaw.mensah@example.com',
      name: 'Yaw Mensah',
      type: 'candidate' as const,
      profession: 'Accountant',
      location: 'Kumasi',
      experience: '6 years',
      rating: 4.6,
      skills: ['Financial Reporting', 'QuickBooks', 'Tax Preparation', 'Auditing'],
      bio: 'Certified accountant with strong analytical skills and attention to detail.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2024-01-06T10:00:00Z',
      updatedAt: '2024-01-06T10:00:00Z',
    },
    {
      id: '11',
      email: 'efua.owusu@example.com',
      name: 'Efua Owusu',
      type: 'candidate' as const,
      profession: 'Nurse',
      location: 'Accra',
      experience: '5 years',
      rating: 4.8,
      skills: ['Patient Care', 'Medical Procedures', 'Health Assessment', 'Emergency Response'],
      bio: 'Compassionate registered nurse with experience in various healthcare settings.',
      hasVideo: true,
      hasAudio: true,
      createdAt: '2024-01-05T10:00:00Z',
      updatedAt: '2024-01-05T10:00:00Z',
    },
    {
      id: '12',
      email: 'kojo.adjei@example.com',
      name: 'Kojo Adjei',
      type: 'candidate' as const,
      profession: 'Plumber',
      location: 'Cape Coast',
      experience: '9 years',
      rating: 4.4,
      skills: ['Plumbing Installation', 'Pipe Repair', 'Water Systems', 'Customer Service'],
      bio: 'Experienced plumber with expertise in residential and commercial plumbing systems.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2024-01-04T10:00:00Z',
      updatedAt: '2024-01-04T10:00:00Z',
    },
    {
      id: '13',
      email: 'akua.sarpong@example.com',
      name: 'Akua Sarpong',
      type: 'candidate' as const,
      profession: 'Teacher',
      location: 'Kumasi',
      experience: '7 years',
      rating: 4.7,
      skills: ['Curriculum Development', 'Classroom Management', 'Student Assessment', 'Educational Technology'],
      bio: 'Dedicated educator passionate about inspiring students and fostering learning environments.',
      hasVideo: true,
      hasAudio: false,
      createdAt: '2024-01-03T10:00:00Z',
      updatedAt: '2024-01-03T10:00:00Z',
    },
    {
      id: '14',
      email: 'kwesi.boateng@example.com',
      name: 'Kwesi Boateng',
      type: 'candidate' as const,
      profession: 'Driver',
      location: 'Tamale',
      experience: '8 years',
      rating: 4.3,
      skills: ['Safe Driving', 'Route Planning', 'Vehicle Maintenance', 'Customer Service'],
      bio: 'Professional driver with excellent safety record and knowledge of local routes.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2024-01-02T10:00:00Z',
      updatedAt: '2024-01-02T10:00:00Z',
    },
    {
      id: '15',
      email: 'ama.konadu@example.com',
      name: 'Ama Konadu',
      type: 'candidate' as const,
      profession: 'Hair Stylist',
      location: 'Accra',
      experience: '6 years',
      rating: 4.6,
      skills: ['Hair Styling', 'Hair Coloring', 'Customer Service', 'Product Knowledge'],
      bio: 'Creative hair stylist with expertise in modern trends and traditional techniques.',
      hasVideo: true,
      hasAudio: false,
      createdAt: '2024-01-01T10:00:00Z',
      updatedAt: '2024-01-01T10:00:00Z',
    },
    {
      id: '16',
      email: 'kweku.ansah@example.com',
      name: 'Kweku Ansah',
      type: 'candidate' as const,
      profession: 'Security Guard',
      location: 'Takoradi',
      experience: '10 years',
      rating: 4.2,
      skills: ['Security Monitoring', 'Access Control', 'Emergency Response', 'Report Writing'],
      bio: 'Reliable security professional with experience in various security environments.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2023-12-31T10:00:00Z',
      updatedAt: '2023-12-31T10:00:00Z',
    },
    {
      id: '17',
      email: 'adjoa.agyemang@example.com',
      name: 'Adjoa Agyemang',
      type: 'candidate' as const,
      profession: 'Cleaner',
      location: 'Accra',
      experience: '4 years',
      rating: 4.1,
      skills: ['Cleaning Procedures', 'Equipment Operation', 'Time Management', 'Attention to Detail'],
      bio: 'Dedicated cleaning professional committed to maintaining high standards of cleanliness.',
      hasVideo: false,
      hasAudio: false,
      createdAt: '2023-12-30T10:00:00Z',
      updatedAt: '2023-12-30T10:00:00Z',
    },
    {
      id: '18',
      email: 'yaw.otoo@example.com',
      name: 'Yaw Otoo',
      type: 'candidate' as const,
      profession: 'Sales Representative',
      location: 'Kumasi',
      experience: '5 years',
      rating: 4.4,
      skills: ['Sales Techniques', 'Customer Relationship', 'Product Knowledge', 'Negotiation'],
      bio: 'Results-driven sales professional with a track record of exceeding targets.',
      hasVideo: true,
      hasAudio: true,
      createdAt: '2023-12-29T10:00:00Z',
      updatedAt: '2023-12-29T10:00:00Z',
    },
    {
      id: '19',
      email: 'efua.mensah@example.com',
      name: 'Efua Mensah',
      type: 'candidate' as const,
      profession: 'Administrative Assistant',
      location: 'Accra',
      experience: '3 years',
      rating: 4.3,
      skills: ['Office Management', 'Data Entry', 'Communication', 'Organization'],
      bio: 'Efficient administrative professional with strong organizational and communication skills.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2023-12-28T10:00:00Z',
      updatedAt: '2023-12-28T10:00:00Z',
    },
    {
      id: '20',
      email: 'kwame.owusu@example.com',
      name: 'Kwame Owusu',
      type: 'candidate' as const,
      profession: 'Delivery Driver',
      location: 'Cape Coast',
      experience: '6 years',
      rating: 4.0,
      skills: ['Safe Driving', 'Route Optimization', 'Customer Service', 'Time Management'],
      bio: 'Reliable delivery driver with excellent knowledge of local areas and customer service skills.',
      hasVideo: false,
      hasAudio: false,
      createdAt: '2023-12-27T10:00:00Z',
      updatedAt: '2023-12-27T10:00:00Z',
    },
    {
      id: '21',
      email: 'akwasi.frimpong@example.com',
      name: 'Akwasi Frimpong',
      type: 'candidate' as const,
      profession: 'Mobile App Developer',
      location: 'Accra',
      experience: '4 years',
      rating: 4.7,
      skills: ['React Native', 'Flutter', 'iOS Development', 'Android Development'],
      bio: 'Mobile app developer passionate about creating intuitive and performant applications.',
      hasVideo: true,
      hasAudio: true,
      createdAt: '2023-12-26T10:00:00Z',
      updatedAt: '2023-12-26T10:00:00Z',
    },
    {
      id: '22',
      email: 'serwaa.amponsah@example.com',
      name: 'Serwaa Amponsah',
      type: 'candidate' as const,
      profession: 'Customer Service Representative',
      location: 'Kumasi',
      experience: '3 years',
      rating: 4.3,
      skills: ['Customer Support', 'Communication', 'Problem Solving', 'CRM Systems'],
      bio: 'Dedicated customer service professional with excellent communication and problem-solving skills.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2023-12-25T10:00:00Z',
      updatedAt: '2023-12-25T10:00:00Z',
    },
    {
      id: '23',
      email: 'kofi.agyemang@example.com',
      name: 'Kofi Agyemang',
      type: 'candidate' as const,
      profession: 'Mechanic',
      location: 'Tamale',
      experience: '11 years',
      rating: 4.5,
      skills: ['Vehicle Repair', 'Engine Diagnostics', 'Auto Maintenance', 'Customer Service'],
      bio: 'Experienced automotive mechanic with expertise in various vehicle makes and models.',
      hasVideo: false,
      hasAudio: true,
      createdAt: '2023-12-24T10:00:00Z',
      updatedAt: '2023-12-24T10:00:00Z',
    },
    {
      id: '24',
      email: 'abena.otoo@example.com',
      name: 'Abena Otoo',
      type: 'candidate' as const,
      profession: 'Event Planner',
      location: 'Accra',
      experience: '5 years',
      rating: 4.6,
      skills: ['Event Coordination', 'Vendor Management', 'Budget Planning', 'Client Relations'],
      bio: 'Creative event planner with a track record of successful corporate and social events.',
      hasVideo: true,
      hasAudio: false,
      createdAt: '2023-12-23T10:00:00Z',
      updatedAt: '2023-12-23T10:00:00Z',
    },
    {
      id: '25',
      email: 'kwame.mensah@example.com',
      name: 'Kwame Mensah',
      type: 'candidate' as const,
      profession: 'Photographer',
      location: 'Cape Coast',
      experience: '7 years',
      rating: 4.8,
      skills: ['Portrait Photography', 'Event Photography', 'Photo Editing', 'Equipment Maintenance'],
      bio: 'Professional photographer specializing in portraits, events, and commercial photography.',
      hasVideo: true,
      hasAudio: true,
      createdAt: '2023-12-22T10:00:00Z',
      updatedAt: '2023-12-22T10:00:00Z',
    }
  ],
  companies: [
    {
      id: '1',
      email: 'hr@techflow.com',
      name: 'TechFlow Solutions',
      type: 'company' as const,
      companyName: 'TechFlow Solutions',
      industry: 'Technology',
      size: '50-200',
      location: 'Accra, Ghana',
      rating: 4.8,
      openPositions: 12,
      description: 'Leading AI and machine learning solutions provider',
      benefits: ['Remote Work', 'Health Insurance', '401k Match', 'Learning Budget'],
      culture: 'Innovation-driven culture with flexible work arrangements',
      hiringStat: '85% success rate',
      employees: 150,
      founded: 2018,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    {
      id: '2',
      email: 'careers@greentech.com',
      name: 'GreenTech Innovations',
      type: 'company' as const,
      companyName: 'GreenTech Innovations',
      industry: 'Environmental Technology',
      size: '20-50',
      location: 'Kumasi, Ghana',
      rating: 4.6,
      openPositions: 8,
      description: 'Sustainable technology solutions for a greener future',
      benefits: ['Health Insurance', 'Flexible Hours', 'Environmental Impact'],
      culture: 'Mission-driven team focused on sustainability',
      hiringStat: '90% success rate',
      employees: 35,
      founded: 2020,
      createdAt: '2024-01-14T10:00:00Z',
      updatedAt: '2024-01-14T10:00:00Z',
    },
    {
      id: '3',
      email: 'jobs@creativestudios.com',
      name: 'Creative Studios',
      type: 'company' as const,
      companyName: 'Creative Studios',
      industry: 'Design & Creative',
      size: '10-20',
      location: 'Accra, Ghana',
      rating: 4.7,
      openPositions: 5,
      description: 'Creative agency specializing in branding and digital design',
      benefits: ['Creative Freedom', 'Flexible Schedule', 'Portfolio Building'],
      culture: 'Creative and collaborative environment',
      hiringStat: '80% success rate',
      employees: 15,
      founded: 2019,
      createdAt: '2024-01-13T10:00:00Z',
      updatedAt: '2024-01-13T10:00:00Z',
    },
    {
      id: '4',
      email: 'hr@growthmarketing.com',
      name: 'Growth Marketing Pro',
      type: 'company' as const,
      companyName: 'Growth Marketing Pro',
      industry: 'Marketing & Advertising',
      size: '20-50',
      location: 'Accra, Ghana',
      rating: 4.5,
      openPositions: 6,
      description: 'Digital marketing agency focused on growth strategies',
      benefits: ['Performance Bonuses', 'Remote Work', 'Professional Development'],
      culture: 'Fast-paced, results-oriented environment',
      hiringStat: '75% success rate',
      employees: 28,
      founded: 2017,
      createdAt: '2024-01-12T10:00:00Z',
      updatedAt: '2024-01-12T10:00:00Z',
    },
    {
      id: '5',
      email: 'careers@financesolutions.com',
      name: 'Finance Solutions Ltd',
      type: 'company' as const,
      companyName: 'Finance Solutions Ltd',
      industry: 'Financial Services',
      size: '50-200',
      location: 'Kumasi, Ghana',
      rating: 4.4,
      openPositions: 10,
      description: 'Comprehensive financial services and consulting',
      benefits: ['Health Insurance', 'Annual Bonus', 'Professional Certification'],
      culture: 'Professional and growth-oriented environment',
      hiringStat: '82% success rate',
      employees: 120,
      founded: 2015,
      createdAt: '2024-01-11T10:00:00Z',
      updatedAt: '2024-01-11T10:00:00Z',
    },
    {
      id: '6',
      email: 'info@cleanpro.com',
      name: 'CleanPro Services',
      type: 'company' as const,
      companyName: 'CleanPro Services',
      industry: 'Facility Services',
      size: '100-500',
      location: 'Accra, Ghana',
      rating: 4.2,
      openPositions: 25,
      description: 'Professional cleaning and facility maintenance services',
      benefits: ['Health Insurance', 'Overtime Pay', 'Training Programs'],
      culture: 'Reliable and professional service culture',
      hiringStat: '88% success rate',
      employees: 250,
      founded: 2010,
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-10T10:00:00Z',
    },
    {
      id: '7',
      email: 'booking@musicentertainment.com',
      name: 'Music Entertainment Ltd',
      type: 'company' as const,
      companyName: 'Music Entertainment Ltd',
      industry: 'Entertainment',
      size: '10-20',
      location: 'Kumasi, Ghana',
      rating: 4.6,
      openPositions: 8,
      description: 'Live music and entertainment services for events',
      benefits: ['Performance Bonuses', 'Flexible Schedule', 'Creative Freedom'],
      culture: 'Artistic and performance-focused environment',
      hiringStat: '70% success rate',
      employees: 18,
      founded: 2016,
      createdAt: '2024-01-09T10:00:00Z',
      updatedAt: '2024-01-09T10:00:00Z',
    },
    {
      id: '8',
      email: 'info@danceacademy.com',
      name: 'Dance Academy',
      type: 'company' as const,
      companyName: 'Dance Academy',
      industry: 'Arts & Entertainment',
      size: '5-10',
      location: 'Accra, Ghana',
      rating: 4.8,
      openPositions: 4,
      description: 'Professional dance training and performance company',
      benefits: ['Training Opportunities', 'Performance Bonuses', 'Flexible Hours'],
      culture: 'Passionate about dance and artistic expression',
      hiringStat: '85% success rate',
      employees: 8,
      founded: 2018,
      createdAt: '2024-01-08T10:00:00Z',
      updatedAt: '2024-01-08T10:00:00Z',
    },
    {
      id: '9',
      email: 'hr@secureguard.com',
      name: 'SecureGuard Ltd',
      type: 'company' as const,
      companyName: 'SecureGuard Ltd',
      industry: 'Security Services',
      size: '100-500',
      location: 'Takoradi, Ghana',
      rating: 4.3,
      openPositions: 30,
      description: 'Professional security and protection services',
      benefits: ['Health Insurance', 'Night Shift Allowance', 'Training'],
      culture: 'Safety and professionalism focused',
      hiringStat: '92% success rate',
      employees: 300,
      founded: 2012,
      createdAt: '2024-01-07T10:00:00Z',
      updatedAt: '2024-01-07T10:00:00Z',
    },
    {
      id: '10',
      email: 'careers@safedrive.com',
      name: 'SafeDrive Transport',
      type: 'company' as const,
      companyName: 'SafeDrive Transport',
      industry: 'Transportation',
      size: '50-200',
      location: 'Tamale, Ghana',
      rating: 4.1,
      openPositions: 15,
      description: 'Reliable transportation and logistics services',
      benefits: ['Fuel Allowance', 'Health Insurance', 'Performance Bonuses'],
      culture: 'Safety and reliability focused',
      hiringStat: '78% success rate',
      employees: 85,
      founded: 2014,
      createdAt: '2024-01-06T10:00:00Z',
      updatedAt: '2024-01-06T10:00:00Z',
    },
    {
      id: '11',
      email: 'info@woodcraft.com',
      name: 'WoodCraft Solutions',
      type: 'company' as const,
      companyName: 'WoodCraft Solutions',
      industry: 'Manufacturing',
      size: '20-50',
      location: 'Cape Coast, Ghana',
      rating: 4.4,
      openPositions: 12,
      description: 'Custom furniture and woodworking solutions',
      benefits: ['Tool Allowance', 'Health Insurance', 'Overtime Pay'],
      culture: 'Craftsmanship and quality focused',
      hiringStat: '80% success rate',
      employees: 35,
      founded: 2011,
      createdAt: '2024-01-05T10:00:00Z',
      updatedAt: '2024-01-05T10:00:00Z',
    },
    {
      id: '12',
      email: 'service@powertech.com',
      name: 'PowerTech Electrical',
      type: 'company' as const,
      companyName: 'PowerTech Electrical',
      industry: 'Electrical Services',
      size: '20-50',
      location: 'Sunyani, Ghana',
      rating: 4.5,
      openPositions: 8,
      description: 'Professional electrical installation and maintenance',
      benefits: ['Health Insurance', 'Tool Allowance', 'Emergency Call Pay'],
      culture: 'Safety and technical excellence',
      hiringStat: '85% success rate',
      employees: 28,
      founded: 2013,
      createdAt: '2024-01-04T10:00:00Z',
      updatedAt: '2024-01-04T10:00:00Z',
    },
    {
      id: '13',
      email: 'info@flowfix.com',
      name: 'FlowFix Plumbing',
      type: 'company' as const,
      companyName: 'FlowFix Plumbing',
      industry: 'Plumbing Services',
      size: '10-20',
      location: 'Accra, Ghana',
      rating: 4.3,
      openPositions: 6,
      description: 'Professional plumbing and water system services',
      benefits: ['Health Insurance', 'Tool Allowance', 'Emergency Service Pay'],
      culture: 'Reliable and professional service',
      hiringStat: '82% success rate',
      employees: 15,
      founded: 2016,
      createdAt: '2024-01-03T10:00:00Z',
      updatedAt: '2024-01-03T10:00:00Z',
    },
    {
      id: '14',
      email: 'reservations@tasteofghana.com',
      name: 'Taste of Ghana Restaurant',
      type: 'company' as const,
      companyName: 'Taste of Ghana Restaurant',
      industry: 'Food & Beverage',
      size: '20-50',
      location: 'Kumasi, Ghana',
      rating: 4.7,
      openPositions: 10,
      description: 'Authentic Ghanaian cuisine and dining experience',
      benefits: ['Meal Allowance', 'Health Insurance', 'Performance Bonus'],
      culture: 'Passionate about food and hospitality',
      hiringStat: '88% success rate',
      employees: 32,
      founded: 2019,
      createdAt: '2024-01-02T10:00:00Z',
      updatedAt: '2024-01-02T10:00:00Z',
    },
    {
      id: '15',
      email: 'appointments@beautysalon.com',
      name: 'Beauty Salon Pro',
      type: 'company' as const,
      companyName: 'Beauty Salon Pro',
      industry: 'Beauty & Personal Care',
      size: '5-10',
      location: 'Accra, Ghana',
      rating: 4.6,
      openPositions: 5,
      description: 'Professional beauty and hair styling services',
      benefits: ['Commission', 'Flexible Hours', 'Product Discounts'],
      culture: 'Creative and customer-focused environment',
      hiringStat: '75% success rate',
      employees: 8,
      founded: 2017,
      createdAt: '2024-01-01T10:00:00Z',
      updatedAt: '2024-01-01T10:00:00Z',
    }
  ],
  jobs: [
    // White-collar jobs
    {
      id: 'job_1',
      title: 'Senior Software Engineer',
      companyId: '1',
      company: {
        id: '1',
        name: 'TechFlow Solutions',
        logo: '🚀'
      },
      location: 'Accra',
      type: 'full-time' as const,
      salary: { min: 15000, max: 22000, currency: 'GHS' },
      description: 'Build scalable web applications using modern technologies.',
      requirements: ['React', 'Node.js', 'TypeScript', '5+ years experience'],
      benefits: ['Health Insurance', 'Remote Work', 'Learning Budget'],
      postedAt: '2024-01-15T10:00:00Z',
      applications: 24
    },
    {
      id: 'job_16',
      title: 'Software Engineering Intern',
      companyId: '1',
      company: {
        id: '1',
        name: 'TechFlow Solutions',
        logo: '🚀'
      },
      location: 'Accra',
      type: 'internship' as const,
      salary: { min: 3000, max: 5000, currency: 'GHS' },
      description: 'Learn software development through hands-on experience with real projects.',
      requirements: ['Basic programming knowledge', 'Currently enrolled in Computer Science', 'Eager to learn'],
      benefits: ['Mentorship', 'Certificate', 'Potential full-time offer'],
      postedAt: '2024-01-20T10:00:00Z',
      applications: 45
    },
    {
      id: 'job_17',
      title: 'Marketing Intern',
      companyId: '1',
      company: {
        id: '1',
        name: 'Growth Marketing Pro',
        logo: '📈'
      },
      location: 'Kumasi',
      type: 'internship' as const,
      salary: { min: 2000, max: 3500, currency: 'GHS' },
      description: 'Gain practical marketing experience in a fast-paced environment.',
      requirements: ['Marketing student', 'Social media savvy', 'Creative thinking'],
      benefits: ['Portfolio building', 'Networking opportunities', 'Stipend'],
      postedAt: '2024-01-19T10:00:00Z',
      applications: 38
    },
    {
      id: 'job_18',
      title: 'Data Science Intern',
      companyId: '1',
      company: {
        id: '1',
        name: 'GreenTech Innovations',
        logo: '🌱'
      },
      location: 'Accra',
      type: 'internship' as const,
      salary: { min: 2500, max: 4000, currency: 'GHS' },
      description: 'Work with real data sets and learn advanced analytics techniques.',
      requirements: ['Statistics/Mathematics background', 'Python basics', 'Analytical mindset'],
      benefits: ['Real project experience', 'Data science certification', 'Career guidance'],
      postedAt: '2024-01-18T10:00:00Z',
      applications: 52
    },
    {
      id: 'job_19',
      title: 'Graphic Design Intern',
      companyId: '1',
      company: {
        id: '1',
        name: 'Creative Studios',
        logo: '🎨'
      },
      location: 'Accra',
      type: 'internship' as const,
      salary: { min: 1800, max: 3000, currency: 'GHS' },
      description: 'Create stunning visual designs and build your portfolio.',
      requirements: ['Design student', 'Adobe Creative Suite basics', 'Creative portfolio'],
      benefits: ['Portfolio development', 'Industry exposure', 'Creative freedom'],
      postedAt: '2024-01-17T10:00:00Z',
      applications: 41
    },
    {
      id: 'job_20',
      title: 'Business Development Intern',
      companyId: '1',
      company: {
        id: '1',
        name: 'Finance Solutions Ltd',
        logo: '💰'
      },
      location: 'Kumasi',
      type: 'internship' as const,
      salary: { min: 2200, max: 3500, currency: 'GHS' },
      description: 'Learn business strategy and client relationship management.',
      requirements: ['Business/Finance student', 'Strong communication skills', 'Sales interest'],
      benefits: ['Business acumen', 'Client exposure', 'Performance bonuses'],
      postedAt: '2024-01-16T10:00:00Z',
      applications: 33
    },
    {
      id: 'job_2',
      title: 'Data Analyst',
      companyId: '1',
      company: {
        id: '1',
        name: 'GreenTech Innovations',
        logo: '🌱'
      },
      location: 'Kumasi',
      type: 'full-time' as const,
      salary: { min: 12000, max: 18000, currency: 'GHS' },
      description: 'Analyze data to drive business decisions and insights.',
      requirements: ['Excel', 'SQL', 'Python', '3+ years experience'],
      benefits: ['Flexible Hours', 'Health Insurance'],
      postedAt: '2024-01-14T10:00:00Z',
      applications: 18
    },
    {
      id: 'job_3',
      title: 'Graphic Designer',
      companyId: '1',
      company: {
        id: '1',
        name: 'Creative Studios',
        logo: '🎨'
      },
      location: 'Accra',
      type: 'contract' as const,
      salary: { min: 8000, max: 12000, currency: 'GHS' },
      description: 'Create stunning visual designs for marketing campaigns.',
      requirements: ['Adobe Creative Suite', 'Figma', 'Portfolio', '2+ years experience'],
      benefits: ['Flexible Schedule', 'Creative Freedom'],
      postedAt: '2024-01-13T10:00:00Z',
      applications: 12
    },
    {
      id: 'job_4',
      title: 'Marketing Manager',
      companyId: '1',
      company: {
        id: '1',
        name: 'Growth Marketing Pro',
        logo: '📈'
      },
      location: 'Accra',
      type: 'full-time' as const,
      salary: { min: 18000, max: 25000, currency: 'GHS' },
      description: 'Lead marketing strategies and campaigns for digital growth.',
      requirements: ['Digital Marketing', 'Analytics', 'Team Leadership', '5+ years experience'],
      benefits: ['Performance Bonus', 'Health Insurance', 'Professional Development'],
      postedAt: '2024-01-12T10:00:00Z',
      applications: 15
    },
    {
      id: 'job_5',
      title: 'Accountant',
      companyId: '1',
      company: {
        id: '1',
        name: 'Finance Solutions Ltd',
        logo: '💰'
      },
      location: 'Kumasi',
      type: 'full-time' as const,
      salary: { min: 10000, max: 15000, currency: 'GHS' },
      description: 'Manage financial records and prepare financial reports.',
      requirements: ['Accounting Degree', 'QuickBooks', 'Excel', '3+ years experience'],
      benefits: ['Health Insurance', 'Annual Bonus', 'Professional Certification'],
      postedAt: '2024-01-11T10:00:00Z',
      applications: 22
    },
    // Blue-collar jobs
    {
      id: 'job_6',
      title: 'Professional Cleaner',
      companyId: '1',
      company: {
        id: '1',
        name: 'CleanPro Services',
        logo: '🧹'
      },
      location: 'Accra',
      type: 'full-time' as const,
      salary: { min: 2000, max: 3500, currency: 'GHS' },
      description: 'Maintain cleanliness in office buildings and residential areas.',
      requirements: ['Attention to detail', 'Physical stamina', 'Reliable transportation'],
      benefits: ['Health Insurance', 'Overtime Pay'],
      postedAt: '2024-01-12T10:00:00Z',
      applications: 45
    },
    {
      id: 'job_7',
      title: 'Professional Singer',
      companyId: '1',
      company: {
        id: '1',
        name: 'Music Entertainment Ltd',
        logo: '🎤'
      },
      location: 'Kumasi',
      type: 'part-time' as const,
      salary: { min: 3000, max: 8000, currency: 'GHS' },
      description: 'Perform at events, weddings, and entertainment venues.',
      requirements: ['Vocal talent', 'Performance experience', 'Professional attitude'],
      benefits: ['Flexible Schedule', 'Performance Bonuses'],
      postedAt: '2024-01-11T10:00:00Z',
      applications: 32
    },
    {
      id: 'job_8',
      title: 'Professional Dancer',
      companyId: '1',
      company: {
        id: '1',
        name: 'Dance Academy',
        logo: '💃'
      },
      location: 'Accra',
      type: 'contract' as const,
      salary: { min: 2500, max: 6000, currency: 'GHS' },
      description: 'Perform traditional and modern dance routines at events.',
      requirements: ['Dance training', 'Performance experience', 'Physical fitness'],
      benefits: ['Training Opportunities', 'Performance Bonuses'],
      postedAt: '2024-01-10T10:00:00Z',
      applications: 28
    },
    {
      id: 'job_9',
      title: 'Security Guard',
      companyId: '1',
      company: {
        id: '1',
        name: 'SecureGuard Ltd',
        logo: '🛡️'
      },
      location: 'Takoradi',
      type: 'full-time' as const,
      salary: { min: 1800, max: 2800, currency: 'GHS' },
      description: 'Ensure safety and security of premises and personnel.',
      requirements: ['Security training', 'Physical fitness', 'Alertness'],
      benefits: ['Health Insurance', 'Night Shift Allowance'],
      postedAt: '2024-01-09T10:00:00Z',
      applications: 38
    },
    {
      id: 'job_10',
      title: 'Driver',
      companyId: '1',
      company: {
        id: '1',
        name: 'SafeDrive Transport',
        logo: '🚗'
      },
      location: 'Tamale',
      type: 'full-time' as const,
      salary: { min: 2200, max: 3500, currency: 'GHS' },
      description: 'Provide safe and reliable transportation services.',
      requirements: ['Valid driver\'s license', 'Clean driving record', 'Customer service'],
      benefits: ['Fuel Allowance', 'Health Insurance'],
      postedAt: '2024-01-08T10:00:00Z',
      applications: 42
    },
    {
      id: 'job_11',
      title: 'Carpenter',
      companyId: '1',
      company: {
        id: '1',
        name: 'WoodCraft Solutions',
        logo: '🔨'
      },
      location: 'Cape Coast',
      type: 'full-time' as const,
      salary: { min: 3000, max: 5000, currency: 'GHS' },
      description: 'Build and repair wooden structures and furniture.',
      requirements: ['Carpentry skills', 'Tools knowledge', 'Physical strength'],
      benefits: ['Tool Allowance', 'Health Insurance', 'Overtime Pay'],
      postedAt: '2024-01-07T10:00:00Z',
      applications: 25
    },
    {
      id: 'job_12',
      title: 'Electrician',
      companyId: '1',
      company: {
        id: '1',
        name: 'PowerTech Electrical',
        logo: '⚡'
      },
      location: 'Sunyani',
      type: 'full-time' as const,
      salary: { min: 3500, max: 6000, currency: 'GHS' },
      description: 'Install and maintain electrical systems and equipment.',
      requirements: ['Electrical certification', 'Safety training', 'Problem-solving skills'],
      benefits: ['Health Insurance', 'Tool Allowance', 'Emergency Call Pay'],
      postedAt: '2024-01-06T10:00:00Z',
      applications: 19
    },
    {
      id: 'job_13',
      title: 'Plumber',
      companyId: '1',
      company: {
        id: '1',
        name: 'FlowFix Plumbing',
        logo: '🔧'
      },
      location: 'Accra',
      type: 'full-time' as const,
      salary: { min: 2800, max: 4500, currency: 'GHS' },
      description: 'Install and repair plumbing systems and fixtures.',
      requirements: ['Plumbing certification', 'Physical fitness', 'Customer service'],
      benefits: ['Health Insurance', 'Tool Allowance', 'Emergency Service Pay'],
      postedAt: '2024-01-05T10:00:00Z',
      applications: 31
    },
    {
      id: 'job_14',
      title: 'Chef',
      companyId: '1',
      company: {
        id: '1',
        name: 'Taste of Ghana Restaurant',
        logo: '👨‍🍳'
      },
      location: 'Kumasi',
      type: 'full-time' as const,
      salary: { min: 4000, max: 7000, currency: 'GHS' },
      description: 'Prepare delicious meals and manage kitchen operations.',
      requirements: ['Culinary training', 'Food safety knowledge', 'Creativity'],
      benefits: ['Meal Allowance', 'Health Insurance', 'Performance Bonus'],
      postedAt: '2024-01-04T10:00:00Z',
      applications: 35
    },
    {
      id: 'job_15',
      title: 'Hair Stylist',
      companyId: '1',
      company: {
        id: '1',
        name: 'Beauty Salon Pro',
        logo: '💇‍♀️'
      },
      location: 'Accra',
      type: 'part-time' as const,
      salary: { min: 2000, max: 4000, currency: 'GHS' },
      description: 'Provide hair styling and beauty services to clients.',
      requirements: ['Hair styling skills', 'Customer service', 'Creativity'],
      benefits: ['Commission', 'Flexible Hours', 'Product Discounts'],
      postedAt: '2024-01-03T10:00:00Z',
      applications: 27
    }
  ],
  applications: [
    {
      id: 'app_1',
      jobId: 'job_1',
      candidateId: '1',
      candidate: {
        id: '1',
        name: 'Sarah Johnson',
        profession: 'Full Stack Developer',
        rating: 4.9
      },
      status: 'pending' as const,
      appliedAt: '2024-01-15T10:00:00Z',
      coverLetter: 'I am excited to apply for this position...',
      resume: 'resume_sarah.pdf'
    },
    {
      id: 'app_2',
      jobId: 'job_2',
      candidateId: '2',
      candidate: {
        id: '2',
        name: 'Michael Chen',
        profession: 'Data Scientist',
        rating: 4.8
      },
      status: 'reviewed' as const,
      appliedAt: '2024-01-14T15:30:00Z',
      coverLetter: 'I have extensive experience in data analysis...',
      resume: 'resume_michael.pdf'
    },
    {
      id: 'app_3',
      jobId: 'job_3',
      candidateId: '3',
      candidate: {
        id: '3',
        name: 'Emma Rodriguez',
        profession: 'UX/UI Designer',
        rating: 4.9
      },
      status: 'interviewed' as const,
      appliedAt: '2024-01-13T09:15:00Z',
      coverLetter: 'I am passionate about creating user-centered designs...',
      resume: 'resume_emma.pdf'
    },
    {
      id: 'app_4',
      jobId: 'job_7',
      candidateId: '4',
      candidate: {
        id: '4',
        name: 'David Owusu',
        profession: 'Professional Singer',
        rating: 4.7
      },
      status: 'pending' as const,
      appliedAt: '2024-01-12T14:20:00Z',
      coverLetter: 'I have been performing professionally for 8 years...',
      resume: 'resume_david.pdf'
    },
    {
      id: 'app_5',
      jobId: 'job_8',
      candidateId: '5',
      candidate: {
        id: '5',
        name: 'Grace Mensah',
        profession: 'Professional Dancer',
        rating: 4.8
      },
      status: 'reviewed' as const,
      appliedAt: '2024-01-11T11:45:00Z',
      coverLetter: 'I specialize in traditional Ghanaian dance forms...',
      resume: 'resume_grace.pdf'
    },
    {
      id: 'app_6',
      jobId: 'job_11',
      candidateId: '6',
      candidate: {
        id: '6',
        name: 'Kwame Adjei',
        profession: 'Carpenter',
        rating: 4.6
      },
      status: 'offered' as const,
      appliedAt: '2024-01-10T16:30:00Z',
      coverLetter: 'I have 10 years of experience in woodworking...',
      resume: 'resume_kwame.pdf'
    },
    {
      id: 'app_7',
      jobId: 'job_14',
      candidateId: '7',
      candidate: {
        id: '7',
        name: 'Abena Boateng',
        profession: 'Chef',
        rating: 4.9
      },
      status: 'interviewed' as const,
      appliedAt: '2024-01-09T13:15:00Z',
      coverLetter: 'I am passionate about Ghanaian cuisine...',
      resume: 'resume_abena.pdf'
    },
    {
      id: 'app_8',
      jobId: 'job_12',
      candidateId: '8',
      candidate: {
        id: '8',
        name: 'Kofi Asante',
        profession: 'Electrician',
        rating: 4.7
      },
      status: 'pending' as const,
      appliedAt: '2024-01-08T10:45:00Z',
      coverLetter: 'I am a certified electrician with 12 years experience...',
      resume: 'resume_kofi.pdf'
    }
  ]
}; 