'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, isHttpUrl } from '@/lib/format';
import { supabase } from '@/lib/supabase/client';

interface SubmissionListProps {
  table: 'inquiries' | 'applications';
  title: string;
  description: string;
}

/** Read-only list of messages sent through the public forms. */
export default function SubmissionList({ table, title, description }: SubmissionListProps) {
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    supabase
      .from(table)
      .select(table === 'applications' ? '*, careers(title)' : '*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setRows(data as Record<string, any>[]);
        setLoading(false);
      });
  }, [table]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600">{description}</p>
        </div>
        {loading && <p className="text-gray-500">Loading...</p>}
        {error && <p className="text-red-600">Could not load: {error}</p>}
        {!loading && !error && rows.length === 0 && <p className="text-gray-500">Nothing here yet.</p>}
        {rows.map((row) => (
          <Card key={row.id}>
            <CardHeader>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <CardTitle className="text-lg">{row.name}</CardTitle>
                <span className="text-sm text-gray-500">{formatDate(row.created_at)}</span>
              </div>
              {row.careers?.title && <p className="text-sm text-blue-700">{row.careers.title}</p>}
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="flex flex-wrap gap-x-4 text-sm">
                <a href={`mailto:${row.email}`} className="text-blue-600 hover:underline">
                  {row.email}
                </a>
                {row.phone && <span className="text-gray-600">{row.phone}</span>}
                {isHttpUrl(row.cv_url) && (
                  <a
                    href={row.cv_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Open CV
                  </a>
                )}
              </p>
              {row.message && <p className="whitespace-pre-line break-words text-gray-700">{row.message}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
