import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/site/StatusBadge";
import { OrderDialog } from "@/components/site/OrderDialog";
import { formatPrice, type Rabbit } from "@/lib/db";

export function RabbitCard({ rabbit }: { rabbit: Rabbit }) {
  const available = rabbit.status === "Mavjud";

  return (
    <article className="hover-lift flex h-full flex-col overflow-hidden brand-card">
      <div className="relative aspect-[4/3] overflow-hidden image-surface">
        {rabbit.main_image ? (
          <img
            src={rabbit.main_image}
            alt={`${rabbit.name} ${rabbit.breed} quyon - Basmala Farm`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl">🐇</div>
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={rabbit.status} className="bg-background/90 backdrop-blur" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{rabbit.name}</h3>
        <p className="text-sm text-muted-foreground">
          {[rabbit.breed, rabbit.age, rabbit.gender].filter(Boolean).join(" • ")}
        </p>
        <p className="mt-3 text-xl font-extrabold text-gradient">{formatPrice(rabbit.price)}</p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="outline" className="flex-1 rounded-full">
            <Link to="/rabbits/$id" params={{ id: rabbit.id }}>
              Quyonni ko'rish
            </Link>
          </Button>
          {available ? (
            <div className="flex-1">
              <OrderDialog itemName={rabbit.name} price={rabbit.price} rabbitId={rabbit.id} />
            </div>
          ) : (
            <Button disabled className="flex-1 rounded-full">
              {rabbit.status}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
