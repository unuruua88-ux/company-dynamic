/*
  # Corporate Website Initial Schema

  1. New Tables
    - `services` - Company services with descriptions
    - `projects` - Client projects portfolio  
    - `project_images` - Image gallery for projects
    - `news_posts` - Blog/news articles
    - `careers` - Job openings
    - `applications` - Job applications
    - `inquiries` - Contact form submissions
    - `team_members` - Team member profiles
    - `settings` - Site configuration
    - `roles` - User role management

  2. Storage
    - Create public bucket for file uploads

  3. Security
    - Enable RLS on all tables
    - Public read access for published content
    - Admin/editor access for content management
    - Public insert for applications and inquiries
*/

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  cover_image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Projects table  
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  client text,
  location text,
  start_date date,
  end_date date,
  description text NOT NULL,
  cover_image_url text,
  status text DEFAULT 'completed' CHECK (status IN ('active', 'completed', 'pending')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Project images table
CREATE TABLE IF NOT EXISTS project_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  alt text DEFAULT ''
);

-- News posts table
CREATE TABLE IF NOT EXISTS news_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  cover_image_url text,
  published_at timestamptz DEFAULT now(),
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Careers table
CREATE TABLE IF NOT EXISTS careers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location text NOT NULL,
  employment_type text DEFAULT 'full-time' CHECK (employment_type IN ('full-time', 'part-time', 'contract', 'internship')),
  description text NOT NULL,
  is_open boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  career_id uuid REFERENCES careers(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  cv_url text,
  message text,
  created_at timestamptz DEFAULT now()
);

-- Inquiries table  
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Team members table
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  photo_url text,
  bio text DEFAULT '',
  sort_order integer DEFAULT 0
);

-- Settings table
CREATE TABLE IF NOT EXISTS settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_name text DEFAULT 'Your Company',
  logo_url text,
  primary_color text DEFAULT '#2563eb',
  languages jsonb DEFAULT '["en"]'::jsonb
);

-- Roles table
CREATE TABLE IF NOT EXISTS roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  role_name text NOT NULL CHECK (role_name IN ('admin', 'editor', 'viewer')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, role_name)
);

-- Enable RLS
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read services" ON services FOR SELECT TO public USING (true);
CREATE POLICY "Public can read projects" ON projects FOR SELECT TO public USING (true);
CREATE POLICY "Public can read project images" ON project_images FOR SELECT TO public USING (true);
CREATE POLICY "Public can read published news" ON news_posts FOR SELECT TO public USING (is_published = true);
CREATE POLICY "Public can read open careers" ON careers FOR SELECT TO public USING (is_open = true);
CREATE POLICY "Public can read team members" ON team_members FOR SELECT TO public USING (true);
CREATE POLICY "Public can read settings" ON settings FOR SELECT TO public USING (true);

-- Admin/Editor policies for content management
CREATE POLICY "Admin/Editor can manage services" ON services 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin/Editor can manage projects" ON projects 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin/Editor can manage project images" ON project_images 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin/Editor can manage news" ON news_posts 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin/Editor can manage careers" ON careers 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin/Editor can manage team" ON team_members 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin can manage settings" ON settings 
  FOR ALL TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name = 'admin'))
  WITH CHECK (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name = 'admin'));

-- Public insert policies for forms
CREATE POLICY "Anyone can submit applications" ON applications FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Anyone can submit inquiries" ON inquiries FOR INSERT TO public WITH CHECK (true);

-- Admin/Editor read policies for applications and inquiries
CREATE POLICY "Admin/Editor can read applications" ON applications 
  FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

CREATE POLICY "Admin/Editor can read inquiries" ON inquiries 
  FOR SELECT TO authenticated 
  USING (EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor')));

-- Roles management (admin only)
-- A policy on roles must not query roles directly (infinite recursion),
-- so the admin check goes through a SECURITY DEFINER function.
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
  AS $$ SELECT EXISTS (SELECT 1 FROM public.roles WHERE user_id = auth.uid() AND role_name = 'admin') $$;

CREATE POLICY "Users can read own role" ON roles
  FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE POLICY "Admin can manage roles" ON roles
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Insert default settings
INSERT INTO settings (site_name, primary_color) VALUES ('Your Company', '#2563eb') ON CONFLICT DO NOTHING;

-- Create storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('public', 'public', true) ON CONFLICT DO NOTHING;

-- Storage policies
CREATE POLICY "Anyone can view public files" ON storage.objects FOR SELECT TO public USING (bucket_id = 'public');
CREATE POLICY "Admin/Editor can upload files" ON storage.objects 
  FOR INSERT TO authenticated 
  WITH CHECK (
    bucket_id = 'public' AND 
    EXISTS (SELECT 1 FROM roles WHERE roles.user_id = auth.uid() AND roles.role_name IN ('admin', 'editor'))
  );