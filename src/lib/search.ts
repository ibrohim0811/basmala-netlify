import type { Rabbit } from "@/lib/db";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "best",
  "buy",
  "eng",
  "for",
  "good",
  "rabbit",
  "rabbits",
  "sotib",
  "ta",
  "the",
  "top",
  "uchun",
  "va",
  "yaxshi",
]);

const SYNONYMS: Record<string, string[]> = {
  bunny: ["rabbit", "quyon"],
  dekorativ: ["decorative", "mini", "mitti"],
  female: ["urgochi", "urg'ochi", "qiz"],
  male: ["erkak", "ogil"],
  mini: ["mitti", "dekorativ", "kichik"],
  narsa: ["quyon", "rabbit", "bunny"],
  quyon: ["rabbit", "bunny", "dekorativ", "mini"],
  sotiladi: ["sotib", "xarid", "buy"],
  urgochi: ["urg'ochi", "female", "qiz"],
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ʻ‘’`]/g, "'")
    .replace(/g'/g, "g")
    .replace(/o'/g, "o")
    .replace(/[^a-z0-9'\s-]/g, " ")
    .replace(/(\d+)\s*ta/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(value: string): string[] {
  const base = normalize(value)
    .split(/\s+/)
    .map((token) => token.replace(/^-+|-+$/g, ""))
    .filter((token) => token && !STOP_WORDS.has(token));

  const expanded = new Set(base);
  for (const token of base) {
    for (const synonym of SYNONYMS[token] ?? []) expanded.add(normalize(synonym));
  }
  return [...expanded];
}

function distance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0] ?? 0;
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = row[j] ?? 0;
      row[j] =
        a.charAt(i - 1) === b.charAt(j - 1)
          ? prev
          : Math.min(prev + 1, (row[j] ?? 0) + 1, (row[j - 1] ?? 0) + 1);
      prev = temp;
    }
  }
  return row[b.length] ?? 0;
}

function searchableText(rabbit: Rabbit): string {
  return [
    rabbit.name,
    rabbit.breed,
    rabbit.age,
    rabbit.gender,
    rabbit.status,
    rabbit.description,
    "quyon rabbit bunny dekorativ mini sotiladi top 10 eng yaxshi",
  ]
    .filter(Boolean)
    .join(" ");
}

export function rankRabbits(rabbits: Rabbit[], query: string): Rabbit[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return rabbits;

  const queryTokens = tokens(normalizedQuery);
  const topIntent =
    /\b(top|eng yaxshi|best)\b/.test(normalizedQuery) || /\b10\b/.test(normalizedQuery);

  const scored = rabbits
    .map((rabbit) => {
      const text = normalize(searchableText(rabbit));
      const textTokens = tokens(text);
      let score = topIntent ? 6 : 0;

      if (text.includes(normalizedQuery)) score += 40;

      for (const token of queryTokens) {
        if (text.includes(token)) {
          score += 12;
          continue;
        }
        const close = textTokens.some((candidate) => {
          const allowed = token.length <= 4 ? 1 : 2;
          return distance(token, candidate) <= allowed;
        });
        if (close) score += 6;
      }

      if (rabbit.status === "Mavjud") score += 2;
      return { rabbit, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.rabbit.created_at.localeCompare(a.rabbit.created_at));

  return scored.map(({ rabbit }) => rabbit);
}

export const SEARCH_SUGGESTIONS = [
  "top 10 quyon",
  "mini quyon",
  "dekorativ quyon",
  "Niderland mitti",
  "Lion head",
  "Mavjud quyonlar",
];
