import { $ as e, Ft as t, J as n, Kt as r, Q as i, Y as a, bt as o, en as s, tt as c, xn as l } from "./PopperRoot-DIwaw-Cj.js";
import { Cn as u, Ki as d, Sn as f, Tn as p, kn as m } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/inputs/tags.vue
var h = /* @__PURE__ */ c({
	__name: "tags",
	setup(c) {
		let h = r(["ПР-0042", "ПР-0107"]), g = r(""), _ = (e) => e.trim().toUpperCase(), v = (e) => g.value = e ?? "";
		return (r, c) => (o(), n(s(m), {
			class: "mgc:w-full mgc:max-w-xl",
			"data-invalid": g.value ? !0 : void 0
		}, {
			default: t(() => [
				e(s(p), { for: "ti-codes" }, {
					default: t(() => [...c[1] ||= [i("Коды деталей", -1)]]),
					_: 1
				}),
				e(s(d), {
					id: "ti-codes",
					modelValue: h.value,
					"onUpdate:modelValue": c[0] ||= (e) => h.value = e,
					mono: "",
					transform: _,
					"aria-invalid": g.value ? !0 : void 0,
					onError: v
				}, null, 8, ["modelValue", "aria-invalid"]),
				e(s(f), null, {
					default: t(() => [...c[2] ||= [i("Enter, запятая или вставка списка из Excel", -1)]]),
					_: 1
				}),
				g.value ? (o(), n(s(u), { key: 0 }, {
					default: t(() => [i(l(g.value), 1)]),
					_: 1
				})) : a("v-if", !0)
			]),
			_: 1
		}, 8, ["data-invalid"]));
	}
});
export { h as default };
