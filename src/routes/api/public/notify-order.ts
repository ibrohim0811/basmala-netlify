import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  telegram: z.string().trim().max(60).optional(),
  message: z.string().trim().max(1000).optional(),
  item_name: z.string().trim().min(1).max(200),
  price: z.number().nonnegative(),
});

function clean(value: string | undefined): string {
  return (value || "-")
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

export const Route = createFileRoute("/api/public/notify-order")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = process.env["TELEGRAM_BOT_TOKEN"];
        const chatId = process.env["TELEGRAM_CHAT_ID"];

        let payload: z.infer<typeof schema>;
        try {
          payload = schema.parse(await request.json());
        } catch {
          return Response.json({ ok: false, error: "invalid_payload" }, { status: 400 });
        }

        if (!token || !chatId) {
          return Response.json({ ok: true, notified: false });
        }

        const text = [
          "YANGI BUYURTMA",
          "",
          `Mahsulot: ${clean(payload.item_name)}`,
          `Narxi: ${new Intl.NumberFormat("uz-UZ").format(payload.price)} so'm`,
          "",
          `Mijoz: ${clean(payload.customer_name)}`,
          `Telefon: ${clean(payload.phone)}`,
          `Telegram: ${clean(payload.telegram)}`,
          `Izoh: ${clean(payload.message)}`,
        ].join("\n");

        try {
          const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text }),
          });
          if (!response.ok) {
            console.error("Telegram error", response.status, await response.text());
            return Response.json({ ok: true, notified: false });
          }
        } catch (error) {
          console.error("Telegram request failed", error);
          return Response.json({ ok: true, notified: false });
        }

        return Response.json({ ok: true, notified: true });
      },
    },
  },
});
