'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, FileText, Briefcase, Users, Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { formatDate } from '@/lib/format';
import AdminLayout from '@/components/admin/admin-layout';

interface DashboardStats {
  services: number;
  projects: number;
  news: number;
  careers: number;
  applications: number;
  inquiries: number;
}

interface Activity {
  id: string;
  text: string;
  at: string;
  href: string;
  color: string;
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

  const [activity, setActivity] = useState<Activity[]>([]);

  useEffect(() => {
    loadStats();
    loadActivity();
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

  const loadActivity = async () => {
    const [inquiries, applications, projects, news] = await Promise.all([
      supabase.from('inquiries').select('id, name, created_at').order('created_at', { ascending: false }).limit(5),
      supabase.from('applications').select('id, name, created_at').order('created_at', { ascending: false }).limit(5),
      supabase.from('projects').select('id, title, updated_at').order('updated_at', { ascending: false }).limit(5),
      supabase.from('news_posts').select('id, title, updated_at').order('updated_at', { ascending: false }).limit(5),
    ]);

    const items: Activity[] = [
      ...(inquiries.data ?? []).map((row) => ({
        id: row.id, text: `Inquiry from ${row.name}`, at: row.created_at, href: '/admin/inquiries', color: 'bg-green-500',
      })),
      ...(applications.data ?? []).map((row) => ({
        id: row.id, text: `Application from ${row.name}`, at: row.created_at, href: '/admin/applications', color: 'bg-yellow-500',
      })),
      ...(projects.data ?? []).map((row) => ({
        id: row.id, text: `Project updated: ${row.title}`, at: row.updated_at, href: '/admin/projects', color: 'bg-blue-500',
      })),
      ...(news.data ?? []).map((row) => ({
        id: row.id, text: `News updated: ${row.title}`, at: row.updated_at, href: '/admin/news', color: 'bg-purple-500',
      })),
    ];
    setActivity(items.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 5));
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
                {activity.length === 0 && <p className="text-sm text-gray-500">No activity yet.</p>}
                {activity.map((item) => (
                  <Link key={item.id} href={item.href} className="flex items-center space-x-2 hover:underline">
                    <div className={`w-2 h-2 flex-shrink-0 rounded-full ${item.color}`}></div>
                    <span className="text-sm truncate">{item.text}</span>
                    <span className="text-xs text-gray-500 ml-auto whitespace-nowrap">{formatDate(item.at)}</span>
                  </Link>
                ))}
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
                <Link href="/admin/services?new=1">+ Add New Service</Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/projects?new=1">+ Add New Project</Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/news?new=1">+ Create News Post</Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/admin/careers?new=1">+ Post Job Opening</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}