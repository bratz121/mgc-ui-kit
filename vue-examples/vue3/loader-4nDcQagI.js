import { $ as e, Jt as t, Lt as n, X as r, et as i, ht as a, nn as o, nt as s, q as c, xt as l } from "./PopperRoot-B1MCp0uD.js";
import { G as u, _i as d } from "./isolated-CyEpcHjm.js";
// packages/ui-vue/examples/module-loader/loader.vue?vue&type=script&setup=true&lang.ts
var f = { class: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, p = { class: "mgc:flex mgc:flex-wrap mgc:gap-2" }, m = { class: "mgc:relative mgc:h-[26rem] mgc:overflow-hidden mgc:rounded-xl mgc:border mgc:bg-background" }, h = /* @__PURE__ */ s({
	__name: "loader",
	setup(s) {
		let h = t(0), g;
		function _() {
			clearInterval(g), h.value = 0, g = setInterval(() => {
				h.value = Math.min(100, (h.value ?? 0) + 4), h.value >= 100 && clearInterval(g);
			}, 120);
		}
		function v() {
			clearInterval(g), h.value = void 0;
		}
		return _(), a(() => clearInterval(g)), (t, a) => (l(), r("div", f, [c("div", p, [i(o(u), { onClick: _ }, {
			default: n(() => [...a[0] ||= [e("С процентом — заново", -1)]]),
			_: 1
		}), i(o(u), {
			variant: "outline",
			onClick: v
		}, {
			default: n(() => [...a[1] ||= [e("Без процента", -1)]]),
			_: 1
		})]), c("div", m, [i(o(d), {
			"module-key": "change",
			class: "mgc:absolute",
			title: "Загрузка заявок…",
			subtitle: "Получаем список изменений и согласований.",
			progress: h.value
		}, null, 8, ["progress"])])]));
	}
});
export { h as default };
