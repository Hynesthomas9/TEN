import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface SavedQBR {
  id: string;
  account_id: string;
  account_name: string;
  quarter: string;
  mode: "qbr" | "reframe" | "objections";
  custom_focus: string | null;
  content: string;
  created_at: string;
}

let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  if (_client) return _client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url === "placeholder" || key === "placeholder") return null;
  _client = createClient(url, key);
  return _client;
}

export const supabase = {
  from: (table: string) => {
    const client = getClient();
    if (!client) {
      const noop = {
        select: () => Promise.resolve({ data: [], error: null }),
        insert: () => Promise.resolve({ data: null, error: null }),
        delete: () => ({ eq: () => Promise.resolve({ data: null, error: null }) }),
        eq: () => noop,
        order: () => Promise.resolve({ data: [], error: null }),
      };
      return noop as ReturnType<SupabaseClient["from"]>;
    }
    return client.from(table);
  },
};
