import { Cn as e, J as t, Jt as n, K as r, V as i, X as a, Y as o, et as s, nn as c, nt as l, q as u, xt as d } from "./PopperRoot-B1MCp0uD.js";
import { nn as f, rr as p, tn as m } from "./isolated-_j-c-Yq-.js";
// packages/ui-vue/examples/inspection-bench/exchange.vue?vue&type=script&setup=true&lang.ts
var h = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, g = {
	role: "status",
	class: "mgc:text-sm mgc:text-muted-foreground"
}, _ = {
	key: 1,
	class: "mgc:text-sm mgc:text-muted-foreground"
}, v = /* @__PURE__ */ l({
	__name: "exchange",
	setup(l) {
		let v = n("Оборудование;Замер;Смена\nПривод;184;Утро\nДатчик;31;Вечер"), y = n(";"), b = n(null), x = n({}), S = [
			{
				id: "asset",
				label: "Актив",
				required: !0
			},
			{
				id: "reading",
				label: "Показание",
				required: !0
			},
			{
				id: "shift",
				label: "Смена"
			}
		];
		function C(e) {
			b.value = e, x.value = {};
		}
		let w = r(() => S.filter((e) => x.value[e.id])), T = r(() => S.filter((e) => e.required).every((e) => x.value[e.id])), E = r(() => b.value?.rows.map((e) => w.value.map((t) => e[b.value?.headers.indexOf(x.value[t.id] ?? "") ?? -1] ?? "")) ?? []);
		return (n, r) => (d(), a("div", h, [s(c(f), {
			modelValue: v.value,
			"onUpdate:modelValue": r[0] ||= (e) => v.value = e,
			separator: y.value,
			"onUpdate:separator": r[1] ||= (e) => y.value = e,
			"on-import": C
		}, null, 8, ["modelValue", "separator"]), b.value ? (d(), a(i, { key: 0 }, [
			u("p", g, "Принято строк: " + e(b.value.rows.length), 1),
			s(c(p), {
				modelValue: x.value,
				"onUpdate:modelValue": r[2] ||= (e) => x.value = e,
				targets: S,
				columns: b.value.headers
			}, null, 8, ["modelValue", "columns"]),
			T.value ? (d(), t(c(m), {
				key: 0,
				headers: w.value.map((e) => e.label),
				rows: E.value,
				"file-name": "замеры.csv"
			}, null, 8, ["headers", "rows"])) : (d(), a("p", _, "Сопоставьте обязательные поля перед выгрузкой."))
		], 64)) : o("v-if", !0)]));
	}
});
export { v as default };
