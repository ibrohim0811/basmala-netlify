import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { Reveal } from "@/components/site/Reveal";
import { api } from "@/lib/db";
import { createSeo } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () =>
    createSeo({
      title: "Quyonlar FAQ - Basmala Farm savol-javob",
      description:
        "Basmala Farm savol-javoblari: quyonlar, dekorativ zotlar, parvarish, oziqlantirish va quyon sotib olish bo'yicha foydali javoblar.",
      path: "/faq",
    }),
  component: FaqPage,
});

function FaqPage() {
  const { data, isLoading } = useQuery({ queryKey: ["faqs"], queryFn: () => api.faqs() });
  const faqs = data ?? [];
  const categories = [...new Set(faqs.map((f) => f.category || "Umumiy"))];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <Reveal>
        <h1 className="text-3xl font-extrabold md:text-4xl">Savol-javob</h1>
        <p className="mt-2 text-muted-foreground">
          Quyon tanlash, saqlash va parvarish bo'yicha eng ko'p so'raladigan savollar.
        </p>
      </Reveal>

      <div className="mt-6 rounded-2xl border border-orange/40 bg-orange/10 p-4 text-sm">
        <strong>Muhim:</strong> quyonlarga o'zboshimchalik bilan dori berish xavfli bo'lishi mumkin.
        Preparat va dozani quyonning holatiga qarab mutaxassis belgilashi kerak.
      </div>

      {isLoading ? (
        <div className="mt-8 space-y-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-14 rounded-2xl" />
          ))}
        </div>
      ) : faqs.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">Hozircha savollar qo'shilmagan.</p>
      ) : (
        categories.map((category, index) => (
          <Reveal key={category} delay={index * 50}>
            <section className="mt-10">
              <h2 className="text-xl font-bold text-gradient">{category}</h2>
              <Accordion type="single" collapsible className="mt-3">
                {faqs
                  .filter((f) => (f.category || "Umumiy") === category)
                  .map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      className="mb-3 overflow-hidden rounded-2xl border border-border bg-card px-4 transition-colors data-[state=open]:border-secondary/35 data-[state=open]:bg-tint-purple"
                    >
                      <AccordionTrigger className="text-left font-semibold text-primary no-underline hover:no-underline [&[data-state=open]>svg]:text-secondary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="whitespace-pre-line text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>
            </section>
          </Reveal>
        ))
      )}
    </div>
  );
}
