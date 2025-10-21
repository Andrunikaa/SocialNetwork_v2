import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://azgzxrceqwbexnjnwqux.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF6Z3p4cmNlcXdiZXhuam53cXV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcwMDkwODYsImV4cCI6MjA3MjU4NTA4Nn0.KOqEbEHAE_1CqdtyVt0tmtneERDcVn99A1atr8Db4_0";

export const supabase = createClient(supabaseUrl, supabaseKey);

// "CRUD"
