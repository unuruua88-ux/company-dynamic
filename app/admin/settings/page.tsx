'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/admin-layout';
import ImageUpload from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  const [id, setId] = useState('');
  const [siteName, setSiteName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from('settings')
      .select('*')
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        if (data) {
          setId(data.id);
          setSiteName(data.site_name ?? '');
          setLogoUrl(data.logo_url ?? '');
        }
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const values = { site_name: siteName.trim(), logo_url: logoUrl || null };
    const { data, error } = id
      ? await supabase.from('settings').update(values).eq('id', id).select()
      : await supabase.from('settings').insert(values).select();
    setSaving(false);
    if (error || !data?.length) {
      toast.error(error?.message || 'Nothing was saved. Only admins can change settings.');
      return;
    }
    setId(data[0].id);
    toast.success('Settings saved');
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Name and logo shown on the public site</p>
        </div>
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="site_name">Company name *</Label>
                <Input
                  id="site_name"
                  value={siteName}
                  required
                  onChange={(e) => setSiteName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="logo">Logo</Label>
                {logoUrl && (
                  <div className="flex items-end gap-3">
                    <img src={logoUrl} alt="Logo" className="h-16 rounded-md border object-contain" />
                    <Button type="button" variant="outline" size="sm" onClick={() => setLogoUrl('')}>
                      Remove
                    </Button>
                  </div>
                )}
                <ImageUpload id="logo" folder="settings" onUploaded={setLogoUrl} />
              </div>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
