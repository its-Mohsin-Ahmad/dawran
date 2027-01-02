import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://salwdykxtjksacsegqsb.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhbHdkeWt4dGprc2Fjc2VncXNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg4OTUxNjUsImV4cCI6MjExNDQ3MTE2NX0.mnk_frI31YsGW1PVCk14ACyZ48eWPbjbk7BPQFssaWc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
