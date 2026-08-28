import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { api, formatPrice } from "@/lib/db";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/site/StatusBadge";

export const Route = createFileRoute("/admin/dashboard")({ component: Dashboard });

function Card({ label, value, tone }: { label: string; value: string | number; tone?: string }) {
  return (
    <div className="animate-fade-up rounded-2xl border border-border bg-card p-5 shadow-soft">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 text-2xl font-extrabold ${tone ?? "text-gradient"}`}>{value}</p>
    </div>
  );
}

function Dashboard() {
  const rabbits = useQuery({ queryKey: ["rabbits"], queryFn: api.rabbits });
  const orders = useQuery({ queryKey: ["orders"], queryFn: api.orders });

  if (rabbits.isLoading || orders.isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Skeleton key={i} className="h-24 rounded-2xl" />
        ))}
      </div>
    );
  }

  const list = rabbits.data ?? [];
  const orderList = orders.data ?? [];
  const count = (status: string) => list.filter((r) => r.status === status).length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="🐇 Jami quyonlar" value={list.length} />
        <Card label="🟢 Mavjud" value={count("Mavjud")} />
        <Card label="🟡 Band" value={count("Band")} />
        <Card label="🔴 Sotilgan" value={count("Sotilgan")} />
        <Card label="📦 Buyurtmalar" value={orderList.length} />
        <Card
          label="🆕 Yangi buyurtmalar"
          value={orderList.filter((o) => o.status === "NEW").length}
        />
        <Card
          label="❤️ Mamnun mijozlar"
          value={orderList.filter((o) => o.status === "COMPLETED").length}
        />
        <Card label="⚙️ Tizim holati" value="Faol" tone="text-blue" />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button asChild className="rounded-full">
          <Link to="/admin/rabbits">Quyon qo‘shish</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/admin/cages">Qafas qo‘shish</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/admin/orders">Buyurtmalar</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/admin/faq">FAQ</Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h2 className="font-bold">So‘nggi buyurtmalar</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {orderList.slice(0, 5).map((order) => (
              <li
                key={order.id}
                className="flex items-center justify-between gap-2 border-b border-border pb-2"
              >
                <span className="truncate">
                  {order.customer_name} — {order.item_name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">{order.status}</span>
              </li>
            ))}
            {orderList.length === 0 && (
              <li className="text-muted-foreground">Hozircha buyurtmalar yo‘q.</li>
            )}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h2 className="font-bold">So‘nggi quyonlar</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {list.slice(0, 5).map((rabbit) => (
              <li
                key={rabbit.id}
                className="flex items-center justify-between gap-2 border-b border-border pb-2"
              >
                <span className="truncate">
                  {rabbit.name} — {formatPrice(rabbit.price)}
                </span>
                <StatusBadge status={rabbit.status} />
              </li>
            ))}
            {list.length === 0 && (
              <li className="text-muted-foreground">Hozircha quyonlar yo‘q.</li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
