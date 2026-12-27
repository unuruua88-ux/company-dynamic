'use client';

import { useCallback, useEffect, useState } from 'react';
import { Images, Trash2 } from 'lucide-react';
import ImageUpload from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { supabase } from '@/lib/supabase/client';
import { ProjectImage } from '@/lib/types';
import { toast } from 'sonner';

export default function ProjectGallery({ projectId, title }: { projectId: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState<ProjectImage[]>([]);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('project_images')
      .select('*')
      .eq('project_id', projectId);
    if (error) toast.error(error.message);
    else setImages(data);
  }, [projectId]);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  const addImage = async (url: string) => {
    const { error } = await supabase
      .from('project_images')
      .insert({ project_id: projectId, image_url: url, alt: title });
    if (error) throw error;
    await load();
  };

  const removeImage = async (id: string) => {
    const { error } = await supabase.from('project_images').delete().eq('id', id);
    if (error) toast.error(error.message);
    else load();
  };

  return (
    <>
      <Button variant="ghost" size="icon" aria-label={`Gallery of ${title}`} onClick={() => setOpen(true)}>
        <Images className="h-4 w-4" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Image gallery</DialogTitle>
            <DialogDescription>{title}</DialogDescription>
          </DialogHeader>
          <ImageUpload id="gallery-image" folder="projects" onUploaded={addImage} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {images.map((image) => (
              <div key={image.id} className="relative">
                <img src={image.image_url} alt={image.alt} className="h-32 w-full rounded-md object-cover" />
                <Button
                  variant="destructive"
                  size="icon"
                  aria-label="Remove image"
                  className="absolute right-1 top-1 h-7 w-7"
                  onClick={() => removeImage(image.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          {images.length === 0 && <p className="text-sm text-gray-500">No images yet.</p>}
        </DialogContent>
      </Dialog>
    </>
  );
}
