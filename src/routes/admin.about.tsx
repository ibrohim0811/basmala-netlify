import { createFileRoute } from "@tanstack/react-router";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { api, type AboutSection } from "@/lib/db";
import { useCrud, useDialogState } from "@/components/admin/crud";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/about")({ component: AdminAbout });

function AdminAbout() {
  const { list, save, remove } = useCrud<AboutSection>("about_sections", "about", () =>
    api.about(true),
  );
  const dialog = useDialogState<AboutSection>();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save.mutate(
      {
        ...(dialog.item ? { id: dialog.item.id } : {}),
        title: String(form.get("title") ?? ""),
        body: String(form.get("body") ?? ""),
        sort_order: Number(form.get("sort_order") ?? 0),
      },
      { onSuccess: () => dialog.setOpen(false) },
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Biz haqimizda</h1>
        <Button className="rounded-full" onClick={() => dialog.openFor(null)}>
          <Plus className="mr-1 h-4 w-4" /> Qo‘shish
        </Button>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-60 rounded-2xl" />
      ) : (
        <div className="space-y-3">
          {(list.data ?? []).map((section) => (
            <div
              key={section.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span className="w-10 shrink-0 text-xs text-muted-foreground">
                #{section.sort_order}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{section.title || "(sarlavhasiz)"}</p>
                <p className="truncate text-sm text-muted-foreground">{section.body}</p>
              </div>
              <Switch
                checked={section.is_active}
                onCheckedChange={(checked) => save.mutate({ id: section.id, is_active: checked })}
              />
              <Button size="icon" variant="outline" onClick={() => dialog.openFor(section)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => remove.mutate(section.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialog.open} onOpenChange={dialog.setOpen}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{dialog.item ? "Bo‘limni tahrirlash" : "Yangi bo‘lim"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">Sarlavha</Label>
              <Input
                id="title"
                name="title"
                defaultValue={dialog.item?.title ?? ""}
                maxLength={200}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="body">Matn</Label>
              <Textarea
                id="body"
                name="body"
                rows={8}
                defaultValue={dialog.item?.body ?? ""}
                maxLength={5000}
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
