import { createFileRoute } from "@tanstack/react-router";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { api, type Faq } from "@/lib/db";
import { useCrud, useDialogState } from "@/components/admin/crud";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/faq")({ component: AdminFaq });

function AdminFaq() {
  const { list, save, remove } = useCrud<Faq>("faqs", "faqs", () => api.faqs(true));
  const dialog = useDialogState<Faq>();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const question = String(form.get("question") ?? "").trim();
    if (!question) return;
    save.mutate(
      {
        ...(dialog.item ? { id: dialog.item.id } : {}),
        category: String(form.get("category") ?? ""),
        question,
        answer: String(form.get("answer") ?? ""),
        sort_order: Number(form.get("sort_order") ?? 0),
      },
      { onSuccess: () => dialog.setOpen(false) },
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">FAQ</h1>
        <Button className="rounded-full" onClick={() => dialog.openFor(null)}>
          <Plus className="mr-1 h-4 w-4" /> Qo‘shish
        </Button>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-60 rounded-2xl" />
      ) : (
        <div className="space-y-3">
          {(list.data ?? []).map((faq) => (
            <div
              key={faq.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span className="w-10 shrink-0 text-xs text-muted-foreground">#{faq.sort_order}</span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">{faq.category}</p>
                <p className="font-semibold">{faq.question}</p>
              </div>
              <Switch
                checked={faq.is_active}
                onCheckedChange={(checked) => save.mutate({ id: faq.id, is_active: checked })}
              />
              <Button size="icon" variant="outline" onClick={() => dialog.openFor(faq)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => remove.mutate(faq.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {(list.data ?? []).length === 0 && (
            <p className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
              Hozircha savollar yo‘q.
            </p>
          )}
        </div>
      )}

      <Dialog open={dialog.open} onOpenChange={dialog.setOpen}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{dialog.item ? "Savolni tahrirlash" : "Yangi savol"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="category">Kategoriya</Label>
              <Input
                id="category"
                name="category"
                defaultValue={dialog.item?.category ?? ""}
                maxLength={100}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="question">Savol</Label>
              <Input
                id="question"
                name="question"
                defaultValue={dialog.item?.question ?? ""}
                maxLength={300}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="answer">Javob</Label>
              <Textarea
                id="answer"
                name="answer"
                rows={6}
                defaultValue={dialog.item?.answer ?? ""}
                maxLength={3000}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sort_order">Tartib</Label>
              <Input
                id="sort_order"
                name="sort_order"
                type="number"
                defaultValue={dialog.item?.sort_order ?? 0}
              />
            </div>
            <Button type="submit" className="w-full rounded-full">
              Saqlash
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
