import ContentCard from '@/components/layout/content-card';
import PageShell from '@/components/layout/page-shell';
import { formatDate } from '@/lib/format';
import { supabasePublic } from '@/lib/supabase/public';
import { NewsPost } from '@/lib/types';

export default async function NewsPage() {
  const { data, error } = await supabasePublic
    .from('news_posts')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false });
  if (error) throw new Error(error.message);
  const posts = data as NewsPost[];

  return (
    <PageShell title="News" subtitle="Latest updates from our company">
      {posts.length === 0 ? (
        <p className="text-center text-gray-600">News will be added soon.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <ContentCard
              key={post.id}
              href={`/news/${post.slug}`}
              title={post.title}
              meta={formatDate(post.published_at)}
              text={post.excerpt}
              imageUrl={post.cover_image_url}
            />
          ))}
        </div>
      )}
    </PageShell>
  );
}
