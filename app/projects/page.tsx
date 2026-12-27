import ContentCard from '@/components/layout/content-card';
import PageShell from '@/components/layout/page-shell';
import { supabasePublic } from '@/lib/supabase/public';
import { Project } from '@/lib/types';

export default async function ProjectsPage() {
  const { data, error } = await supabasePublic
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  const projects = data as Project[];

  return (
    <PageShell title="Our Projects" subtitle="Explore the work we are proud of">
      {projects.length === 0 ? (
        <p className="text-center text-gray-600">Projects will be added soon.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ContentCard
              key={project.id}
              href={`/projects/${project.slug}`}
              title={project.title}
              meta={[project.status, project.location].filter(Boolean).join(' • ')}
              text={project.description}
              imageUrl={project.cover_image_url}
            />
          ))}
        </div>
      )}
    </PageShell>
  );
}
