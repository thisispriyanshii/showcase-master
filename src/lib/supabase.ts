import { createClient } from '@supabase/supabase-js';

// Hardcoded for now to make it work
const supabaseUrl = 'https://ylhuvufajsmodxjrqcvs.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlsaHV2dWZhanNtb2R4anJxY3ZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxNDI4MzUsImV4cCI6MjA2OTcxODgzNX0.8Vwxmr5-CA1QtTzdAo-yuTpB3A6L9Zj8ZkkwhhdoNBQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey); 