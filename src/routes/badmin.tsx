import { useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import logo from "@/assets/logo.png";
import { supabase } from "@/integrations/supabase/client";
import { getAdminRole } from "@/lib/admin-auth";
import { normalizeUsername, usernameToEmail } from "@/lib/admin-username";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/badmin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Kirish — Basmala Farm" },
      { name: "description", content: "Basmala Farm boshqaruv paneliga kirish." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Kirish — Basmala Farm" },
      { property: "og:description", content: "Boshqaruv paneli." },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const username = normalizeUsername(String(form.get("username") ?? ""));
    const password = String(form.get("password") ?? "");
    if (!username || !password) {
      toast.error("Nik va parolni kiriting");
      return;
    }
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: usernameToEmail(username),
      password,
    });
    if (error) {
      setLoading(false);
      toast.error("Kirish amalga oshmadi", { description: "Nik yoki parol noto'g'ri." });
      return;
    }
    const role = await getAdminRole(data.user.id);
    if (!role) {
      await supabase.auth.signOut();
      setLoading(false);
      toast.error("Sizda administrator huquqi yo‘q");
      return;
    }
    setLoading(false);
    toast.success("Xush kelibsiz!");
    void navigate({ to: "/admin/dashboard" });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="animate-scale-in w-full max-w-sm rounded-[2rem] border border-border bg-card p-8 shadow-card">
        <div className="flex flex-col items-center text-center">
          <img src={logo} alt="Basmala Farm" className="h-14 w-14" width={56} height={56} />
          <h1 className="mt-3 text-xl font-extrabold">
            Basmala <span className="text-gradient">Farm</span>
          </h1>
          <p className="text-sm text-muted-foreground">Boshqaruv paneli</p>
        </div>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="username">Nik</Label>
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="asilbek"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Parol</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="gradient-brand w-full rounded-full border-0 text-primary-foreground hover:opacity-90"
          >
            {loading ? "Tekshirilmoqda..." : "Kirish"}
          </Button>
        </form>
        <Link
          to="/"
          className="mt-6 block text-center text-xs text-muted-foreground hover:text-foreground"
        >
          ← Saytga qaytish
        </Link>
      </div>
    </div>
  );
}
