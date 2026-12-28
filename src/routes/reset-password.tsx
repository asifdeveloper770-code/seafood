import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Set a new password — SeaTrade ERP" },
      { name: "description", content: "Choose a new password for your SeaTrade ERP account." },
      { property: "og:title", content: "Set a new password — SeaTrade ERP" },
      { property: "og:description", content: "Choose a new password for your SeaTrade ERP account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reset,
});

function Reset() {
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [isRecovery, setRecovery] = useState(false);
  useEffect(() => { setRecovery(window.location.hash.includes("type=recovery")); }, []);
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <form
        className="w-full max-w-sm space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const { error } = await supabase.auth.updateUser({ password: pw });
          setBusy(false);
          if (error) { toast.error(error.message); return; }
          toast.success("Password updated");
          void navigate({ to: "/dashboard" });
        }}
      >
        <h1 className="text-2xl font-semibold">Set a new password</h1>
        {!isRecovery && <p className="text-sm text-muted-foreground">Open this page from the link in your password reset email.</p>}
        <div className="space-y-1.5">
          <Label htmlFor="pw">New password</Label>
          <Input id="pw" type="password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>Update password</Button>
      </form>
    </div>
  );
}
