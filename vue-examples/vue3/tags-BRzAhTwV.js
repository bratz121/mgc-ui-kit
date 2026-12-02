import { $ as e, It as t, J as n, Q as r, Sn as i, Y as a, bt as o, qt as s, tn as c, tt as l } from "./PopperRoot-C2lkHtXO.js";
import { Dn as u, En as d, Nn as f, kn as p, ra as m } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/inputs/tags.vue
var h = /* @__PURE__ */ l({
	__name: "tags",
	setup(l) {
		let h = s(["ПР-0042", "ПР-0107"]), g = s(""), _ = (e) => e.trim().toUpperCase(), v = (e) => g.value = e ?? "";
		return (s, l) => (o(), n(c(f), {
			class: "mgc:w-full mgc:max-w-xl",
			"data-invalid": g.value ? !0 : void 0
		}, {
			default: t(() => [
				e(c(p), { for: "ti-codes" }, {
					default: t(() => [...l[1] ||= [r("Коды деталей", -1)]]),
					_: 1
				}),
				e(c(m), {
					id: "ti-codes",
					modelValue: h.value,
					"onUpdate:modelValue": l[0] ||= (e) => h.value = e,
					mono: "",
					transform: _,
					"aria-invalid": g.value ? !0 : void 0,
					onError: v
				}, null, 8, ["modelValue", "aria-invalid"]),
				e(c(d), null, {
					default: t(() => [...l[2] ||= [r("Enter, запятая или вставка списка из Excel", -1)]]),
					_: 1
				}),
				g.value ? (o(), n(c(u), { key: 0 }, {
					default: t(() => [r(i(g.value), 1)]),
					_: 1
				})) : a("v-if", !0)
			]),
			_: 1
		}, 8, ["data-invalid"]));
	}
});
export { h as default };
