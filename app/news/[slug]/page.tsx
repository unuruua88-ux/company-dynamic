import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/page-shell';
import { formatDate } from '@/lib/format';
import { supabasePublic } from '@/lib/supabase/public';
import { NewsPost } from '@/lib/types';

export default async function NewsPostPage({ params }: { params: { slug: string } }) {
  const { data, error } = await supabasePublic
    .from('news_posts')
    .select('*')
    .eq('slug', params.slug)
    .eq('is_published', true)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) notFound();
  const post = data as NewsPost;

  return (
    <PageShell title={post.title} subtitle={formatDate(post.published_at)}>
      <article className="max-w-3xl mx-auto space-y-8">
        {post.cover_image_url && (
          <img src={post.cover_image_url} alt={post.title} className="w-full max-h-[500px] rounded-lg object-cover" />
        )}
        <p className="text-xl text-gray-900">{post.excerpt}</p>
        <div className="whitespace-pre-line text-lg text-gray-700">{post.content}</div>
        <Link href="/news" className="inline-block text-blue-600 hover:underline">← All news</Link>
      </article>
    </PageShell>
  );
}
