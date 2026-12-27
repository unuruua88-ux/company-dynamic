import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/page-shell';
import { Button } from '@/components/ui/button';
import { supabasePublic } from '@/lib/supabase/public';
import { Service } from '@/lib/types';

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const { data, error } = await supabasePublic
    .from('services')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) notFound();
  const service = data as Service;

  return (
    <PageShell title={service.title}>
      <div className="max-w-3xl mx-auto space-y-8">
        {service.cover_image_url && (
          <img src={service.cover_image_url} alt={service.title} className="w-full max-h-[500px] rounded-lg object-cover" />
        )}
        <p className="whitespace-pre-line text-lg text-gray-700">{service.description}</p>
        <Button asChild size="lg">
          <Link href="/contact">Get Free Quote</Link>
        </Button>
        <div>
          <Link href="/services" className="text-blue-600 hover:underline">← All services</Link>
        </div>
      </div>
    </PageShell>
  );
}
