import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/page-shell';
import { formatDate } from '@/lib/format';
import { supabasePublic } from '@/lib/supabase/public';
import { Project, ProjectImage } from '@/lib/types';

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const { data, error } = await supabasePublic
    .from('projects')
    .select('*, project_images(*)')
    .eq('slug', params.slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) notFound();
  const project = data as Project & { project_images: ProjectImage[] };

  const facts = [
    ['Client', project.client],
    ['Location', project.location],
    ['Status', project.status],
    ['Start date', formatDate(project.start_date)],
    ['End date', formatDate(project.end_date)],
  ].filter(([, value]) => value);

  return (
    <PageShell title={project.title} subtitle={project.location}>
      <div className="max-w-4xl mx-auto space-y-8">
        {project.cover_image_url && (
          <img src={project.cover_image_url} alt={project.title} className="w-full max-h-[500px] rounded-lg object-cover" />
        )}
        <dl className="grid grid-cols-2 md:grid-cols-3 gap-4 rounded-lg bg-gray-50 p-6">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="whitespace-pre-line text-lg text-gray-700">{project.description}</p>
        {project.project_images.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.project_images.map((image) => (
                <a key={image.id} href={image.image_url} target="_blank" rel="noopener noreferrer">
                  <img src={image.image_url} alt={image.alt} className="h-48 w-full rounded-lg object-cover" />
                </a>
              ))}
            </div>
          </div>
        )}
        <Link href="/projects" className="inline-block text-blue-600 hover:underline">← All projects</Link>
      </div>
    </PageShell>
  );
}
