// src/pages/Account.tsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function AccountPage() {
  const { user, loading, signIn, signUp, signInWithGoogle, signOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // redirect support (?redirect=/checkout)
  const loc = useLocation();
  const nav = useNavigate();
  const redirect = new URLSearchParams(loc.search).get("redirect") || "/account";

  if (loading) {
    return <div className="px-6 py-16">Loading…</div>;
  }

  // Signed-in view
  if (user) {
    return (
      <div className="mx-auto max-w-[900px] px-6 py-16">
        <h1 className="mb-6 text-[14px] font-normal">Account</h1>

        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium">Email:</span> {user.email}
          </p>
          {user.displayName && (
            <p>
              <span className="font-medium">Name:</span> {user.displayName}
            </p>
          )}
          <p className="text-gray-600">UID: {user.uid}</p>
        </div>

        <button onClick={() => signOut()} className="mt-10 btn-red">
          sign out
        </button>
      </div>
    );
  }

  // Auth submit
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      if (mode === "signin") {
        await signIn(email, pw);
      } else {
        await signUp(name, email, pw);
      }
      nav(redirect, { replace: true });
    } catch (e: any) {
      setErr(e?.message ?? "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  // Google sign-in
  async function handleGoogle() {
    setErr(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      nav(redirect, { replace: true });
    } catch (e: any) {
      setErr(e?.message ?? "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  }

  // Sign-in / Sign-up view
  return (
    <div className="mx-auto max-w-[600px] px-6 py-16">
      <h1 className="mb-8 text-[14px] font-normal">
        {mode === "signin" ? "Sign in" : "Create account"}
      </h1>

      <div className="mb-6 flex gap-4 text-[12px]">
        <button
          className={mode === "signin" ? "underline" : ""}
          onClick={() => setMode("signin")}
        >
          sign in
        </button>
        <button
          className={mode === "signup" ? "underline" : ""}
          onClick={() => setMode("signup")}
        >
          sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === "signup" && (
          <input
            className="field"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
          />
        )}

        <input
          className="field"
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        <input
          className="field"
          type="password"
          placeholder="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          required
          autoComplete={mode === "signin" ? "current-password" : "new-password"}
        />

        {err && <p className="text-[12px] text-red-600">{err}</p>}

        <button type="submit" disabled={busy} className="btn-red">
          {busy ? "…" : mode === "signin" ? "sign in" : "create account"}
        </button>
      </form>

      <div className="mt-8">
        <button
          onClick={handleGoogle}
          disabled={busy}
          className="text-[12px] underline underline-offset-4 disabled:opacity-50"
        >
          sign in with Google
        </button>
      </div>
    </div>
  );
}
