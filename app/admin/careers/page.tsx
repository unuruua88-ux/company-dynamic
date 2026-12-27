'use client';

import ResourceManager from '@/components/admin/resource-manager';
import { Badge } from '@/components/ui/badge';

export default function AdminCareersPage() {
  return (
    <ResourceManager
      table="careers"
      title="Careers"
      singular="Job"
      description="Manage job openings"
      fields={[
        { name: 'title', label: 'Job title', type: 'text', required: true },
        { name: 'location', label: 'Location', type: 'text', required: true },
        {
          name: 'employment_type',
          label: 'Employment type',
          type: 'select',
          options: ['full-time', 'part-time', 'contract', 'internship'],
          defaultValue: 'full-time',
        },
        { name: 'description', label: 'Description', type: 'textarea', required: true, rows: 8 },
        { name: 'is_open', label: 'Open for applications', type: 'boolean', defaultValue: true },
      ]}
      columns={[
        { label: 'Job title', render: (row) => <span className="font-medium">{row.title}</span> },
        { label: 'Location', render: (row) => row.location },
        { label: 'Type', render: (row) => row.employment_type },
        {
          label: 'Status',
          render: (row) => (
            <Badge variant={row.is_open ? 'default' : 'secondary'}>{row.is_open ? 'Open' : 'Closed'}</Badge>
          ),
        },
      ]}
    />
  );
}
