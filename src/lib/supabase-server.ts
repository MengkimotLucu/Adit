import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";
import { MODE_DEMO, demoUser } from "./demo";

export async function supabaseServer() {
  const jar = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => jar.set(name, value, options));
        } catch {
          // Server Component hanya boleh baca; tulis cookie terjadi di Route Handler/Action
        }
      },
    },
  });
}

export const supabaseSiap = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

export type AdminSesi = { email: string; demo: boolean };

/** Dipakai banyak komponen dalam satu render — cukup satu round-trip auth. */
export const adminUser = cache(async (): Promise<AdminSesi | null> => {
  if (!supabaseSiap()) {
    const email = await demoUser();
    return email ? { email, demo: true } : null;
  }
  const supabase = await supabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ? { email: user.email ?? "", demo: false } : null;
});

export { MODE_DEMO };
