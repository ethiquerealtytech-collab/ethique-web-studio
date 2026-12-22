import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { safeNextPath } from "@/lib/auth";
import { readEnv } from "@/lib/env";
import { readSupabaseConfig } from "@/lib/supabase-auth";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main id="content" className="wrap">
          <p className="muted" role="status">
            Loading…
          </p>
        </main>
      }
    >
      <LoginForm searchParams={searchParams} />
    </Suspense>
  );
}

const ERRORS: Record<string, string> = {
  "1": "That password is not right.",
  google: "Google sign-in did not finish. Please try again.",
  not_member: "This Google account is not on the team list. Ask Vaibhav to add your email.",
  down: "We could not check the team list just now. Please try again in a minute.",
};

async function LoginForm({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  await connection();
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const error = params.error ? ERRORS[params.error] : undefined;

  if (readSupabaseConfig()) {
    // The wall screen is what most people open, so a plain sign-in lands there.
    const landing = next === "/" ? "/tv" : next;
    const start = `/auth/google?next=${encodeURIComponent(landing)}`;
    return (
      <main id="content" className="login">
        <p className="kicker">Ethique Work Board</p>
        <h1>Sign in</h1>
        <p>This board is for the Ethique team. Use the Google account that is on the team list.</p>
        {error ? (
          <p className="alert" role="alert">
            {error}
          </p>
        ) : null}
        <a className="google-button" href={start}>
          Sign in with Google
        </a>
      </main>
    );
  }

  if (!readEnv().password) {
    return (
      <main id="content" className="login">
        <p className="kicker">Dholera Work Board</p>
        <h1>Password gate is off</h1>
        <p>The board is open until WORK_BOARD_PASSWORD is set.</p>
        <p>
          <Link href="/">Back to the board</Link>
        </p>
      </main>
    );
  }
  return (
    <main id="content" className="login">
      <p className="kicker">Dholera Work Board</p>
      <h1>Sign in</h1>
      <p>This board is for the team. Enter the password to continue.</p>
      {error ? (
        <p className="alert" role="alert">
          {error}
        </p>
      ) : null}
      <form method="post" action="/api/login">
        <input type="hidden" name="next" value={next} />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          spellCheck={false}
          required
        />
        <button type="submit">Continue</button>
      </form>
    </main>
  );
}
