import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Reveal } from "@/components/site/Reveal";
import { api } from "@/lib/db";
import { createSeo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    createSeo({
      title: "Basmala Farm haqida - Uzbekistan quyon farm",
      description:
        "Basmala Farm tarixi: 2018-yildan beri quyonchilik tajribasi, dekorativ quyonlar nasli va mas'uliyatli parvarish.",
      path: "/about",
    }),
  component: AboutPage,
});

const TIMELINE = [
  { year: "2018", label: "Quyonchilik boshlandi" },
  { year: "2023", label: "Basmala Farm" },
  { year: "10+", label: "Dekorativ zotlar" },
  { year: "1000+", label: "Yetkazilgan quyonlar" },
  { year: "500+", label: "Mamnun mijozlar" },
];

function AboutPage() {
  const { data, isLoading } = useQuery({ queryKey: ["about"], queryFn: () => api.about() });

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <Reveal>
        <h1 className="text-3xl font-extrabold md:text-4xl">Biz haqimizda</h1>
        <p className="mt-2 whitespace-pre-line text-muted-foreground">
          {"2018-yildan beri quyonchilikka mehr,\n2023-yildan beri - Basmala Farm"}
        </p>
      </Reveal>

      {isLoading ? (
        <div className="mt-10 space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-40 rounded-3xl" />
          ))}
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {(data ?? []).map((section, index) => (
            <Reveal key={section.id} delay={index * 60}>
              <article className="brand-card p-6 shadow-soft">
                {section.title && <h2 className="text-xl font-bold">{section.title}</h2>}
                <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      )}

      <Reveal>
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold">Bizning yo'limiz</h2>
          <ol className="mt-6 space-y-4 border-l-2 border-border pl-6">
            {TIMELINE.map((item) => (
              <li key={item.year} className="relative">
                <span className="gradient-brand absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full" />
                <p className="text-lg font-extrabold text-gradient">{item.year}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>
    </div>
  );
}
