import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { r as getSql } from "./db-Dxs-svoD.mjs";
import { t as authMiddleware } from "./middleware-VurReezg.mjs";
// node_modules/.nitro/vite/services/ssr/assets/letters-oFFhpOxf.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var TABS = [
	"self",
	"each",
	"shared"
];
var DEADLINE = Date.parse("2027-01-07T00:00:00+03:00");
var SEND_AT = "2028-01-01T00:00:00+03:00";
var listLetters_createServerFn_handler = createServerRpc({
	id: "4bcdf264c3c3c0239a06394c27ddd240dc37fef3c74ee46b0f4ab7ee811c5fd8",
	name: "listLetters",
	filename: "src/lib/letters.ts"
}, (opts) => listLetters.__executeServer(opts));
var listLetters = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listLetters_createServerFn_handler, async ({ context }) => {
	return (await (await getSql())`
      select id, tab, body, saved_at
      from future_letters
      where user_id = ${context.userId}
      order by id asc
    `).map((row) => ({
		id: Number(row.id),
		tab: row.tab,
		body: row.body,
		savedAt: String(row.saved_at)
	}));
});
var saveLetter_createServerFn_handler = createServerRpc({
	id: "aada7e07c031a052bf203f8a532d68cd05f3d19e158fd02fff1c280517153b5d",
	name: "saveLetter",
	filename: "src/lib/letters.ts"
}, (opts) => saveLetter.__executeServer(opts));
var saveLetter = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const tab = input?.tab;
	const body = typeof input?.body === "string" ? input.body.trim() : "";
	if (!TABS.includes(tab)) throw new Error("Неизвестная вкладка");
	if (!body || body.length > 4e3) throw new Error("Напишите текст письма");
	return {
		tab,
		body
	};
}).handler(saveLetter_createServerFn_handler, async ({ context, data }) => {
	if (Date.now() >= DEADLINE) return {
		ok: false,
		reason: "closed",
		email: ""
	};
	const sql = await getSql();
	if ((await sql`
      select body from future_letters
      where user_id = ${context.userId} and tab = ${data.tab}
      order by id desc
      limit 1
    `)[0]?.body === data.body) return {
		ok: false,
		reason: "same",
		email: ""
	};
	await sql`
      insert into future_letters (user_id, tab, body, send_at)
      values (${context.userId}, ${data.tab}, ${data.body}, ${SEND_AT})
    `;
	return {
		ok: true,
		reason: "saved",
		email: (await sql`
      select email from "user" where id = ${context.userId}
    `)[0]?.email ?? ""
	};
});
export { listLetters_createServerFn_handler, saveLetter_createServerFn_handler };
