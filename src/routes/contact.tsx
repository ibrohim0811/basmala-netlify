import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Clock, Instagram, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { api } from "@/lib/db";
import { ContactForm } from "@/components/site/ContactForm";
import { createSeo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    createSeo({
      title: "Basmala Farm aloqa - quyon sotib olish bo'yicha bog'lanish",
      description:
        "Basmala Farm bilan bog'laning: quyon sotib olish, quyon parvarishi, qafaslar va maslahat uchun telefon, Telegram, Instagram va manzil.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const { data: s } = useQuery({ queryKey: ["settings"], queryFn: api.settings });
  const phone = s?.["phone"] ?? "+998 94 828 98 82";
  const telegram = s?.["telegram"] ?? "https://t.me/basmalafarm";
  const advice = s?.["advice_telegram"] ?? "@Aslbek9882";
  const instagram = s?.["instagram"] ?? "https://www.instagram.com/basmala_farm";
  const address = s?.["address"] ?? "Toshkent shahri, Olmazor tumani, Chuqursoy 16.";
  const hours = s?.["working_hours"] ?? "Har kuni 08:00-00:00";
  const maps =
    s?.["yandex_maps"] ?? "https://yandex.uz/maps/?text=Toshkent%20Olmazor%20Chuqursoy%2016";

  const items = [
    { icon: Phone, label: "Telefon", value: phone },
    { icon: Send, label: "Telegram", value: telegram },
    { icon: MessageCircle, label: "Maslahat", value: advice },
    { icon: Instagram, label: "Instagram", value: instagram },
    { icon: MapPin, label: "Manzil", value: address },
    { icon: Clock, label: "Ish vaqti", value: hours },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <Reveal>
        <h1 className="text-3xl font-extrabold md:text-4xl">Aloqa</h1>
        <p className="mt-2 text-muted-foreground">
          Savollaringiz bo'lsa, quyon sotib olish yoki parvarish bo'yicha bemalol murojaat qiling.
        </p>
      </Reveal>

      <div className="mt-8 grid min-w-0 gap-4 sm:grid-cols-2">
        {items.map((item, index) => (
          <Reveal key={item.label} delay={index * 50} className="min-w-0">
            <div className="flex h-full min-w-0 max-w-full items-start gap-3 brand-card p-5 shadow-soft">
              <span className="gradient-brand inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
                <item.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase text-muted-foreground">{item.label}</p>
                <p className="max-w-full break-all font-semibold [overflow-wrap:anywhere]">
                  {item.value}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-10">
          <h2 className="text-2xl font-extrabold">Xabar qoldiring</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Formani to'ldiring - administrator siz bilan bog'lanadi.
          </p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </div>
      </Reveal>

      <div className="mt-8 flex min-w-0 max-w-full flex-wrap gap-3">
        <Button asChild className="btn-brand rounded-full">
          <a href={`tel:${phone.replace(/\s/g, "")}`}>Qo'ng'iroq qilish</a>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <a href={telegram} target="_blank" rel="noreferrer">
            Telegram
          </a>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <a href={instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <a href={`https://t.me/${advice.replace("@", "")}`} target="_blank" rel="noreferrer">
            Maslahat olish
          </a>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <a href={maps} target="_blank" rel="noreferrer">
            Yandex Maps
          </a>
        </Button>
      </div>
    </div>
  );
}
