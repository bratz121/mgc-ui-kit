import { $ as e, Cn as t, J as n, Jt as r, Lt as i, Y as a, et as o, nn as s, nt as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { bo as u, cr as d, er as f, rr as p, tr as m } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/inputs/tags.vue
var h = /* @__PURE__ */ c({
	__name: "tags",
	setup(c) {
		let h = r(["ПР-0042", "ПР-0107"]), g = r(""), _ = (e) => e.trim().toUpperCase(), v = (e) => g.value = e ?? "";
		return (r, c) => (l(), n(s(d), {
			class: "mgc:w-full mgc:max-w-xl",
			"data-invalid": g.value ? !0 : void 0
		}, {
			default: i(() => [
				o(s(p), { for: "ti-codes" }, {
					default: i(() => [...c[1] ||= [e("Коды деталей", -1)]]),
					_: 1
				}),
				o(s(u), {
					id: "ti-codes",
					modelValue: h.value,
					"onUpdate:modelValue": c[0] ||= (e) => h.value = e,
					mono: "",
					transform: _,
					"aria-invalid": g.value ? !0 : void 0,
					onError: v
				}, null, 8, ["modelValue", "aria-invalid"]),
				o(s(f), null, {
					default: i(() => [...c[2] ||= [e("Enter, запятая или вставка списка из Excel", -1)]]),
					_: 1
				}),
				g.value ? (l(), n(s(m), { key: 0 }, {
					default: i(() => [e(t(g.value), 1)]),
					_: 1
				})) : a("v-if", !0)
			]),
			_: 1
		}, 8, ["data-invalid"]));
	}
});
export { h as default };
