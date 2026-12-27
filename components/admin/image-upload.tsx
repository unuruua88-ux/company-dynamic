'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

const MAX_BYTES = 5 * 1024 * 1024;

interface ImageUploadProps {
  id: string;
  folder: string;
  onUploaded: (url: string) => void | Promise<void>;
}

/** Uploads an image to the "public" storage bucket and returns its URL. */
export default function ImageUpload({ id, folder, onUploaded }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please choose an image file');
      input.value = '';
      return;
    }
    if (file.size > MAX_BYTES) {
      toast.error('Image must be smaller than 5 MB');
      input.value = '';
      return;
    }

    setUploading(true);
    try {
      const extension = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'img';
      const path = `${folder}/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage
        .from('public')
        .upload(path, file, { contentType: file.type });
      if (error) throw error;
      await onUploaded(supabase.storage.from('public').getPublicUrl(path).data.publicUrl);
    } catch (error: any) {
      toast.error(error.message || 'Upload failed');
    } finally {
      setUploading(false);
      input.value = '';
    }
  };

  return (
    <div>
      <Input id={id} type="file" accept="image/*" onChange={handleChange} disabled={uploading} />
      {uploading && <p className="mt-1 text-sm text-gray-500">Uploading...</p>}
    </div>
  );
}
