const API_BASE_URL = 'http://localhost:8000';

export interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string;
  salary: string;
  created_at: string;
  updated_at?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  gradient: string;
  created_at: string;
  updated_at?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  created_at: string;
  updated_at?: string;
}

export interface Hero {
  id: number;
  title: string;
  subtitle: string;
  primary_button: string;
  secondary_button: string;
  updated_at?: string;
}

export interface About {
  id: number;
  story: string;
  mission: string;
  vision: string;
  values: Record<string, { title: string; description: string; detail: string }>;
  stats: Record<string, number>;
  updated_at?: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  color: string;
  details: string;
  created_at: string;
  updated_at?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  position: string;
  content: string;
  avatar: string;
  created_at: string;
  updated_at?: string;
}

export interface Contact {
  id: number;
  emails: string[];
  phones: string[];
  address: Record<string, string>;
  social_links: Record<string, string>;
  updated_at?: string;
}

// Jobs API
export const jobsApi = {
  async getAll(): Promise<Job[]> {
    const response = await fetch(`${API_BASE_URL}/jobs`);
    return response.json();
  },

  async getById(id: number): Promise<Job> {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}`);
    return response.json();
  },

  async create(data: Omit<Job, 'id' | 'created_at' | 'updated_at'>): Promise<Job> {
    const response = await fetch(`${API_BASE_URL}/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async update(id: number, data: Omit<Job, 'id' | 'created_at' | 'updated_at'>): Promise<Job> {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/jobs/${id}`, { method: 'DELETE' });
  },
};

// Projects API
export const projectsApi = {
  async getAll(): Promise<Project[]> {
    const response = await fetch(`${API_BASE_URL}/projects`);
    return response.json();
  },

  async create(data: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async update(id: number, data: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/projects/${id}`, { method: 'DELETE' });
  },
};

// Team API
export const teamApi = {
  async getAll(): Promise<TeamMember[]> {
    const response = await fetch(`${API_BASE_URL}/team`);
    return response.json();
  },

  async create(data: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>): Promise<TeamMember> {
    const response = await fetch(`${API_BASE_URL}/team`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async update(id: number, data: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>): Promise<TeamMember> {
    const response = await fetch(`${API_BASE_URL}/team/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/team/${id}`, { method: 'DELETE' });
  },
};

// Hero API
export const heroApi = {
  async get(): Promise<Hero> {
    const response = await fetch(`${API_BASE_URL}/hero`);
    return response.json();
  },

  async update(data: Omit<Hero, 'id' | 'updated_at'>): Promise<Hero> {
    const response = await fetch(`${API_BASE_URL}/hero`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// About API
export const aboutApi = {
  async get(): Promise<About> {
    const response = await fetch(`${API_BASE_URL}/about`);
    return response.json();
  },

  async update(data: Omit<About, 'id' | 'updated_at'>): Promise<About> {
    const response = await fetch(`${API_BASE_URL}/about`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// Services API
export const servicesApi = {
  async getAll(): Promise<Service[]> {
    const response = await fetch(`${API_BASE_URL}/services`);
    return response.json();
  },

  async create(data: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Promise<Service> {
    const response = await fetch(`${API_BASE_URL}/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async update(id: number, data: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Promise<Service> {
    const response = await fetch(`${API_BASE_URL}/services/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/services/${id}`, { method: 'DELETE' });
  },
};

// Testimonials API
export const testimonialsApi = {
  async getAll(): Promise<Testimonial[]> {
    const response = await fetch(`${API_BASE_URL}/testimonials`);
    return response.json();
  },

  async create(data: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>): Promise<Testimonial> {
    const response = await fetch(`${API_BASE_URL}/testimonials`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async update(id: number, data: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>): Promise<Testimonial> {
    const response = await fetch(`${API_BASE_URL}/testimonials/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/testimonials/${id}`, { method: 'DELETE' });
  },
};

// Contact API
export const contactApi = {
  async get(): Promise<Contact> {
    const response = await fetch(`${API_BASE_URL}/contact`);
    return response.json();
  },

  async update(data: Omit<Contact, 'id' | 'updated_at'>): Promise<Contact> {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};