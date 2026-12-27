import { NextRequest, NextResponse } from 'next/server';
import { isHttpUrl } from '@/lib/format';
import { supabasePublic } from '@/lib/supabase/public';

export async function POST(request: NextRequest) {
  try {
    const { career_id, name, email, phone, cv_url, message } = await request.json();

    if (!career_id || !name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }
    if (cv_url && !isHttpUrl(cv_url)) {
      return NextResponse.json({ error: 'The CV link must start with https://' }, { status: 400 });
    }

    const { data: job } = await supabasePublic
      .from('careers')
      .select('id')
      .eq('id', career_id)
      .eq('is_open', true)
      .maybeSingle();
    if (!job) {
      return NextResponse.json({ error: 'This position is no longer open' }, { status: 404 });
    }

    const { error } = await supabasePublic.from('applications').insert({
      career_id,
      name,
      email,
      phone: phone || null,
      cv_url: cv_url || null,
      message: message || null,
    });
    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to send application' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Application sent' }, { status: 201 });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
