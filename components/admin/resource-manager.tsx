'use client';

import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/components/admin/admin-layout';
import ImageUpload from '@/components/admin/image-upload';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { slugify } from '@/lib/format';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

export type Row = Record<string, any>;

export interface Field {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'date' | 'select' | 'boolean' | 'image';
  required?: boolean;
  options?: string[];
  rows?: number;
  defaultValue?: string | boolean;
}

export interface Column {
  label: string;
  render: (row: Row) => React.ReactNode;
}

interface ResourceManagerProps {
  table: string;
  title: string;
  singular: string;
  description: string;
  fields: Field[];
  columns: Column[];
  /** Storage folder for uploaded images. */
  imageFolder?: string;
  /** Generate a unique URL slug from the title. */
  hasSlug?: boolean;
  /** Adjust values just before they are saved. */
  beforeSave?: (values: Row, existing: Row | null) => Row;
  rowActions?: (row: Row) => React.ReactNode;
}

export default function ResourceManager({
  table,
  title,
  singular,
  description,
  fields,
  columns,
  imageFolder = '',
  hasSlug = false,
  beforeSave,
  rowActions,
}: ResourceManagerProps) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [values, setValues] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order('created_at', { ascending: false });
    setLoadError(error ? error.message : '');
    if (data) setRows(data);
    setLoading(false);
  }, [table]);

  const openForm = (row: Row | null) => {
    const initial: Row = hasSlug ? { slug: row?.slug ?? '' } : {};
    fields.forEach((field) => {
      initial[field.name] =
        row?.[field.name] ?? field.defaultValue ?? (field.type === 'boolean' ? false : '');
    });
    setEditing(row);
    setValues(initial);
    setOpen(true);
  };

  useEffect(() => {
    load();
    // Dashboard quick actions link here with ?new=1.
    if (new URLSearchParams(window.location.search).has('new')) openForm(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  const setValue = (name: string, value: string | boolean) =>
    setValues((current) => ({ ...current, [name]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    let payload: Row = {};
    Object.entries(values).forEach(([key, value]) => {
      const cleaned = typeof value === 'string' ? value.trim() : value;
      payload[key] = cleaned === '' ? null : cleaned;
    });
    if (hasSlug) {
      payload.slug =
        slugify(values.slug || values.title) || `item-${crypto.randomUUID().slice(0, 8)}`;
    }
    if (beforeSave) payload = beforeSave(payload, editing);

    const { data, error } = editing
      ? await supabase
          .from(table)
          .update({ ...payload, updated_at: new Date().toISOString() })
          .eq('id', editing.id)
          .select()
      : await supabase.from(table).insert(payload).select();

    setSaving(false);
    if (error) {
      toast.error(
        error.code === '23505' ? 'This URL slug is already used. Choose another one.' : error.message
      );
      return;
    }
    if (!data?.length) {
      toast.error('Nothing was saved. Check that your account has the admin role.');
      return;
    }
    toast.success(`${singular} saved`);
    setOpen(false);
    load();
  };

  const handleDelete = async (row: Row) => {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return;
    const { data, error } = await supabase.from(table).delete().eq('id', row.id).select('id');
    if (error || !data?.length) {
      toast.error(error?.message || 'Nothing was deleted. Check that your account has the admin role.');
      return;
    }
    toast.success(`${singular} deleted`);
    load();
  };

  const renderField = (field: Field) => {
    const value = values[field.name] ?? '';
    if (field.type === 'boolean') {
      return (
        <Switch
          id={field.name}
          checked={!!value}
          onCheckedChange={(checked) => setValue(field.name, checked)}
        />
      );
    }
    if (field.type === 'textarea') {
      return (
        <Textarea
          id={field.name}
          rows={field.rows ?? 4}
          value={value}
          required={field.required}
          onChange={(e) => setValue(field.name, e.target.value)}
        />
      );
    }
    if (field.type === 'select') {
      return (
        <select
          id={field.name}
          value={value}
          onChange={(e) => setValue(field.name, e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }
    if (field.type === 'image') {
      return (
        <div className="space-y-2">
          {value && (
            <div className="flex items-end gap-3">
              <img src={value} alt="" className="h-28 rounded-md border object-cover" />
              <Button type="button" variant="outline" size="sm" onClick={() => setValue(field.name, '')}>
                Remove
              </Button>
            </div>
          )}
          <ImageUpload
            id={field.name}
            folder={imageFolder}
            onUploaded={(url) => setValue(field.name, url)}
          />
        </div>
      );
    }
    return (
      <Input
        id={field.name}
        type={field.type}
        value={value}
        required={field.required}
        onChange={(e) => setValue(field.name, e.target.value)}
      />
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
            <p className="text-gray-600">{description}</p>
          </div>
          <Button onClick={() => openForm(null)}>
            <Plus className="mr-2 h-4 w-4" />
            Add {singular}
          </Button>
        </div>

        <Card>
          {loading ? (
            <p className="p-8 text-center text-gray-500">Loading...</p>
          ) : loadError ? (
            <p className="p-8 text-center text-red-600">Could not load: {loadError}</p>
          ) : rows.length === 0 ? (
            <p className="p-8 text-center text-gray-500">Nothing here yet. Add the first one.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((column) => (
                    <TableHead key={column.label}>{column.label}</TableHead>
                  ))}
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    {columns.map((column) => (
                      <TableCell key={column.label}>{column.render(row)}</TableCell>
                    ))}
                    <TableCell className="whitespace-nowrap text-right">
                      {rowActions?.(row)}
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${row.title}`}
                        onClick={() => openForm(row)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${row.title}`}
                        onClick={() => handleDelete(row)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? 'Edit' : 'Add'} {singular}
            </DialogTitle>
            <DialogDescription>Fields marked with * are required.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name}>
                  {field.label}
                  {field.required && ' *'}
                </Label>
                {renderField(field)}
              </div>
            ))}
            {hasSlug && (
              <div className="space-y-2">
                <Label htmlFor="slug">URL slug</Label>
                <Input
                  id="slug"
                  value={values.slug ?? ''}
                  placeholder={slugify(values.title ?? '') || 'Created from the title'}
                  onChange={(e) => setValue('slug', e.target.value)}
                />
              </div>
            )}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
