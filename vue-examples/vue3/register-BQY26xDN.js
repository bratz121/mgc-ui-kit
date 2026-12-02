import { Cn as e, Ct as t, J as n, Jt as r, K as i, V as a, X as o, bn as s, et as c, nn as l, nt as u, q as d, xt as f } from "./PopperRoot-B1MCp0uD.js";
import { Hn as p, Ja as m, Lo as h, bt as g, ra as _, ya as v } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/interface-lab/register.vue?vue&type=script&setup=true&lang.ts
var y = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, b = { class: "mgc:grid mgc:min-w-0 mgc:items-start mgc:gap-3 mgc:lg:grid-cols-2" }, x = { class: "mgc:grid mgc:min-w-0 mgc:gap-3" }, S = {
	key: 2,
	class: "mgc:text-sm mgc:text-muted-foreground"
}, C = /* @__PURE__ */ u({
	__name: "register",
	setup(u) {
		let C = [{
			id: "status",
			label: "Статус",
			locked: !0
		}, {
			id: "owner",
			label: "Ответственный",
			editable: !0
		}], w = r(C.map((e) => e.id)), T = r("list"), E = r([]), D = r("all"), O = r([]), k = r([{
			id: "all",
			label: "Все работы",
			protected: !0
		}]), A = r("all"), j = /* @__PURE__ */ new Map(), M = r([
			{
				id: "1",
				label: "Осмотр привода",
				cells: {
					status: "Готово",
					owner: "Смена А"
				}
			},
			{
				id: "2",
				label: "Замена датчика",
				cells: {
					status: "В работе",
					owner: "Смена Б"
				}
			},
			{
				id: "3",
				label: "Замер вибрации",
				cells: {
					status: "Ожидает",
					owner: "Смена Б"
				}
			}
		]), N = 1;
		function P() {
			E.value = [...E.value, {
				id: "query-" + N++,
				field: "status",
				operator: "contains",
				value: ""
			}];
		}
		function F(e, t, n) {
			M.value = M.value.map((r) => r.id === e ? {
				...r,
				cells: {
					...r.cells,
					[t]: n
				}
			} : r);
		}
		function I(e) {
			A.value = e;
			let t = j.get(e);
			w.value = t?.columns ?? C.map((e) => e.id), E.value = t?.conditions ?? [], D.value = t?.combine ?? "all", O.value = t?.order ?? [], T.value = t?.mode ?? "list";
		}
		function L(e) {
			let t = "view-" + N++;
			j.set(t, {
				columns: [...w.value],
				conditions: E.value.map((e) => ({ ...e })),
				combine: D.value,
				order: O.value.map((e) => ({ ...e })),
				mode: T.value
			}), k.value = [...k.value, {
				id: t,
				label: e
			}], A.value = t;
		}
		function R(e) {
			j.delete(e), k.value = k.value.filter((t) => t.id !== e), A.value === e && I("all");
		}
		let z = i(() => C.filter((e) => w.value.includes(e.id))), B = i(() => {
			let e = E.value.filter((e) => e.value.trim());
			return M.value.filter(({ cells: t }) => {
				let n = e.map((e) => {
					let n = (t[e.field] ?? "").toLocaleLowerCase("ru"), r = e.value.trim().toLocaleLowerCase("ru");
					return e.operator === "equals" ? n === r : e.operator === "not-equals" ? n !== r : n.includes(r);
				});
				return !e.length || (D.value === "all" ? n.every(Boolean) : n.some(Boolean));
			}).sort((e, t) => {
				for (let n of O.value) {
					let r = (e.cells[n.field] ?? "").localeCompare(t.cells[n.field] ?? "", "ru");
					if (r) return n.direction === "asc" ? r : -r;
				}
				return 0;
			});
		});
		return (r, i) => (f(), o("div", y, [
			c(l(v), {
				"model-value": A.value,
				views: k.value,
				"on-save": L,
				"on-remove": R,
				"onUpdate:modelValue": I
			}, null, 8, ["model-value", "views"]),
			d("div", b, [d("div", x, [c(l(g), {
				modelValue: w.value,
				"onUpdate:modelValue": i[0] ||= (e) => w.value = e,
				columns: C
			}, null, 8, ["modelValue"]), c(l(m), {
				modelValue: O.value,
				"onUpdate:modelValue": i[1] ||= (e) => O.value = e,
				fields: C
			}, null, 8, ["modelValue"])]), c(l(_), {
				modelValue: E.value,
				"onUpdate:modelValue": i[2] ||= (e) => E.value = e,
				mode: D.value,
				"onUpdate:mode": i[3] ||= (e) => D.value = e,
				fields: C,
				onAdd: P
			}, null, 8, ["modelValue", "mode"])]),
			c(l(h), {
				modelValue: T.value,
				"onUpdate:modelValue": i[4] ||= (e) => T.value = e
			}, null, 8, ["modelValue"]),
			T.value === "list" ? (f(), n(l(p), {
				key: 0,
				columns: z.value,
				rows: B.value,
				"on-cell-change": F
			}, null, 8, ["columns", "rows"])) : B.value.length ? (f(), o("ol", {
				key: 1,
				class: s(["grid gap-2", { "sm:grid-cols-2": T.value === "cards" }])
			}, [(f(!0), o(a, null, t(B.value, (n) => (f(), o("li", {
				key: n.id,
				class: "mgc:rounded-lg mgc:border mgc:bg-card mgc:p-3 mgc:text-sm"
			}, [d("strong", null, e(n.label), 1), (f(!0), o(a, null, t(z.value, (t) => (f(), o("p", {
				key: t.id,
				class: "mgc:text-muted-foreground"
			}, e(t.label) + ": " + e(n.cells[t.id]), 1))), 128))]))), 128))], 2)) : (f(), o("p", S, "Ничего не найдено."))
		]));
	}
});
export { C as default };
