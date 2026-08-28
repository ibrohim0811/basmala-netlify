import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "@/lib/db";

const schema = z.object({
  name: z.string().trim().min(2, "Ismingizni kiriting").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Telefon raqamini kiriting")
    .max(30)
    .regex(/^[+()\d\s-]+$/, "Telefon raqamini to'g'ri kiriting"),
  message: z.string().trim().min(5, "Xabar matnini kiriting").max(1000),
});

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: sendContactMessage,
    onSuccess: () => {
      setSent(true);
      setErrors({});
      toast.success("Xabaringiz yuborildi!", { description: "Tez orada bog‘lanamiz." });
    },
    onError: (error: Error) => toast.error("Xatolik", { description: error.message }),
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = schema.safeParse({
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      message: String(form.get("message") ?? ""),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    const formElement = event.currentTarget;
    mutation.mutate(parsed.data, {
      onSuccess: () => formElement.reset(),
    });
  };

  if (sent) {
    return (
      <div className="brand-card p-8 text-center shadow-soft">
        <p className="text-4xl">✅</p>
        <h3 className="mt-3 text-lg font-bold">Rahmat! Xabaringiz qabul qilindi.</h3>
        <p className="mt-1 text-sm text-muted-foreground">Tez orada siz bilan bog‘lanamiz.</p>
        <Button variant="outline" className="mt-5 rounded-full" onClick={() => setSent(false)}>
          Yana xabar yuborish
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="brand-card space-y-4 p-6 shadow-soft">
      <div className="space-y-1.5">
        <Label htmlFor="contact-name">Ism</Label>
        <Input id="contact-name" name="name" maxLength={100} placeholder="Ismingiz" />
        {errors["name"] && <p className="text-xs text-destructive">{errors["name"]}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="contact-phone">Telefon raqami</Label>
        <Input id="contact-phone" name="phone" maxLength={30} placeholder="+998 90 123 45 67" />
        {errors["phone"] && <p className="text-xs text-destructive">{errors["phone"]}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="contact-message">Xabar</Label>
        <Textarea
          id="contact-message"
          name="message"
          maxLength={1000}
          placeholder="Savolingizni yozing..."
        />
        {errors["message"] && <p className="text-xs text-destructive">{errors["message"]}</p>}
      </div>
      <Button type="submit" disabled={mutation.isPending} className="btn-brand w-full rounded-full">
        {mutation.isPending ? "Yuborilmoqda..." : "Xabar yuborish"}
      </Button>
    </form>
  );
}
