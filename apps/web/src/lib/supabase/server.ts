import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { io } from "next/cache";
import { cookies } from "next/headers";

export const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);

/** The service-role secret is also present (server-side writes, analytics, campaign links). */
export const serviceConfigured = supabaseConfigured && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

/** Client acting as the signed-in visitor. Row-level security applies. */
export async function createSessionClient() {
  const store = await cookies();
  // Creating the client starts loading the session, which reads Date.now(). Having the cookies is not
  // enough: Next's prefetch render passes have them but still forbid the clock, so wait for the real render.
  await io();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => store.getAll(),
        setAll: (list) => {
          try {
            list.forEach(({ name, value, options }) => store.set(name, value, options));
          } catch {
            // Called from a Server Component: cookies are refreshed in proxy.ts instead.
          }
        },
      },
    },
  );
}

/** Service-role client. Bypasses row-level security: use only after an explicit authorisation check. */
export function createAdminClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
