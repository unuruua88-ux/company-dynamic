'use client';

import ProjectGallery from '@/components/admin/project-gallery';
import ResourceManager from '@/components/admin/resource-manager';
import { Badge } from '@/components/ui/badge';

export default function AdminProjectsPage() {
  return (
    <ResourceManager
      table="projects"
      title="Projects"
      singular="Project"
      description="Manage project portfolio"
      hasSlug
      imageFolder="projects"
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea', required: true, rows: 6 },
        { name: 'client', label: 'Client', type: 'text' },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'start_date', label: 'Start date', type: 'date' },
        { name: 'end_date', label: 'End date', type: 'date' },
        {
          name: 'status',
          label: 'Status',
          type: 'select',
          options: ['active', 'completed', 'pending'],
          defaultValue: 'active',
        },
        { name: 'cover_image_url', label: 'Cover image', type: 'image' },
      ]}
      columns={[
        { label: 'Title', render: (row) => <span className="font-medium">{row.title}</span> },
        { label: 'Location', render: (row) => row.location },
        { label: 'Status', render: (row) => <Badge variant="secondary">{row.status}</Badge> },
      ]}
      rowActions={(row) => <ProjectGallery projectId={row.id} title={row.title} />}
    />
  );
}
