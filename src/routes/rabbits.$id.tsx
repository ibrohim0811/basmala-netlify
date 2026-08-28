import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/site/StatusBadge";
import { OrderDialog } from "@/components/site/OrderDialog";
import { api, formatPrice, type Rabbit } from "@/lib/db";
import { cn } from "@/lib/utils";
import { createSeo } from "@/lib/seo";

function shortText(value: string, max = 150) {
  const text = value.replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}...`;
}

function rabbitDescription(rabbit: Rabbit | null) {
  if (!rabbit) return "Basmala Farm katalogida quyon haqida batafsil ma'lumot.";
  const parts = [
    `${rabbit.name} - ${rabbit.breed} zoti`,
    rabbit.age,
    rabbit.gender,
    `${formatPrice(rabbit.price)}`,
    rabbit.status,
  ].filter(Boolean);
  const details = parts.join(", ");
  return shortText(
    `${details}. Basmala Farm'da quyon sotib olishdan oldin tavsif, rasmlar va holatni ko'ring. ${rabbit.description}`,
  );
}

function rabbitJsonLd(rabbit: Rabbit | null) {
  if (!rabbit) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${rabbit.name} - ${rabbit.breed} quyon`,
    brand: { "@type": "Brand", name: "Basmala Farm" },
    category: "Decorative rabbit",
    description: rabbitDescription(rabbit),
    ...(rabbit.main_image ? { image: rabbit.main_image } : {}),
    offers: {
      "@type": "Offer",
      price: rabbit.price,
      priceCurrency: "UZS",
      availability:
        rabbit.status === "Mavjud" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
}

export const Route = createFileRoute("/rabbits/$id")({
  loader: async ({ context, params }) =>
    context.queryClient.ensureQueryData({
      queryKey: ["rabbit", params.id],
      queryFn: () => api.rabbit(params.id),
    }),
  head: ({ loaderData, params }) => {
    const rabbit = loaderData ?? null;
    const jsonLd = rabbitJsonLd(rabbit);
    return createSeo({
      title: rabbit
        ? `${rabbit.name} ${rabbit.breed} quyon - Basmala Farm`
        : "Quyon haqida - Basmala Farm",
      description: rabbitDescription(rabbit),
      path: `/rabbits/${params.id}`,
      ...(rabbit?.main_image ? { image: rabbit.main_image } : {}),
      ...(jsonLd ? { jsonLd } : {}),
    });
  },
  component: RabbitDetail,
});

function RabbitDetail() {
  const { id } = Route.useParams();
  const loaderRabbit = Route.useLoaderData();
  const { data = loaderRabbit, isLoading } = useQuery({
    queryKey: ["rabbit", id],
    queryFn: () => api.rabbit(id),
    initialData: loaderRabbit ?? undefined,
  });
  const [active, setActive] = useState(0);

  if (isLoading) {
    return (
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
        <Skeleton className="aspect-square rounded-3xl" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="text-5xl">🐇</p>
        <h1 className="mt-4 text-2xl font-bold">Quyon topilmadi</h1>
        <Button asChild className="mt-6 rounded-full">
          <Link to="/rabbits">Katalogga qaytish</Link>
        </Button>
      </div>
    );
  }

  const images = [data.main_image, ...(data.gallery ?? [])].filter(Boolean) as string[];
  const available = data.status === "Mavjud";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <Link
        to="/rabbits"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Quyonlar katalogi
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="animate-scale-in">
          <div className="aspect-square overflow-hidden rounded-[2rem] border border-border image-surface shadow-card">
            {images[active] ? (
              <img
                key={images[active]}
                src={images[active]}
                alt={`${data.name} ${data.breed} quyon - Basmala Farm`}
                className="animate-fade-in h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-7xl">🐇</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-3">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "aspect-square overflow-hidden rounded-xl border-2 transition-all",
                    index === active
                      ? "border-secondary"
                      : "border-transparent opacity-70 hover:opacity-100",
                  )}
                >
                  <img
                    src={src}
                    alt={`${data.name} quyon rasmi ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="animate-fade-up">
          <StatusBadge status={data.status} />
          <h1 className="mt-3 text-4xl font-extrabold">{data.name}</h1>
          <p className="mt-2 text-sm font-semibold text-muted-foreground">
            Basmala Farm'dagi {data.breed} zotli quyon
          </p>
          <p className="mt-4 text-3xl font-extrabold text-gradient">{formatPrice(data.price)}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            {[
              ["Zot", data.breed],
              ["Yosh", data.age],
              ["Jins", data.gender],
              ["Holat", data.status],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-4">
                <dt className="text-xs uppercase text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-semibold">{value || "-"}</dd>
              </div>
            ))}
          </dl>

          {data.description && (
            <p className="mt-6 whitespace-pre-line leading-relaxed text-muted-foreground">
              {data.description}
            </p>
          )}

          <section className="mt-6 rounded-2xl border border-border bg-card p-4">
            <h2 className="text-lg font-bold">Quyon sotib olish ma'lumoti</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Agar bu quyon mavjud bo'lsa, Basmala Farm jamoasi buyurtmani qabul qilib, parvarish va
              mos sharoit bo'yicha maslahat beradi.
            </p>
          </section>

          <div className="mt-8">
            {available ? (
              <OrderDialog itemName={data.name} price={data.price} rabbitId={data.id} />
            ) : (
              <Button disabled className="w-full rounded-full">
                {data.status}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
