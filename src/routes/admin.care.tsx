import { createFileRoute } from "@tanstack/react-router";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { api, type CareService } from "@/lib/db";
import { useCrud, useDialogState } from "@/components/admin/crud";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/care")({ component: AdminCare });

function AdminCare() {
  const { list, save, remove } = useCrud<CareService>("care_services", "care", () =>
    api.care(true),
  );
  const dialog = useDialogState<CareService>();
  const queryClient = useQueryClient();
  const settings = useQuery({ queryKey: ["settings"], queryFn: api.settings });

  const saveText = useMutation({
    mutationFn: async (values: { key: string; value: string }[]) => {
      const { error } = await supabase.from("site_settings").upsert(values);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Saqlandi");
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    save.mutate(
      {
        ...(dialog.item ? { id: dialog.item.id } : {}),
        icon: String(form.get("icon") ?? "🩺"),
        title: String(form.get("title") ?? "").trim(),
        description: String(form.get("description") ?? ""),
        sort_order: Number(form.get("sort_order") ?? 0),
      },
      { onSuccess: () => dialog.setOpen(false) },
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Basmala Farm Care</h1>

      <form
        className="space-y-4 rounded-2xl border border-border bg-card p-5"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          saveText.mutate([
            { key: "care_headline", value: String(form.get("care_headline") ?? "") },
            { key: "care_text", value: String(form.get("care_text") ?? "") },
          ]);
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="care_headline">Sarlavha</Label>
          <Input
            id="care_headline"
            name="care_headline"
            defaultValue={settings.data?.["care_headline"] ?? ""}
            maxLength={300}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="care_text">Matn</Label>
          <Textarea
            id="care_text"
            name="care_text"
            rows={4}
            defaultValue={settings.data?.["care_text"] ?? ""}
            maxLength={2000}
          />
        </div>
        <Button type="submit" className="rounded-full">
          Saqlash
        </Button>
      </form>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Xizmatlar</h2>
        <Button className="rounded-full" onClick={() => dialog.openFor(null)}>
          <Plus className="mr-1 h-4 w-4" /> Qo‘shish
        </Button>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-40 rounded-2xl" />
      ) : (
        <div className="space-y-3">
          {(list.data ?? []).map((service) => (
            <div
              key={service.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span className="text-2xl">{service.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{service.title}</p>
                <p className="truncate text-sm text-muted-foreground">{service.description}</p>
              </div>
              <Switch
                checked={service.is_active}
                onCheckedChange={(checked) => save.mutate({ id: service.id, is_active: checked })}
              />
              <Button size="icon" variant="outline" onClick={() => dialog.openFor(service)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => remove.mutate(service.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialog.open} onOpenChange={dialog.setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{dialog.item ? "Xizmatni tahrirlash" : "Yangi xizmat"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="icon">Ikonka (emoji)</Label>
              <Input id="icon" name="icon" defaultValue={dialog.item?.icon ?? "🩺"} maxLength={8} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="title">Sarlavha</Label>
              <Input
                id="title"
                name="title"
                defaultValue={dialog.item?.title ?? ""}
                maxLength={150}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Tavsif</Label>
              <Textarea
                id="description"
                name="description"
                defaultValue={dialog.item?.description ?? ""}
                maxLength={1000}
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
