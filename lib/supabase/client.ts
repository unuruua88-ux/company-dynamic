import { createBrowserClient } from '@supabase/ssr';

// Keeps the session in cookies so middleware.ts can read it.
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default supabase;
