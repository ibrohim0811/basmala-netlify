import { createFileRoute } from "@tanstack/react-router";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { api, formatPrice, RABBIT_STATUSES, type Rabbit } from "@/lib/db";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/admin/rabbits")({ component: AdminRabbits });

function AdminRabbits() {
  const { list, save, remove } = useCrud<Rabbit>("rabbits", "rabbits", api.rabbits);
  const dialog = useDialogState<Rabbit>();
  const [main, setMain] = useState<string[]>([]);
  const [gallery, setGallery] = useState<string[]>([]);
  const [status, setStatus] = useState<string>("Mavjud");

  const openEditor = (rabbit: Rabbit | null) => {
    setMain(rabbit?.main_image ? [rabbit.main_image] : []);
    setGallery(rabbit?.gallery ?? []);
    setStatus(rabbit?.status ?? "Mavjud");
    dialog.openFor(rabbit);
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
        breed: String(form.get("breed") ?? "").trim(),
        age: String(form.get("age") ?? "").trim(),
        gender: String(form.get("gender") ?? "Erkak"),
        price: Number(form.get("price") ?? 0),
        description: String(form.get("description") ?? ""),
        status,
        main_image: main[0] ?? null,
        gallery,
      },
      { onSuccess: () => dialog.setOpen(false) },
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Quyonlar</h1>
        <Button className="rounded-full" onClick={() => openEditor(null)}>
          <Plus className="mr-1 h-4 w-4" /> Qo‘shish
        </Button>
      </div>

      {list.isLoading ? (
        <Skeleton className="h-60 rounded-2xl" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="p-3">Nomi</th>
                <th className="p-3">Zot</th>
                <th className="p-3">Narx</th>
                <th className="p-3">Holat</th>
                <th className="p-3 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {(list.data ?? []).map((rabbit) => (
                <tr key={rabbit.id} className="border-t border-border">
                  <td className="p-3 font-medium">{rabbit.name}</td>
                  <td className="p-3 text-muted-foreground">{rabbit.breed}</td>
                  <td className="p-3">{formatPrice(rabbit.price)}</td>
                  <td className="p-3">
                    <StatusBadge status={rabbit.status} />
                  </td>
                  <td className="p-3">
                    <div className="flex justify-end gap-2">
                      <Button size="icon" variant="outline" onClick={() => openEditor(rabbit)}>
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
                              {rabbit.name} butunlay o‘chiriladi.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Bekor qilish</AlertDialogCancel>
                            <AlertDialogAction onClick={() => remove.mutate(rabbit.id)}>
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
                    Hozircha quyonlar yo‘q.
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
            <DialogTitle>{dialog.item ? "Quyonni tahrirlash" : "Yangi quyon"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Nomi</Label>
              <Input id="name" name="name" defaultValue={dialog.item?.name ?? ""} maxLength={100} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="breed">Zot</Label>
                <Input
                  id="breed"
                  name="breed"
                  defaultValue={dialog.item?.breed ?? ""}
                  maxLength={80}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="age">Yosh</Label>
                <Input id="age" name="age" defaultValue={dialog.item?.age ?? ""} maxLength={40} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="gender">Jins</Label>
                <select
                  id="gender"
                  name="gender"
                  defaultValue={dialog.item?.gender ?? "Erkak"}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="Erkak">Erkak</option>
                  <option value="Urg‘ochi">Urg‘ochi</option>
                </select>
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
                maxLength={2000}
              />
            </div>
            <ImageUploader label="Asosiy rasm" value={main} onChange={setMain} />
            <ImageUploader label="Galereya" value={gallery} onChange={setGallery} multiple />
            <Button type="submit" disabled={save.isPending} className="w-full rounded-full">
              {save.isPending ? "Saqlanmoqda..." : "Saqlash"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
