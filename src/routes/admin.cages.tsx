import { createFileRoute } from "@tanstack/react-router";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { api, formatPrice, RABBIT_STATUSES, type Cage } from "@/lib/db";
import { useCrud, useDialogState } from "@/components/admin/crud";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/site/StatusBadge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

export const Route = createFileRoute("/admin/cages")({ component: AdminCages });

function AdminCages() {
  const { list, save, remove } = useCrud<Cage>("cages", "cages", api.cages);
  const dialog = useDialogState<Cage>();
  const [image, setImage] = useState<string[]>([]);
  const [status, setStatus] = useState("Mavjud");

  const openEditor = (cage: Cage | null) => {
    setImage(cage?.image ? [cage.image] : []);
    setStatus(cage?.status ?? "Mavjud");
    dialog.openFor(cage);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    if (!name) return;
    save.mutate(
      {
        ...(dialog.item ? { id: dialog.item.id } : {}),
        name,
        price: Number(form.get("price") ?? 0),
        size: String(form.get("size") ?? ""),
        description: String(form.get("description") ?? ""),
        image: image[0] ?? null,
        status,
      },
      { onSuccess: () => dialog.setOpen(false) },
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Qafaslar</h1>
        <Button className="rounded-full" onClick={() => openEditor(null)}>
          <Plus className="mr-1 h-4 w-4" /> Qo‘shish
        </Button>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-60 rounded-2xl" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="p-3">Nomi</th>
                <th className="p-3">O‘lcham</th>
                <th className="p-3">Narx</th>
                <th className="p-3">Holat</th>
                <th className="p-3 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {(list.data ?? []).map((cage) => (
                <tr key={cage.id} className="border-t border-border">
                  <td className="p-3 font-medium">{cage.name}</td>
                  <td className="p-3 text-muted-foreground">{cage.size}</td>
                  <td className="p-3">{formatPrice(cage.price)}</td>
                  <td className="p-3">
                    <StatusBadge status={cage.status} />
                  </td>
                  <td className="p-3">
                    <div className="flex justify-end gap-2">
                      <Button size="icon" variant="outline" onClick={() => openEditor(cage)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="icon" variant="outline">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>O‘chirilsinmi?</AlertDialogTitle>
                            <AlertDialogDescription>
                              {cage.name} o‘chiriladi.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
                            <AlertDialogAction onClick={() => remove.mutate(cage.id)}>
                              O‘chirish
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))}
              {(list.data ?? []).length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    Hozircha qafaslar yo‘q.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={dialog.open} onOpenChange={dialog.setOpen}>
        <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{dialog.item ? "Qafasni tahrirlash" : "Yangi qafas"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Nomi</Label>
              <Input id="name" name="name" defaultValue={dialog.item?.name ?? ""} maxLength={100} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="size">O‘lcham</Label>
                <Input
                  id="size"
                  name="size"
                  defaultValue={dialog.item?.size ?? ""}
                  maxLength={60}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="price">Narx</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min={0}
                  defaultValue={dialog.item?.price ?? 0}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Holat</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RABBIT_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
            <ImageUploader label="Rasm" value={image} onChange={setImage} />
            <Button type="submit" disabled={save.isPending} className="w-full rounded-full">
              Saqlash
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
