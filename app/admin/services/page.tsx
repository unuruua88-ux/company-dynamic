'use client';

import ResourceManager from '@/components/admin/resource-manager';
import { formatDate } from '@/lib/format';

export default function AdminServicesPage() {
  return (
    <ResourceManager
      table="services"
      title="Services"
      singular="Service"
      description="Manage company services"
      hasSlug
      imageFolder="services"
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea', required: true, rows: 6 },
        { name: 'cover_image_url', label: 'Cover image', type: 'image' },
      ]}
      columns={[
        { label: 'Title', render: (row) => <span className="font-medium">{row.title}</span> },
        { label: 'Created', render: (row) => formatDate(row.created_at) },
      ]}
    />
  );
}
