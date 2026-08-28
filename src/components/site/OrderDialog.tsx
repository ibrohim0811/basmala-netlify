import { useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatPrice, sanitizeText } from "@/lib/db";

const schema = z.object({
  customer_name: z.string().trim().min(2, "Ismingizni kiriting").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Telefon raqamini kiriting")
    .max(30)
    .regex(/^[+()\d\s-]+$/, "Telefon raqamini to'g'ri kiriting"),
  telegram: z.string().trim().max(60).optional(),
  message: z.string().trim().max(1000).optional(),
});

type Props = {
  itemName: string;
  price: number;
  rabbitId?: string;
  cageId?: string;
  disabled?: boolean;
  trigger?: ReactNode;
};

export function OrderDialog({ itemName, price, rabbitId, cageId, disabled, trigger }: Props) {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof schema>) => {
      const { error } = await supabase.from("orders").insert({
        rabbit_id: rabbitId ?? null,
        cage_id: cageId ?? null,
        item_name: sanitizeText(itemName),
        price,
        customer_name: sanitizeText(values.customer_name),
        phone: sanitizeText(values.phone),
        telegram: values.telegram ? sanitizeText(values.telegram) : null,
        message: values.message ? sanitizeText(values.message) : null,
      });
      if (error) throw new Error(error.message);
      try {
        await fetch("/api/public/notify-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, item_name: itemName, price }),
        });
      } catch {
        /* notification is best-effort */
      }
    },
    onSuccess: () => {
      toast.success("Buyurtmangiz qabul qilindi!", {
        description: "Tez orada siz bilan bog‘lanamiz.",
      });
      setOpen(false);
      setErrors({});
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = schema.safeParse({
      customer_name: String(form.get("customer_name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      telegram: String(form.get("telegram") ?? ""),
      message: String(form.get("message") ?? ""),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button disabled={disabled} className="btn-brand w-full rounded-full">
            Buyurtma berish
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Buyurtma berish</DialogTitle>
          <DialogDescription>
            {itemName} — <span className="font-semibold text-foreground">{formatPrice(price)}</span>
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="customer_name">Ism</Label>
            <Input id="customer_name" name="customer_name" maxLength={100} placeholder="Ismingiz" />
            {errors["customer_name"] && (
              <p className="text-xs text-destructive">{errors["customer_name"]}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Telefon raqami</Label>
            <Input id="phone" name="phone" maxLength={30} placeholder="+998 90 123 45 67" />
            {errors["phone"] && <p className="text-xs text-destructive">{errors["phone"]}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="telegram">Telegram username</Label>
            <Input id="telegram" name="telegram" maxLength={60} placeholder="@username" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="message">Izoh</Label>
            <Textarea
              id="message"
              name="message"
              maxLength={1000}
              placeholder="Qo‘shimcha izoh..."
            />
          </div>
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="btn-brand w-full rounded-full"
          >
            {mutation.isPending ? "Yuborilmoqda..." : "Yuborish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
