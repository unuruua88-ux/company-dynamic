'use client';

import ResourceManager from '@/components/admin/resource-manager';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/format';

export default function AdminNewsPage() {
  return (
    <ResourceManager
      table="news_posts"
      title="News"
      singular="Post"
      description="Manage news articles"
      hasSlug
      imageFolder="news"
      beforeSave={(values, existing) =>
        values.is_published && !existing?.is_published
          ? { ...values, published_at: new Date().toISOString() }
          : values
      }
      fields={[
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'excerpt', label: 'Short summary', type: 'textarea', required: true, rows: 2 },
        { name: 'content', label: 'Content', type: 'textarea', required: true, rows: 10 },
        { name: 'cover_image_url', label: 'Cover image', type: 'image' },
        { name: 'is_published', label: 'Published', type: 'boolean' },
      ]}
      columns={[
        { label: 'Title', render: (row) => <span className="font-medium">{row.title}</span> },
        {
          label: 'Status',
          render: (row) => (
            <Badge variant={row.is_published ? 'default' : 'secondary'}>
              {row.is_published ? 'Published' : 'Draft'}
            </Badge>
          ),
        },
        { label: 'Created', render: (row) => formatDate(row.created_at) },
      ]}
    />
  );
}
