
const SUPABASE_URL = "https://hqabasmzmvfraqtfsztl.supabase.co";

const SUPABASE_KEY = "sb_publishable_mXyoKcxXS03nb6KlbN56tA_Bx_cYiFD";

window.darsinoSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
