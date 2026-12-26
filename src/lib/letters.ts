import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";

const TABS = ["self", "each", "shared"] as const;
const DEADLINE = Date.parse("2027-01-07T00:00:00+03:00");
const SEND_AT = "2028-01-01T00:00:00+03:00";

export type LetterRow = { id: number; tab: string; body: string; savedAt: string };

export const listLetters = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const rows = await sql<{ id: number; tab: string; body: string; saved_at: string }>`
      select id, tab, body, saved_at
      from future_letters
      where user_id = ${context.userId}
      order by id asc
    `;
    return rows.map((row) => ({
      id: Number(row.id),
      tab: row.tab,
      body: row.body,
      savedAt: String(row.saved_at),
    }));
  });

export const saveLetter = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { tab: string; body: string }) => {
    const tab = input?.tab;
    const body = typeof input?.body === "string" ? input.body.trim() : "";
    if (!TABS.includes(tab as (typeof TABS)[number])) throw new Error("Неизвестная вкладка");
    if (!body || body.length > 4000) throw new Error("Напишите текст письма");
    return { tab, body };
  })
  .handler(async ({ context, data }) => {
    if (Date.now() >= DEADLINE) return { ok: false as const, reason: "closed" as const, email: "" };
    const sql = await getSql();
    const last = await sql<{ body: string }>`
      select body from future_letters
      where user_id = ${context.userId} and tab = ${data.tab}
      order by id desc
      limit 1
    `;
    if (last[0]?.body === data.body) return { ok: false as const, reason: "same" as const, email: "" };
    await sql`
      insert into future_letters (user_id, tab, body, send_at)
      values (${context.userId}, ${data.tab}, ${data.body}, ${SEND_AT})
    `;
    const users = await sql<{ email: string }>`
      select email from "user" where id = ${context.userId}
    `;
    return { ok: true as const, reason: "saved" as const, email: users[0]?.email ?? "" };
  });
