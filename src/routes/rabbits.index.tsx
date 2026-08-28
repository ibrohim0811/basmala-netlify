import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RabbitCard } from "@/components/site/RabbitCard";
import { Reveal } from "@/components/site/Reveal";
import { api } from "@/lib/db";
import { createSeo } from "@/lib/seo";
import { rankRabbits, SEARCH_SUGGESTIONS } from "@/lib/search";

export const Route = createFileRoute("/rabbits/")({
  validateSearch: (search: Record<string, unknown>): { search?: string } => {
    const value = search["search"];
    return typeof value === "string" && value.trim() ? { search: value.slice(0, 80) } : {};
  },
  head: () =>
    createSeo({
      title: "Quyonlar sotiladi - Basmala Farm katalogi",
      description:
        "Basmala Farm quyonlar katalogi: dekorativ va mini quyon sotiladi, zot, yosh, jins va narx bo'yicha quyon sotib olish.",
      path: "/rabbits",
    }),
  component: RabbitsPage,
});

const ANY = "__all__";

function RabbitsPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["rabbits"], queryFn: api.rabbits });
  const navigate = useNavigate({ from: "/rabbits/" });
  const routeSearch = Route.useSearch();
  const [search, setSearch] = useState(routeSearch.search ?? "");
  const [breed, setBreed] = useState(ANY);
  const [gender, setGender] = useState(ANY);
  const [age, setAge] = useState(ANY);
  const [status, setStatus] = useState(ANY);
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("new");

  const rabbits = useMemo(() => data ?? [], [data]);
  const breeds = useMemo(
    () => [...new Set(rabbits.map((r) => r.breed).filter(Boolean))],
    [rabbits],
  );
  const ages = useMemo(() => [...new Set(rabbits.map((r) => r.age).filter(Boolean))], [rabbits]);

  useEffect(() => {
    setSearch(routeSearch.search ?? "");
  }, [routeSearch.search]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void navigate({
        search: search.trim() ? { search: search.trim() } : {},
        replace: true,
      });
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [navigate, search]);

  const filtered = useMemo(() => {
    const limit = Number(maxPrice) || Infinity;
    const ranked = rankRabbits(rabbits, search);
    const list = ranked.filter((r) => {
      if (breed !== ANY && r.breed !== breed) return false;
      if (gender !== ANY && r.gender !== gender) return false;
      if (age !== ANY && r.age !== age) return false;
      if (status !== ANY && r.status !== status) return false;
      if (r.price > limit) return false;
      return true;
    });
    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "new") list.sort((a, b) => b.created_at.localeCompare(a.created_at));
    return list;
  }, [rabbits, search, breed, gender, age, status, maxPrice, sort]);

  const resetFilters = () => {
    setSearch("");
    setBreed(ANY);
    setGender(ANY);
    setAge(ANY);
    setStatus(ANY);
    setMaxPrice("");
    setSort("new");
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <Reveal>
        <h1 className="text-3xl font-extrabold md:text-4xl">
          Quyonlar sotiladi - Basmala Farm katalogi
        </h1>
        <p className="mt-2 text-muted-foreground">
          Sizga mos quyonni tanlang. Quyon sotib olishdan oldin zoti, yoshi, jinsi, narxi va
          holatini solishtiring.
        </p>
      </Reveal>

      <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
        <h2 className="text-xl font-bold">Basmala quyon tanlovi</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Bu sahifada Basmala Farm jamoasi parvarish qilayotgan quyonlar ko'rsatiladi. Quyonlar
          sotiladi bo'limida mavjud, band yoki sotilgan holatini ko'rib, o'zingizga mos dekorativ
          quyonni tanlashingiz mumkin. Ushbu quyonlar sotiladi katalogi haqiqiy mavjudlik holati
          bilan yangilanadi.
        </p>
      </section>

      <div className="mt-8 brand-card p-4 shadow-soft md:p-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Masalan: top 10, mini quyon, Niderland..."
            className="h-12 pl-9 text-base md:text-sm"
            maxLength={80}
            autoComplete="off"
            enterKeyHint="search"
          />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <Select value={breed} onValueChange={setBreed}>
            <SelectTrigger>
              <SelectValue placeholder="Zot" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Barcha zotlar</SelectItem>
              {breeds.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger>
              <SelectValue placeholder="Jins" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Barcha jins</SelectItem>
              <SelectItem value="Erkak">Erkak</SelectItem>
              <SelectItem value="Urg'ochi">Urg'ochi</SelectItem>
            </SelectContent>
          </Select>
          <Select value={age} onValueChange={setAge}>
            <SelectTrigger>
              <SelectValue placeholder="Yosh" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Barcha yosh</SelectItem>
              {ages.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Holat" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Barcha holat</SelectItem>
              <SelectItem value="Mavjud">Mavjud</SelectItem>
              <SelectItem value="Band">Band</SelectItem>
              <SelectItem value="Sotilgan">Sotilgan</SelectItem>
            </SelectContent>
          </Select>
          <Input
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ""))}
            placeholder="Maks. narx"
            inputMode="numeric"
          />
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger>
              <SelectValue placeholder="Saralash" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">Yangi qo'shilgan</SelectItem>
              <SelectItem value="price_asc">Arzon → qimmat</SelectItem>
              <SelectItem value="price_desc">Qimmat → arzon</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Tavsiyalar:
          </span>
          {SEARCH_SUGGESTIONS.slice(0, 4).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSearch(item)}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-secondary/40 hover:bg-accent hover:text-accent-foreground"
            >
              {item}
            </button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="rounded-full"
            onClick={resetFilters}
          >
            <RefreshCw className="mr-1 h-3.5 w-3.5" /> Tozalash
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-10 rounded-2xl border border-destructive/20 bg-destructive/10 p-5 text-center text-sm text-destructive">
          <p className="font-semibold">Ma'lumotlarni yuklashda xatolik yuz berdi.</p>
          <p className="mt-1 text-destructive/80">
            Internet yoki Supabase sozlamalarini tekshirib, qayta urinib ko'ring.
          </p>
        </div>
      )}

      {isLoading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-80 rounded-3xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-border bg-card px-5 py-12 text-center shadow-soft">
          <Search className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-4 text-lg font-semibold">Hech narsa topilmadi</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            So'rovni qisqartirib ko'ring yoki quyidagi tavsiyalardan birini tanlang.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {SEARCH_SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSearch(item)}
                className="rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:bg-accent/80"
              >
                {item}
              </button>
            ))}
          </div>
          <Button type="button" className="mt-6 rounded-full" onClick={resetFilters}>
            Barcha filtrlarni tozalash
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((rabbit, index) => (
            <Reveal key={rabbit.id} delay={Math.min(index, 6) * 60}>
              <RabbitCard rabbit={rabbit} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
