import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { api } from "@/lib/db";
import { createSeo } from "@/lib/seo";

export const Route = createFileRoute("/care")({
  head: () =>
    createSeo({
      title: "Basmala Farm Care - quyon parvarishi va maslahat",
      description:
        "Quyon sotib olishdan keyin ham Basmala Farm Care: profilaktika, parvarish, maslahat va veterinariya yordamini tashkil qilish.",
      path: "/care",
    }),
  component: CarePage,
});

function CarePage() {
  const { data: services, isLoading } = useQuery({ queryKey: ["care"], queryFn: () => api.care() });
  const { data: settings } = useQuery({ queryKey: ["settings"], queryFn: api.settings });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <Reveal>
        <div className="gradient-brand rounded-[2rem] px-6 py-12 text-center text-primary-foreground shadow-card">
          <h1 className="text-3xl font-extrabold md:text-4xl">Basmala Farm Care</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/95">
            {settings?.["care_headline"] ??
              "Quyoningizni sotib olganingizdan keyin ham yolg'iz qoldirmaymiz."}
          </p>
        </div>
      </Reveal>

      <Reveal>
        <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted-foreground">
          {settings?.["care_text"] ??
            "Quyoningizda muammo yuzaga kelsa, Basmala Farm bilan bog'laning."}
        </p>
      </Reveal>

      {isLoading ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-40 rounded-3xl" />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(services ?? []).map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className="hover-lift h-full brand-card p-6 shadow-soft">
                <span className="text-3xl">{service.icon}</span>
                <h2 className="mt-3 text-lg font-bold">{service.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <div className="mt-12 text-center">
        <Button asChild size="lg" className="btn-brand rounded-full">
          <Link to="/contact">Maslahat olish</Link>
        </Button>
      </div>
    </div>
  );
}
