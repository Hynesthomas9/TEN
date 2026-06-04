import { createClient } from "@supabase/supabase-js";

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

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

const isConfigured = url.startsWith("http") && key.length > 10;

export const supabase = isConfigured ? createClient(url, key) : null;
