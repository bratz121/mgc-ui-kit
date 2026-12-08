import { $ as e, Cn as t, J as n, Jt as r, K as i, Lt as a, X as o, Y as s, et as c, nn as l, nt as u, q as d, xt as f } from "./PopperRoot-B1MCp0uD.js";
import { G as p, Jr as m, Vo as h, Zr as g, b as _, mr as v, s as y, wi as b, ya as x } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/dispatch-desk/monitor.vue?vue&type=script&setup=true&lang.ts
var S = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, C = { class: "mgc:grid mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, w = { class: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-2" }, T = { class: "mgc:grid mgc:grid-cols-2 mgc:gap-2 mgc:border-y mgc:py-3 mgc:sm:grid-cols-3" }, E = { class: "mgc:text-xl mgc:font-semibold mgc:tabular-nums" }, ee = { class: "mgc:text-xl mgc:font-semibold mgc:tabular-nums" }, te = { class: "mgc:text-xl mgc:font-semibold mgc:tabular-nums" }, D = { class: "mgc:grid mgc:min-w-0 mgc:gap-4 mgc:xl:grid-cols-2" }, O = {
	"aria-label": "Тревоги",
	class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4"
}, k = {
	"aria-label": "Лента событий (UTC)",
	class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4"
}, A = {
	"aria-label": "Топология контура",
	class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4"
}, j = {
	"aria-label": "Состояние узлов",
	class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4"
}, M = ["aria-label"], N = { class: "mgc:text-sm mgc:font-semibold" }, P = ["aria-label"], F = { class: "mgc:text-sm mgc:font-semibold" }, I = {
	"aria-label": "Диагностический журнал",
	class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4 mgc:xl:col-span-2"
}, L = 6e4, R = /* @__PURE__ */ u({
	__name: "monitor",
	setup(u) {
		let R = Date.UTC(2026, 10, 30, 10), z = r(R), B = r({
			minutes: 60,
			frozenAt: null
		}), V = r("line"), H = r({
			operator: "gt",
			threshold: 150
		}), U = r(184), W = r([
			{
				id: "south",
				at: R - 3 * L,
				source: "Шлюз Юг",
				priority: "critical",
				state: "new",
				title: "Шлюз не отвечает"
			},
			{
				id: "lag",
				at: R - 7 * L,
				source: "Линия А",
				priority: "warning",
				state: "new",
				title: "Рост задержки на линии"
			},
			{
				id: "arch",
				at: R - 38 * L,
				source: "Архив телеметрии",
				priority: "info",
				state: "resolved",
				title: "Архив восстановлен"
			}
		]), G = r([
			{
				id: "e2",
				at: R - 3 * L,
				source: "Шлюз Юг",
				priority: "critical",
				message: "Нет ответа за 3 попытки",
				detail: "GW_TIMEOUT · attempts=3"
			},
			{
				id: "e1",
				at: R - 7 * L,
				source: "Линия А",
				priority: "warning",
				message: "Задержка превысила 150 мс",
				detail: "LATENCY_HIGH · observed=184ms"
			},
			{
				id: "e0",
				at: R - 38 * L,
				source: "Архив телеметрии",
				priority: "info",
				message: "Восстановлено чтение архива",
				detail: "STORE_READY · queue_depth=0"
			}
		]), K = [
			{
				from: "line",
				to: "north"
			},
			{
				from: "line",
				to: "south"
			},
			{
				from: "north",
				to: "archive"
			},
			{
				from: "south",
				to: "archive"
			}
		], q = i(() => [
			{
				id: "line",
				name: "Линия А",
				health: U.value > 150 ? "degraded" : "healthy",
				latencyMs: U.value
			},
			{
				id: "north",
				name: "Шлюз Север",
				health: "healthy",
				latencyMs: 31
			},
			{
				id: "south",
				name: "Шлюз Юг",
				health: "down"
			},
			{
				id: "archive",
				name: "Архив телеметрии",
				health: "healthy",
				latencyMs: 23
			}
		]), J = i(() => q.value.find((e) => e.id === V.value)), Y = i(() => B.value.frozenAt ?? z.value);
		function X(e) {
			return e <= Y.value && e >= Y.value - B.value.minutes * L;
		}
		let Z = i(() => G.value.filter((e) => X(e.at))), ne = {
			line: [
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				19,
				18,
				19,
				20,
				18
			],
			north: [
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				19,
				20,
				20,
				20
			],
			south: [
				20,
				20,
				20,
				18,
				20,
				19,
				16,
				8,
				0,
				0,
				0,
				-1
			],
			archive: [
				19,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20
			]
		}, re = i(() => (ne[V.value] ?? []).map((e, t, n) => {
			let r = R - (n.length - t) * 5 * L;
			return {
				id: String(r),
				label: new Date(r).toISOString().slice(11, 16) + " UTC",
				total: e < 0 ? 0 : 20,
				ok: e,
				at: r
			};
		}).filter((e) => X(e.at))), ie = i(() => W.value.filter((e) => e.state !== "resolved").length);
		function Q(e) {
			z.value += L, G.value = [{
				...e,
				id: String(z.value),
				at: z.value
			}, ...G.value];
		}
		function $(e, t) {
			let n = W.value.find((t) => t.id === e);
			n && n.state === (t === "resolved" ? "acknowledged" : "new") && (W.value = W.value.map((n) => n.id === e ? {
				...n,
				state: t
			} : n), Q({
				source: n.source,
				priority: "info",
				message: (t === "resolved" ? "Закрыта тревога: " : "Принята тревога: ") + n.title,
				detail: "OPERATOR_ACTION · alarm=" + e + " · state=" + t
			}));
		}
		function ae() {
			U.value = U.value === 208 ? 114 : 208, Q({
				source: "Линия А",
				priority: U.value > 150 ? "warning" : "info",
				message: "Новый замер: " + U.value + " мс",
				detail: "PROBE_SAMPLE · latency_ms=" + U.value
			});
		}
		return (r, i) => (f(), o("div", S, [d("div", C, [
			d("div", w, [i[7] ||= d("p", { class: "mgc:text-sm mgc:font-semibold" }, "Производственный контур", -1), c(l(p), {
				type: "button",
				variant: "outline",
				size: "sm",
				onClick: ae
			}, {
				default: a(() => [...i[6] ||= [e("Симулировать замер", -1)]]),
				_: 1
			})]),
			d("dl", T, [
				d("div", null, [i[8] ||= d("dt", { class: "mgc:text-xs mgc:text-muted-foreground" }, "Открытые тревоги", -1), d("dd", E, t(ie.value), 1)]),
				d("div", null, [i[9] ||= d("dt", { class: "mgc:text-xs mgc:text-muted-foreground" }, "Ресурсы", -1), d("dd", ee, t(q.value.length), 1)]),
				d("div", null, [i[10] ||= d("dt", { class: "mgc:text-xs mgc:text-muted-foreground" }, "События за период", -1), d("dd", te, t(Z.value.length), 1)])
			]),
			c(l(b), {
				modelValue: B.value,
				"onUpdate:modelValue": i[0] ||= (e) => B.value = e,
				now: z.value
			}, null, 8, ["modelValue", "now"])
		]), d("div", D, [
			d("section", O, [i[11] ||= d("h3", { class: "mgc:text-sm mgc:font-semibold" }, "Тревоги", -1), c(l(y), {
				alarms: W.value,
				onAcknowledge: i[1] ||= (e) => $(e, "acknowledged"),
				onResolve: i[2] ||= (e) => $(e, "resolved")
			}, null, 8, ["alarms"])]),
			d("section", k, [i[12] ||= d("h3", { class: "mgc:text-sm mgc:font-semibold" }, "Лента событий (UTC)", -1), c(l(m), { events: Z.value }, null, 8, ["events"])]),
			d("section", A, [i[13] ||= d("h3", { class: "mgc:text-sm mgc:font-semibold" }, "Топология контура", -1), c(l(x), {
				modelValue: V.value,
				"onUpdate:modelValue": i[3] ||= (e) => V.value = e,
				resources: q.value,
				links: K
			}, null, 8, ["modelValue", "resources"])]),
			d("section", j, [i[14] ||= d("h3", { class: "mgc:text-sm mgc:font-semibold" }, "Состояние узлов", -1), c(l(v), {
				modelValue: V.value,
				"onUpdate:modelValue": i[4] ||= (e) => V.value = e,
				resources: q.value,
				selectable: ""
			}, null, 8, ["modelValue", "resources"])]),
			J.value ? (f(), o("section", {
				key: 0,
				"aria-label": "Доступность: " + J.value.name,
				class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4"
			}, [d("h3", N, "Доступность: " + t(J.value.name), 1), (f(), n(l(h), {
				key: V.value,
				buckets: re.value
			}, null, 8, ["buckets"]))], 8, M)) : s("v-if", !0),
			J.value ? (f(), o("section", {
				key: 1,
				"aria-label": "Проверка порога: " + J.value.name,
				class: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4"
			}, [
				d("h3", F, "Проверка порога: " + t(J.value.name), 1),
				c(l(_), {
					modelValue: H.value,
					"onUpdate:modelValue": i[5] ||= (e) => H.value = e,
					reading: J.value.latencyMs
				}, null, 8, ["modelValue", "reading"]),
				i[15] ||= d("p", { class: "mgc:text-xs mgc:text-muted-foreground" }, "Проверка использует последний замер и не создаёт тревогу.", -1)
			], 8, P)) : s("v-if", !0),
			d("section", I, [i[16] ||= d("h3", { class: "mgc:text-sm mgc:font-semibold" }, "Диагностический журнал", -1), c(l(g), { entries: Z.value }, null, 8, ["entries"])])
		])]));
	}
});
export { R as default };
