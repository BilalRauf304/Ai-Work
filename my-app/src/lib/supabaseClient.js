// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = 'https//redbuffer.app.n8n.cloud/webhook-test/a260b476-1686-4149-bd89-36ae7607c387'
// ; // <-- replace with your URL
// const supabaseAnonKey = 'a260b476-1686-4149-bd89-36ae7607c387';   // <-- replace with your anon key

// export const supabase = createClient(supabaseUrl, supabaseAnonKey);
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);


// import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://mtofzmfitaarhaztmgay.supabase.co'
// const supabaseKey = process.env.SUPABASE_KEY
// const supabase = createClient(supabaseUrl, supabaseKey)