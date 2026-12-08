import { $ as e, $n as t, H as n, J as r, Sr as i, X as a, Xr as o, Z as s, et as c, ir as l, vl as u } from "./dist-BeDrfJxo.js";
import { t as d } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var f = (/* @__PURE__ */ d({
	__name: "overlay",
	setup(d) {
		let f = u(!1), p = u("1 284");
		function m() {
			f.value = !0, setTimeout(() => f.value = !1, 1800);
		}
		return {
			__sfc: !0,
			loading: f,
			energy: p,
			save: m,
			Button: n,
			Card: r,
			CardContent: a,
			CardDescription: s,
			CardHeader: e,
			CardTitle: c,
			Field: t,
			FieldLabel: l,
			Input: i,
			LoadingOverlay: o
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.LoadingOverlay, {
		staticClass: "mgc:max-w-md mgc:rounded-xl",
		attrs: {
			loading: n.loading,
			label: "Сохраняем показания…"
		}
	}, [t(n.Card, [t(n.CardHeader, [t(n.CardTitle, [e._v("Показания счётчиков")]), t(n.CardDescription, [e._v("Линия сборки №1 · смена 2")])], 1), t(n.CardContent, { staticClass: "mgc:flex mgc:flex-col mgc:gap-3" }, [t(n.Field, [t(n.FieldLabel, { attrs: { for: "vue-ov-energy" } }, [e._v("Электроэнергия, кВт·ч")]), t(n.Input, {
		attrs: { id: "vue-ov-energy" },
		model: {
			value: n.energy,
			callback: function(e) {
				n.energy = e;
			},
			expression: "energy"
		}
	})], 1), t(n.Button, { on: { click: n.save } }, [e._v("Сохранить")])], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { f as default };
