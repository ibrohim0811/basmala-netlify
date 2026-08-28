import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  HeartHandshake,
  Home,
  MessageCircle,
  Rabbit,
  ShieldCheck,
  Stethoscope,
  Gift,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { RabbitCard } from "@/components/site/RabbitCard";
import { api } from "@/lib/db";
import { createSeo, siteJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    createSeo({
      title: "Basmala Farm - quyon farm va dekorativ quyonlar",
      description:
        "Basmala Farm Uzbekistan: sog'lom dekorativ quyonlar, quyon sotib olish, qafaslar va parvarish bo'yicha ishonchli quyon farm.",
      path: "/",
      image: "/favicon.png",
      jsonLd: siteJsonLd(),
    }),
  component: Index,
});

function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    const duration = 1400;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, run]);
  return value;
}

function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setRun(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const rabbits = useCountUp(1000, run);
  const clients = useCountUp(500, run);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-4 sm:max-w-sm">
      <div className="rounded-2xl border border-border bg-card p-4 text-center shadow-soft">
        <p className="text-2xl font-extrabold text-gradient">{rabbits}+</p>
        <p className="text-xs text-muted-foreground">quyon</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4 text-center shadow-soft">
        <p className="text-2xl font-extrabold text-gradient">{clients}+</p>
        <p className="text-xs text-muted-foreground">mamnun mijoz</p>
      </div>
    </div>
  );
}

const REASONS = [
  {
    icon: HeartHandshake,
    title: "Biznesimiz - ishonchdan boshlanadi",
    body: "Basmala Farm biz uchun shunchaki quyon sotadigan joy emas. Bu yillar davomida mehr bilan yaratgan brendimiz. Biz o'z nomimizni qadrlaymiz. Shuning uchun har bir mijozga halol munosabatda bo'lish, sog'lom quyonlarni taklif qilish va xariddan keyin ham yonida bo'lishni o'zimizning mas'uliyatimiz deb bilamiz.",
  },
  {
    icon: Rabbit,
    title: "Tajribali maslahat",
    body: "Qaysi zot sizga mos? Qanday yem berish kerak? Uyda qanday sharoit yaratish kerak? Quyon tanlashdan boshlab, uni parvarish qilishgacha tajribali mutaxassislarimiz yordam beradi.",
  },
  {
    icon: Gift,
    title: "Shunchaki quyon emas - tayyor boshlanish",
    body: "Quyoningizni olganingizda maxsus yem, parvarish bo'yicha qo'llanma, chiroyli savatcha va kerakli tavsiyalar bilan birga topshiramiz.",
  },
  {
    icon: MessageCircle,
    title: "Xariddan keyin ham aloqadamiz",
    body: "Savollaringiz bo'lsa, istalgan vaqtda yozing - javobsiz qoldirmaymiz.",
  },
  {
    icon: Stethoscope,
    title: "Veterinariya xizmati",
    body: "Zarur bo'lganda veterinariya yordamini tashkil qilishda ko'maklashamiz.",
  },
  {
    icon: Home,
    title: "Hammasi bir joyda",
    body: "Tanlash, xarid qilish, parvarish, maslahat va veterinariya bir joyda.",
  },
];

function Index() {
  const { data: rabbits } = useQuery({ queryKey: ["rabbits"], queryFn: api.rabbits });
  const featured = (rabbits ?? []).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 md:py-20 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-secondary" /> 2018-yildan beri quyonchilikka mehr
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              Bolalar tabiatni his qilsin - <span className="text-gradient">Basmala Farm</span>{" "}
              bilan.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Basmala quyon tajribasi asosida sog'lom, zotdor va mehr bilan parvarishlangan
              dekorativ quyonlar.
            </p>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              Har bir quyon Basmala Farm jamoasi nazoratida parvarish qilinadi. Bizning quyon farm
              maqsadimiz bolalarni tabiat va hayvonot olamiga yaqinlashtirish, ularga mehr va
              mas'uliyatni o'rgatish.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="btn-brand rounded-full">
                <Link to="/rabbits">
                  Basmala quyon katalogi <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link to="/rabbits">Quyon sotib olish</Link>
              </Button>
            </div>
            <div className="mt-8">
              <Stats />
            </div>
          </div>
          <div className="animate-scale-in">
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-card">
              <img
                src={hero}
                alt="Basmala Farm dekorativ quyon bilan bola"
                width={1408}
                height={1104}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <Reveal>
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Nega aynan <span className="text-gradient">Basmala Farm?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Quyonlar, tanlash, xarid, parvarish va veterinariya - hammasi bir joyda.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 60}>
              <article className="hover-lift h-full brand-card p-6 shadow-soft">
                <div className="gradient-brand inline-flex h-11 w-11 items-center justify-center rounded-2xl text-primary-foreground">
                  <reason.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-4 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-extrabold">Quyonlarimiz</h2>
            <Link to="/rabbits" className="text-sm font-semibold text-secondary hover:underline">
              Quyonlar sotiladi katalogi →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((rabbit, index) => (
              <Reveal key={rabbit.id} delay={index * 70}>
                <RabbitCard rabbit={rabbit} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <Reveal>
          <div className="gradient-brand overflow-hidden rounded-[2rem] px-6 py-12 text-center text-primary-foreground shadow-card">
            <h2 className="text-3xl font-extrabold">Quyoningizni bugun tanlang</h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
              Basmala Farm Uzbekistan katalogida quyon sotiladi: sizga mos zotni tanlashda yordam
              beramiz va xariddan keyin ham yoningizda bo'lamiz.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="secondary" className="rounded-full">
                <Link to="/rabbits">Katalogni ochish</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-background/10">
                <Link to="/contact">Bog'lanish</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
