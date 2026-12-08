import { Cn as e, Ct as t, Jt as n, K as r, Lt as i, V as a, X as o, Y as s, et as c, nn as l, nt as u, q as d, xt as f } from "./PopperRoot-B1MCp0uD.js";
import { Bt as p, T as m, Yr as h, in as g, o as _, xa as v } from "./isolated-B8xG9IF4.js";
// packages/ui-vue/examples/interface-lab/operations.vue?vue&type=script&setup=true&lang.ts
var y = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, b = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, x = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, S = {
	key: 0,
	role: "status",
	class: "mgc:text-sm"
}, C = {
	"aria-label": "История осмотров",
	class: "mgc:grid mgc:gap-1 mgc:text-sm"
}, w = /* @__PURE__ */ u({
	__name: "operations",
	setup(u) {
		let w = [
			{
				id: "08",
				label: "08:00"
			},
			{
				id: "09",
				label: "09:00"
			},
			{
				id: "10",
				label: "10:00"
			}
		], T = [{
			id: "team-a",
			label: "Бригада А",
			slots: {
				"08": "free",
				"09": "busy"
			}
		}, {
			id: "team-b",
			label: "Бригада Б",
			slots: {
				"08": "busy",
				"09": "free",
				10: "free"
			}
		}], E = n(null), D = r(() => [{
			id: "today",
			label: "Текущая смена",
			events: [{
				id: "maintenance",
				start: "07:30",
				title: "Подготовка к осмотру"
			}, ...E.value ? [{
				id: "reserved",
				start: E.value.columnId + ":00",
				title: "Осмотр: " + T.find((e) => e.id === E.value?.rowId)?.label
			}] : []]
		}]), O = n([{
			id: "1",
			title: "Акт осмотра",
			priority: "attention"
		}, {
			id: "2",
			title: "Показания шлюза"
		}]), k = n(null), A = n(""), j = r(() => [{
			id: "check",
			label: "Все записи обработаны",
			passed: !O.value.length,
			detail: "Осталось: " + O.value.length
		}]);
		function M(e, t) {
			A.value = (t === "approve" ? "Принято: " : "Возвращено: ") + (O.value.find((t) => t.id === e)?.title ?? ""), O.value = O.value.filter((t) => t.id !== e), k.value = null;
		}
		let N = [{
			id: "limit",
			label: "Порог"
		}, {
			id: "unit",
			label: "Единица"
		}], P = [{
			id: "old",
			title: "До",
			values: {
				limit: "150",
				unit: "мс"
			}
		}, {
			id: "next",
			title: "После",
			values: {
				limit: "130",
				unit: "мс"
			}
		}], F = n(2);
		return (n, r) => (f(), o("div", y, [d("div", b, [
			c(l(m), {
				modelValue: E.value,
				"onUpdate:modelValue": r[0] ||= (e) => E.value = e,
				columns: w,
				rows: T
			}, null, 8, ["modelValue"]),
			c(l(_), { days: D.value }, null, 8, ["days"]),
			c(l(p), {
				fields: N,
				records: P,
				"differences-only": ""
			})
		]), d("div", x, [
			c(l(v), {
				modelValue: k.value,
				"onUpdate:modelValue": r[1] ||= (e) => k.value = e,
				items: O.value,
				"on-decision": M
			}, null, 8, ["modelValue", "items"]),
			A.value ? (f(), o("p", S, e(A.value), 1)) : s("v-if", !0),
			c(l(g), { checks: j.value }, null, 8, ["checks"]),
			c(l(h), {
				count: F.value,
				total: 6,
				"has-more": F.value < 6,
				onLoad: r[2] ||= (e) => F.value = Math.min(6, F.value + 2)
			}, {
				default: i(() => [d("ul", C, [(f(!0), o(a, null, t(F.value, (t) => (f(), o("li", { key: t }, "Осмотр № " + e(t), 1))), 128))])]),
				_: 1
			}, 8, ["count", "has-more"])
		])]));
	}
});
export { w as default };
