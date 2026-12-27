import Link from 'next/link';
import PageShell from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabasePublic } from '@/lib/supabase/public';
import { Career } from '@/lib/types';

export default async function CareersPage() {
  const { data, error } = await supabasePublic
    .from('careers')
    .select('*')
    .eq('is_open', true)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  const jobs = data as Career[];

  return (
    <PageShell title="Careers" subtitle="Join our team">
      {jobs.length === 0 ? (
        <p className="text-center text-gray-600">There are no open positions right now.</p>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {jobs.map((job) => (
            <Card key={job.id}>
              <CardHeader>
                <CardTitle className="text-xl">{job.title}</CardTitle>
                <CardDescription>
                  {job.location} • {job.employment_type}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 line-clamp-3">{job.description}</p>
                <Button asChild>
                  <Link href={`/careers/${job.id}`}>View and apply</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageShell>
  );
}
