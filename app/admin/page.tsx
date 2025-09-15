'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, FileText, Briefcase, Users, Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import AdminLayout from '@/components/admin/admin-layout';

interface DashboardStats {
  services: number;
  projects: number;
  news: number;
  careers: number;
  applications: number;
  inquiries: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    services: 0,
    projects: 0,
    news: 0,
    careers: 0,
    applications: 0,
    inquiries: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [servicesRes, projectsRes, newsRes, careersRes, applicationsRes, inquiriesRes] = await Promise.all([
        supabase.from('services').select('id', { count: 'exact' }),
        supabase.from('projects').select('id', { count: 'exact' }),
        supabase.from('news_posts').select('id', { count: 'exact' }),
        supabase.from('careers').select('id', { count: 'exact' }),
        supabase.from('applications').select('id', { count: 'exact' }),
        supabase.from('inquiries').select('id', { count: 'exact' }),
      ]);

      setStats({
        services: servicesRes.count || 0,
        projects: projectsRes.count || 0,
        news: newsRes.count || 0,
        careers: careersRes.count || 0,
        applications: applicationsRes.count || 0,
        inquiries: inquiriesRes.count || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const quickActions = [
    {
      title: 'Services',
      description: 'Manage company services',
      icon: Building2,
      href: '/admin/services',
      count: stats.services,
    },
    {
      title: 'Projects',
      description: 'Manage project portfolio',
      icon: FileText,
      href: '/admin/projects',
      count: stats.projects,
    },
    {
      title: 'News & Blog',
      description: 'Manage news articles',
      icon: FileText,
      href: '/admin/news',
      count: stats.news,
    },
    {
      title: 'Careers',
      description: 'Manage job openings',
      icon: Briefcase,
      href: '/admin/careers',
      count: stats.careers,
    },
    {
      title: 'Applications',
      description: 'View job applications',
      icon: Users,
      href: '/admin/applications',
      count: stats.applications,
    },
    {
      title: 'Inquiries',
      description: 'View contact inquiries',
      icon: Mail,
      href: '/admin/inquiries',
      count: stats.inquiries,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome to your admin dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <Link href={action.href}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{action.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{action.count}</div>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </CardContent>
                </Link>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates across your site</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">New inquiry received</span>
                  <span className="text-xs text-gray-500 ml-auto">2h ago</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Project updated</span>
                  <span className="text-xs text-gray-500 ml-auto">4h ago</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">New job application</span>
                  <span className="text-xs text-gray-500 ml-auto">6h ago</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/services/new">+ Add New Service</Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/projects/new">+ Add New Project</Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/news/new">+ Create News Post</Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/careers/new">+ Post Job Opening</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}