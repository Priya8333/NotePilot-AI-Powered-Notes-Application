
import { createServerClient, type SetAllCookies } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },

        setAll: ((cookiesToSet) => {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Cookie updates are handled by middleware
            // when called from a Server Component.
          }
        }) satisfies SetAllCookies,
      },
    },
  );

  return supabase;
}

export async function getUser() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      // No session is expected when logged out.
      if (error.name !== "AuthSessionMissingError") {
        console.error("Supabase getUser error:", error.message);
      }

      return null;
    }

    return user;
  } catch (error) {
    console.error("Supabase authentication error:", error);
    return null;
  }
}
