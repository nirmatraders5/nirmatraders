import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tblynllsmacswwydimoj.supabase.co';
const supabaseAnonKey = 'sb_publishable_CkeYZm7aG2s-lxQOUhFxQQ_DvM_KXN-';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
