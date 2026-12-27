import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SiteSettingsProvider } from '@/components/layout/site-settings';
import { Toaster } from '@/components/ui/sonner';
import { supabasePublic } from '@/lib/supabase/public';

const inter = Inter({ subsets: ['latin'] });

// Content comes from the database, so render every page on request.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Your Company - Building Excellence',
  description: 'Leading construction and engineering company delivering innovative solutions',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data } = await supabasePublic.from('settings').select('site_name, logo_url').limit(1).maybeSingle();
  const settings = { siteName: data?.site_name || 'Your Company', logoUrl: data?.logo_url ?? null };

  return (
    <html lang="en">
      <body className={inter.className}>
        <SiteSettingsProvider value={settings}>{children}</SiteSettingsProvider>
        <Toaster />
      </body>
    </html>
  );
}