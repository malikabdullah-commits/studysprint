import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only: uses SUPABASE_SECRET_KEY. Never import this from a client component.
if (typeof window !== "undefined") {
  throw new Error("lib/supabase must only be used on the server");
}

let client: SupabaseClient | undefined;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Add it to .env.local (or Vercel settings).`);
  }
  return value;
}

export function getSupabase(): SupabaseClient {
  client ??= createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SECRET_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
