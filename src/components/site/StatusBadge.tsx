import { cn } from "@/lib/utils";

const MAP: Record<string, string> = {
  Mavjud: "bg-secondary/12 text-secondary ring-1 ring-secondary/25",
  Band: "bg-orange/18 text-[#a4561c] ring-1 ring-orange/35",
  Sotilgan: "bg-muted text-muted-foreground ring-1 ring-border",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        MAP[status] ?? "bg-muted text-muted-foreground",
        className,
      )}
    >
      {status}
    </span>
  );
}
