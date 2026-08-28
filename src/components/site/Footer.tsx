import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Instagram, MapPin, Phone, Send } from "lucide-react";
import logo from "@/assets/logo.png";
import { api } from "@/lib/db";

export function Footer() {
  const { data: settings } = useQuery({ queryKey: ["settings"], queryFn: api.settings });

  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="gradient-brand h-1 w-full" />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Basmala Farm"
              className="h-10 w-10"
              width={40}
              height={40}
              loading="lazy"
            />
            <span className="text-lg font-extrabold text-primary-foreground">
              Basmala <span className="text-gradient">Farm</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-primary-foreground/75">
            Sog‘lom, zotdor va mehr bilan parvarishlangan dekorativ quyonlar.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Sahifalar</h3>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/75">
            <li>
              <Link to="/rabbits" className="hover:text-primary-foreground">
                Quyonlar
              </Link>
            </li>
            <li>
              <Link to="/cages" className="hover:text-primary-foreground">
                Qafaslar
              </Link>
            </li>
            <li>
              <Link to="/care" className="hover:text-primary-foreground">
                Basmala Farm Care
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-primary-foreground">
                Savol-javob
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary-foreground">
                Biz haqimizda
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Aloqa</h3>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/75">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a
                href={`tel:${(settings?.["phone"] ?? "").replace(/\s/g, "")}`}
                className="hover:text-primary-foreground"
              >
                {settings?.["phone"] ?? "+998 94 828 98 82"}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Send className="h-4 w-4 shrink-0" />
              <a
                href={settings?.["telegram"] ?? "https://t.me/basmalafarm"}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary-foreground"
              >
                Telegram
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-4 w-4 shrink-0" />
              <a
                href={settings?.["instagram"] ?? "https://www.instagram.com/basmala_farm"}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary-foreground"
              >
                Instagram
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {settings?.["address"] ?? "Toshkent shahri, Olmazor tumani, Chuqursoy 16."}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-4 border-t border-white/10 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Basmala Farm. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
