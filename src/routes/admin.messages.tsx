import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { CONTACT_STATUSES, listContactMessages, type ContactMessage } from "@/lib/db";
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

export const Route = createFileRoute("/admin/messages")({ component: AdminMessages });

const ANY = "__all__";

function AdminMessages() {
  const { list, save, remove } = useCrud<ContactMessage>(
    "contact_messages",
    "contact_messages",
    listContactMessages,
  );
  const [filter, setFilter] = useState(ANY);

  const messages = (list.data ?? []).filter((m) => filter === ANY || m.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Murojaatlar</h1>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>Barchasi</SelectItem>
            {CONTACT_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-60 rounded-2xl" />
      ) : messages.length === 0 ? (
        <p className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
          Murojaatlar topilmadi.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {messages.map((item) => (
            <article
              key={item.id}
              className="animate-fade-up rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate font-bold">{item.name}</h2>
                  <p className="text-sm text-muted-foreground">{item.phone}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {new Date(item.created_at).toLocaleDateString("uz-UZ")}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm">{item.message}</p>
              <div className="mt-4 flex items-center gap-2">
                <Select
                  value={item.status}
                  onValueChange={(value) => save.mutate({ id: item.id, status: value })}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CONTACT_STATUSES.map((s) => (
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
                      <AlertDialogTitle>Murojaat o‘chirilsinmi?</AlertDialogTitle>
                      <AlertDialogDescription>Bu amalni qaytarib bo‘lmaydi.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
                      <AlertDialogAction onClick={() => remove.mutate(item.id)}>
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
