import { supabase } from "@/integrations/supabase/client";

export type RabbitStatus = "Mavjud" | "Band" | "Sotilgan";

export type Rabbit = {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: string;
  price: number;
  description: string;
  status: string;
  main_image: string | null;
  gallery: string[];
  created_at: string;
};

export type Cage = {
  id: string;
  name: string;
  price: number;
  size: string;
  description: string;
  image: string | null;
  status: string;
  created_at: string;
};

export type Order = {
  id: string;
  rabbit_id: string | null;
  cage_id: string | null;
  item_name: string;
  price: number;
  customer_name: string;
  phone: string;
  telegram: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

export type Faq = {
  id: string;
  category: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
};

export type CareService = {
  id: string;
  icon: string;
  title: string;
  description: string;
  sort_order: number;
  is_active: boolean;
};

export type AboutSection = {
  id: string;
  title: string;
  body: string;
  sort_order: number;
  is_active: boolean;
};

export const ORDER_STATUSES = ["NEW", "CONTACTED", "RESERVED", "COMPLETED", "CANCELLED"] as const;
export const RABBIT_STATUSES: RabbitStatus[] = ["Mavjud", "Band", "Sotilgan"];

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("uz-UZ").format(Math.round(value)) + " so'm";
}

export function sanitizeText(value: string): string {
  return value
    .replace(/<[^>]*>/g, "")
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);
      return code <= 31 || code === 127 ? " " : char;
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

async function unwrap<T>(
  promise: PromiseLike<{ data: T | null; error: { message: string } | null }>,
) {
  const { data, error } = await promise;
  if (error) throw new Error(error.message);
  return (data ?? []) as T;
}

export const api = {
  rabbits: () =>
    unwrap<Rabbit[]>(
      supabase.from("rabbits").select("*").order("created_at", { ascending: false }),
    ),
  rabbit: async (id: string) => {
    const { data, error } = await supabase.from("rabbits").select("*").eq("id", id).maybeSingle();
    if (error) throw new Error(error.message);
    return data as Rabbit | null;
  },
  cages: () =>
    unwrap<Cage[]>(supabase.from("cages").select("*").order("created_at", { ascending: false })),
  orders: () =>
    unwrap<Order[]>(supabase.from("orders").select("*").order("created_at", { ascending: false })),
  faqs: (all = false) => {
    let q = supabase.from("faqs").select("*").order("sort_order");
    if (!all) q = q.eq("is_active", true);
    return unwrap<Faq[]>(q);
  },
  care: (all = false) => {
    let q = supabase.from("care_services").select("*").order("sort_order");
    if (!all) q = q.eq("is_active", true);
    return unwrap<CareService[]>(q);
  },
  about: (all = false) => {
    let q = supabase.from("about_sections").select("*").order("sort_order");
    if (!all) q = q.eq("is_active", true);
    return unwrap<AboutSection[]>(q);
  },
  settings: async () => {
    const { data, error } = await supabase.from("site_settings").select("*");
    if (error) throw new Error(error.message);
    const map: Record<string, string> = {};
    for (const row of data ?? []) map[row.key] = row.value;
    return map;
  },
};

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

export async function uploadImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { upsert: false });
  if (error) throw new Error(error.message);
  const { data, error: signError } = await supabase.storage
    .from("media")
    .createSignedUrl(path, TEN_YEARS);
  if (signError || !data) throw new Error(signError?.message ?? "URL yaratilmadi");
  return data.signedUrl;
}

export type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: string;
  created_at: string;
};

export const CONTACT_STATUSES = ["NEW", "READ", "CLOSED"] as const;

export async function listContactMessages(): Promise<ContactMessage[]> {
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as ContactMessage[];
}

export async function sendContactMessage(values: {
  name: string;
  phone: string;
  message: string;
}): Promise<void> {
  const { error } = await supabase.from("contact_messages").insert({
    name: sanitizeText(values.name),
    phone: sanitizeText(values.phone),
    message: sanitizeText(values.message),
  });
  if (error) throw new Error(error.message);
}
