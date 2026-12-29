import { useState } from "react";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { Anchor, BarChart3, Boxes, Ship } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { LogoMark } from "@/components/erp/logo";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign in — SeaTrade ERP" },
      { name: "description", content: "Sign in to SeaTrade ERP, the seafood export management platform." },
      { property: "og:title", content: "Sign in — SeaTrade ERP" },
      { property: "og:description", content: "Sign in to SeaTrade ERP, the seafood export management platform." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: async () => {
    let user = null;
    try {
      const { data } = await supabase.auth.getUser();
      user = data.user;
    } catch {
      user = null;
    }
    if (user) throw redirect({ to: "/dashboard" });
  },
  component: AuthPage,
});

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    void navigate({ to: "/dashboard" });
  }
  async function signUp(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin, data: { full_name: name } } });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    if (data.session) void navigate({ to: "/dashboard" });
    else toast.success("Check your email to confirm your account, then sign in.");
  }
  async function forgot(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("If that email has an account, a reset link is on its way.");
    setMode("signin");
  }
  async function google() {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) toast.error("Google sign-in failed. Please try again.");
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-hero p-12 text-sidebar-accent-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="size-10" />
          <div>
            <p className="text-lg font-semibold">SeaTrade ERP</p>
            <p className="text-xs text-sidebar-foreground">Karachi · Seoul · Dubai · Guangzhou</p>
          </div>
        </div>
        <div className="max-w-lg">
          <h1 className="text-4xl font-semibold leading-tight">Complete control over your seafood export business.</h1>
          <p className="mt-4 text-sidebar-foreground">From the fish harbour jetty to the buyer's cold store: every kilogram traced, every rupee posted, every shipment on schedule.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-sm">
            {[
              [Anchor, "Supplier-to-shipment batch traceability"],
              [Boxes, "Live stock with export allocations"],
              [Ship, "Shipment timeline and export documents"],
              [BarChart3, "Double-entry accounts and live profitability"],
            ].map(([Icon, t]) => {
              const I = Icon as typeof Anchor;
              return (
                <div key={t as string} className="flex items-start gap-2 rounded-md border border-sidebar-border/60 bg-sidebar/40 p-3">
                  <I className="mt-0.5 size-4 shrink-0 text-sidebar-primary" />
                  <span>{t as string}</span>
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-xs text-sidebar-foreground">© {new Date().getFullYear()} SeaTrade ERP</p>
      </aside>
      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <LogoMark className="size-9" />
            <p className="text-lg font-semibold">SeaTrade ERP</p>
          </div>
          {mode === "forgot" ? (
            <form onSubmit={forgot} className="space-y-4">
              <div>
                <h2 className="text-2xl font-semibold">Reset password</h2>
                <p className="mt-1 text-sm text-muted-foreground">We'll email you a link to set a new password.</p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="r-email">Email</Label>
                <Input id="r-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>Send reset link</Button>
              <Button type="button" variant="link" className="w-full" onClick={() => setMode("signin")}>Back to sign in</Button>
            </form>
          ) : (
            <>
              <h2 className="text-2xl font-semibold">Welcome</h2>
              <p className="mt-1 text-sm text-muted-foreground">Sign in to manage procurement, stock, exports and accounts.</p>
              <Button variant="outline" className="mt-6 w-full" onClick={google}><GoogleG /> Continue with Google</Button>
              <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
              <Tabs value={mode} onValueChange={(v) => setMode(v as "signin" | "signup")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signin">Sign in</TabsTrigger>
                  <TabsTrigger value="signup">Create account</TabsTrigger>
                </TabsList>
                <TabsContent value="signin">
                  <form onSubmit={signIn} className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <button type="button" className="text-xs text-teal hover:underline" onClick={() => setMode("forgot")}>Forgot password?</button>
                      </div>
                      <Input id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
                  </form>
                </TabsContent>
                <TabsContent value="signup">
                  <form onSubmit={signUp} className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full name</Label>
                      <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="s-email">Work email</Label>
                      <Input id="s-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="s-password">Password</Label>
                      <Input id="s-password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <Button type="submit" className="w-full" disabled={busy}>{busy ? "Creating…" : "Create account"}</Button>
                    <p className="text-xs text-muted-foreground">The first account becomes the Administrator. Later accounts start as Staff until an Administrator assigns a role.</p>
                  </form>
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
