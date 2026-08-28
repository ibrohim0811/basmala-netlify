import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { api, formatPrice, ORDER_STATUSES, type Order } from "@/lib/db";
import { useCrud } from "@/components/admin/crud";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/admin/orders")({ component: AdminOrders });

const ANY = "__all__";

function AdminOrders() {
  const { list, save, remove } = useCrud<Order>("orders", "orders", api.orders);
  const [filter, setFilter] = useState(ANY);

  const orders = (list.data ?? []).filter((o) => filter === ANY || o.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Buyurtmalar</h1>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>Barchasi</SelectItem>
            {ORDER_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-60 rounded-2xl" />
      ) : orders.length === 0 ? (
        <p className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
          Buyurtmalar topilmadi.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {orders.map((order) => (
            <article
              key={order.id}
              className="animate-fade-up rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate font-bold">{order.customer_name}</h2>
                  <p className="text-sm text-muted-foreground">{order.phone}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("uz-UZ")}
                </span>
              </div>
              <dl className="mt-3 space-y-1 text-sm">
                <div>
                  <span className="text-muted-foreground">Mahsulot: </span>
                  {order.item_name}
                </div>
                <div>
                  <span className="text-muted-foreground">Narx: </span>
                  {formatPrice(order.price)}
                </div>
                {order.telegram && (
                  <div>
                    <span className="text-muted-foreground">Telegram: </span>
                    {order.telegram}
                  </div>
                )}
                {order.message && (
                  <div>
                    <span className="text-muted-foreground">Izoh: </span>
                    {order.message}
                  </div>
                )}
              </dl>
              <div className="mt-4 flex items-center gap-2">
                <Select
                  value={order.status}
                  onValueChange={(value) => save.mutate({ id: order.id, status: value })}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ORDER_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button size="icon" variant="outline">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Buyurtma o‘chirilsinmi?</AlertDialogTitle>
                      <AlertDialogDescription>Bu amalni qaytarib bo‘lmaydi.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
                      <AlertDialogAction onClick={() => remove.mutate(order.id)}>
                        O‘chirish
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
