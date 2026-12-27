import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/page-shell';
import { supabasePublic } from '@/lib/supabase/public';
import { Career } from '@/lib/types';
import ApplyForm from './apply-form';

export default async function CareerPage({ params }: { params: { id: string } }) {
  const { data, error } = await supabasePublic
    .from('careers')
    .select('*')
    .eq('id', params.id)
    .eq('is_open', true)
    .maybeSingle();
  // 22P02: the id in the URL is not a valid UUID.
  if (error && error.code !== '22P02') throw new Error(error.message);
  if (!data) notFound();
  const job = data as Career;

  return (
    <PageShell title={job.title} subtitle={`${job.location} • ${job.employment_type}`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">About the job</h2>
          <p className="whitespace-pre-line text-gray-700">{job.description}</p>
          <Link href="/careers" className="inline-block text-blue-600 hover:underline">← All positions</Link>
        </div>
        <ApplyForm careerId={job.id} />
      </div>
    </PageShell>
  );
}
