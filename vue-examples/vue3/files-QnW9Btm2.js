import { $ as e, It as t, J as n, Q as r, bt as i, qt as a, tn as o, tt as s } from "./PopperRoot-C2lkHtXO.js";
import { Nn as c, Pn as l, kn as u } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/inputs/files.vue
var d = /* @__PURE__ */ s({
	__name: "files",
	setup(s) {
		let d = a([]);
		return (a, s) => (i(), n(o(c), { class: "mgc:max-w-xl" }, {
			default: t(() => [e(o(u), { for: "vue-files" }, {
				default: t(() => [...s[1] ||= [r("Фото дефекта", -1)]]),
				_: 1
			}), e(o(l), {
				id: "vue-files",
				modelValue: d.value,
				"onUpdate:modelValue": s[0] ||= (e) => d.value = e,
				accept: "image/*,.pdf",
				multiple: "",
				"max-size": 0xa00000,
				"max-files": 3,
				hint: "Фото или PDF до 10 МБ, не больше 3"
			}, null, 8, ["modelValue"])]),
			_: 1
		}));
	}
});
export { d as default };
