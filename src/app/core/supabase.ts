import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'TWOJ_PROJECT_URL';
const supabaseKey = 'TWOJ_PUBLISHABLE_KEY';

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);