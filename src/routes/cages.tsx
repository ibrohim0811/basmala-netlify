import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { StatusBadge } from "@/components/site/StatusBadge";
import { OrderDialog } from "@/components/site/OrderDialog";
import { api, formatPrice } from "@/lib/db";
import { createSeo } from "@/lib/seo";

export const Route = createFileRoute("/cages")({
  head: () =>
    createSeo({
      title: "Quyon qafaslari - Basmala Farm",
      description:
        "Dekorativ quyonlar uchun qulay va bardoshli qafaslar. Basmala Farm'da quyon parvarishi uchun mos uy tanlang.",
      path: "/cages",
    }),
  component: CagesPage,
});

function CagesPage() {
  const { data, isLoading } = useQuery({ queryKey: ["cages"], queryFn: api.cages });
  const cages = data ?? [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <Reveal>
        <h1 className="text-3xl font-extrabold md:text-4xl">Qafaslar</h1>
        <p className="mt-2 text-muted-foreground">Quyoningiz uchun qulay va xavfsiz uy.</p>
      </Reveal>

      {isLoading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-72 rounded-3xl" />
          ))}
        </div>
      ) : cages.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-5xl">🧺</p>
          <p className="mt-3 font-semibold">Hozircha qafaslar qo'shilmagan</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cages.map((cage, index) => (
            <Reveal key={cage.id} delay={index * 60}>
              <article className="hover-lift flex h-full flex-col overflow-hidden brand-card">
                <div className="relative aspect-[4/3] overflow-hidden image-surface">
                  {cage.image ? (
                    <img
                      src={cage.image}
                      alt={`${cage.name} - dekorativ quyon uchun qafas`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-5xl">
                      🧺
                    </div>
                  )}
                  <div className="absolute left-3 top-3">
                    <StatusBadge status={cage.status} className="bg-background/90 backdrop-blur" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-bold">{cage.name}</h2>
                  <p className="text-sm text-muted-foreground">{cage.size}</p>
                  {cage.description && (
                    <p className="mt-2 text-sm text-muted-foreground">{cage.description}</p>
                  )}
                  <p className="mt-3 text-xl font-extrabold text-gradient">
                    {formatPrice(cage.price)}
                  </p>
                  <div className="mt-4">
                    {cage.status === "Mavjud" ? (
                      <OrderDialog itemName={cage.name} price={cage.price} cageId={cage.id} />
                    ) : (
                      <Button disabled className="w-full rounded-full">
                        {cage.status}
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
