import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { safeNextPath } from "@/lib/auth";
import { readEnv } from "@/lib/env";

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

async function LoginForm({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  await connection();
  const params = await searchParams;
  const next = safeNextPath(params.next);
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
      {params.error === "1" ? (
        <p className="alert" role="alert">
          That password is not right.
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
