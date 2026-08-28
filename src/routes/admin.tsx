import { useState } from "react";
import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  HeartPulse,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageCircleQuestion,
  Package,
  Rabbit,
  Settings,
  ShieldCheck,
  Warehouse,
  X,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin panel — Basmala Farm" },
      { name: "description", content: "Basmala Farm boshqaruv paneli." },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: "Admin panel — Basmala Farm" },
      { property: "og:description", content: "Basmala Farm boshqaruv paneli." },
    ],
  }),
  component: AdminLayout,
});

const LINKS = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/rabbits", label: "Quyonlar", icon: Rabbit },
  { to: "/admin/cages", label: "Qafaslar", icon: Warehouse },
  { to: "/admin/orders", label: "Buyurtmalar", icon: Package },
  { to: "/admin/messages", label: "Murojaatlar", icon: Mail },
  { to: "/admin/faq", label: "FAQ", icon: MessageCircleQuestion },
  { to: "/admin/care", label: "Care", icon: HeartPulse },
  { to: "/admin/about", label: "Biz haqimizda", icon: Info },
  { to: "/admin/settings", label: "Sozlamalar", icon: Settings },
  { to: "/admin/admins", label: "Adminlar", icon: ShieldCheck },
] as const;

function AdminLayout() {
  const { loading, isAdmin, user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="animate-pulse text-sm text-muted-foreground">Yuklanmoqda...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-sm text-center">
          <p className="text-5xl">🔒</p>
          <h1 className="mt-4 text-xl font-bold">Ruxsat yo‘q</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Ushbu sahifani ko‘rish uchun administrator sifatida kiring.
          </p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/badmin">Kirish sahifasi</Link>
          </Button>
        </div>
      </div>
    );
  }

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/badmin", replace: true });
  };

  return (
    <div className="flex min-h-screen bg-surface">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-sidebar text-sidebar-foreground transition-transform duration-300 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Basmala Farm" className="h-9 w-9" width={36} height={36} />
            <span className="font-extrabold">Basmala Farm</span>
          </div>
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Yopish"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-1 px-3 pb-6">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                pathname === link.to
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 hover:bg-sidebar-accent/60"
          >
            <Home className="h-4 w-4" /> Saytni ochish
          </Link>
        </nav>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Menyu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <p className="truncate text-sm text-muted-foreground">{user?.email}</p>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => void signOut()}
          >
            <LogOut className="mr-1 h-4 w-4" /> Chiqish
          </Button>
        </header>
        <div className="animate-fade-in min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
