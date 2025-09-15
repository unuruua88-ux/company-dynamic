export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  cover_image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  client?: string;
  location?: string;
  start_date?: string;
  end_date?: string;
  description: string;
  cover_image_url?: string;
  status: 'active' | 'completed' | 'pending';
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  alt: string;
}

export interface NewsPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url?: string;
  published_at: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Career {
  id: string;
  title: string;
  location: string;
  employment_type: 'full-time' | 'part-time' | 'contract' | 'internship';
  description: string;
  is_open: boolean;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  career_id: string;
  name: string;
  email: string;
  phone?: string;
  cv_url?: string;
  message?: string;
  created_at: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo_url?: string;
  bio: string;
  sort_order: number;
}

export interface Settings {
  id: string;
  site_name: string;
  logo_url?: string;
  primary_color: string;
  languages: string[];
}

export interface Role {
  id: string;
  user_id: string;
  role_name: 'admin' | 'editor' | 'viewer';
  created_at: string;
}