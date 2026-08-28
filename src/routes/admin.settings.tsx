import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { api } from "@/lib/db";
import { useAuth } from "@/hooks/useAuth";
import { emailToUsername, normalizeUsername, usernameToEmail } from "@/lib/admin-username";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/settings")({ component: AdminSettings });

function AccountSection() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const currentUsername = emailToUsername(user?.email);

  const changeUsername = useMutation({
    mutationFn: async (nextRaw: string) => {
      const next = normalizeUsername(nextRaw);
      if (next.length < 3) throw new Error("Nik kamida 3 ta belgidan iborat bo‘lsin");
      const email = usernameToEmail(next);
      const { error } = await supabase.auth.updateUser({ email, data: { username: next } });
      if (error) throw new Error(error.message);
      if (user?.id) await supabase.from("user_roles").update({ email }).eq("user_id", user.id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["user_roles"] });
      toast.success("Nik yangilandi");
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  const changePassword = useMutation({
    mutationFn: async ({ password, confirm }: { password: string; confirm: string }) => {
      if (password.length < 6) throw new Error("Parol kamida 6 ta belgidan iborat bo‘lsin");
      if (password !== confirm) throw new Error("Parollar mos kelmadi");
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw new Error(error.message);
    },
    onSuccess: () => toast.success("Parol yangilandi"),
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/badmin", replace: true });
  };

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
      <div>
        <h2 className="text-lg font-bold">Profil</h2>
        <p className="text-sm text-muted-foreground">
          Rol: <strong>{role ?? "-"}</strong>
        </p>
      </div>

      <form
        className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          changeUsername.mutate(String(form.get("username") ?? ""));
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="username">Nik</Label>
          <Input id="username" name="username" defaultValue={currentUsername} maxLength={40} />
        </div>
        <Button
          type="submit"
          variant="outline"
          className="rounded-full"
          disabled={changeUsername.isPending}
        >
          Nikni saqlash
        </Button>
      </form>

      <form
        className="grid gap-3 md:grid-cols-3 md:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          changePassword.mutate({
            password: String(form.get("password") ?? ""),
            confirm: String(form.get("confirm") ?? ""),
          });
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="password">Yangi parol</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="confirm">Parolni tasdiqlang</Label>
          <Input id="confirm" name="confirm" type="password" autoComplete="new-password" />
        </div>
        <Button
          type="submit"
          variant="outline"
          className="rounded-full"
          disabled={changePassword.isPending}
        >
          Parolni almashtirish
        </Button>
      </form>

      <Button variant="destructive" className="rounded-full" onClick={() => void signOut()}>
        <LogOut className="mr-1 h-4 w-4" /> Chiqish
      </Button>
    </div>
  );
}

const FIELDS: { key: string; label: string }[] = [
  { key: "phone", label: "Telefon" },
  { key: "telegram", label: "Telegram havolasi" },
  { key: "advice_telegram", label: "Maslahat (Telegram username)" },
  { key: "instagram", label: "Instagram" },
  { key: "address", label: "Manzil" },
  { key: "working_hours", label: "Ish vaqti" },
  { key: "yandex_maps", label: "Yandex Maps havolasi" },
  { key: "stat_rabbits", label: "Statistika: quyonlar" },
  { key: "stat_clients", label: "Statistika: mijozlar" },
];

function AdminSettings() {
  const queryClient = useQueryClient();
  const settings = useQuery({ queryKey: ["settings"], queryFn: api.settings });

  const save = useMutation({
    mutationFn: async (rows: { key: string; value: string }[]) => {
      const { error } = await supabase.from("site_settings").upsert(rows);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Sozlamalar saqlandi");
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  if (settings.isLoading) return <Skeleton className="h-96 rounded-2xl" />;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold">Sozlamalar</h1>
      <AccountSection />
      <form
        className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          save.mutate(
            FIELDS.map((field) => ({ key: field.key, value: String(form.get(field.key) ?? "") })),
          );
        }}
      >
        {FIELDS.map((field) => (
          <div key={field.key} className="space-y-1.5">
            <Label htmlFor={field.key}>{field.label}</Label>
            <Input
              id={field.key}
              name={field.key}
              defaultValue={settings.data?.[field.key] ?? ""}
              maxLength={300}
            />
          </div>
        ))}
        <div className="md:col-span-2">
          <Button type="submit" disabled={save.isPending} className="rounded-full">
            Saqlash
          </Button>
        </div>
      </form>
    </div>
  );
}
