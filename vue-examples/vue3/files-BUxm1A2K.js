import { $ as e, J as t, Jt as n, Lt as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { cr as c, rr as l, ur as u } from "./isolated-CwRmNRyr.js";
// packages/ui-vue/examples/inputs/files.vue
var d = /* @__PURE__ */ o({
	__name: "files",
	setup(o) {
		let d = n([]);
		return (n, o) => (s(), t(a(c), { class: "mgc:max-w-xl" }, {
			default: r(() => [i(a(l), { for: "vue-files" }, {
				default: r(() => [...o[1] ||= [e("Фото дефекта", -1)]]),
				_: 1
			}), i(a(u), {
				id: "vue-files",
				modelValue: d.value,
				"onUpdate:modelValue": o[0] ||= (e) => d.value = e,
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
