import { H as e, cl as t, ll as n, vi as r } from "./dist-BQobIqa8.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "loader",
	setup(i) {
		let a = n(0), o;
		function s() {
			clearInterval(o), a.value = 0, o = setInterval(() => {
				a.value = Math.min(100, (a.value ?? 0) + 4), a.value >= 100 && clearInterval(o);
			}, 120);
		}
		function c() {
			clearInterval(o), a.value = void 0;
		}
		return s(), t(() => clearInterval(o)), {
			__sfc: !0,
			progress: a,
			timer: o,
			run: s,
			endless: c,
			Button: e,
			ModuleLoader: r
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, [t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:gap-2" }, [t(n.Button, { on: { click: n.run } }, [e._v("С процентом — заново")]), t(n.Button, {
		attrs: { variant: "outline" },
		on: { click: n.endless }
	}, [e._v("Без процента")])], 1), t("div", { staticClass: "mgc:relative mgc:h-[26rem] mgc:overflow-hidden mgc:rounded-xl mgc:border mgc:bg-background" }, [t(n.ModuleLoader, {
		staticClass: "mgc:absolute",
		attrs: {
			"module-key": "change",
			title: "Загрузка заявок…",
			subtitle: "Получаем список изменений и согласований.",
			progress: n.progress
		}
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { a as default };
