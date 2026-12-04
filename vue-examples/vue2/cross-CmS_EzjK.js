import { A as e, _i as t, bi as n, la as r, ll as i, ua as a } from "./dist-C3A6L5VY.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "cross",
	setup(o) {
		return {
			__sfc: !0,
			index: i(2),
			related: [{
				module: "andon",
				title: "Простой линии 1 — 47 мин",
				meta: "28.11.2026"
			}, {
				module: "qrci",
				title: "QRCI-0193: течь гидравлики",
				meta: "Открыт"
			}],
			BackLink: e,
			ModuleLink: t,
			ModuleSwitcher: n,
			RecordPager: r,
			RelatedRecords: a
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, [
		t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-4" }, [t(n.BackLink, [e._v("К заявкам")]), t(n.RecordPager, {
			attrs: {
				index: n.index,
				total: 128
			},
			on: {
				prev: function(e) {
					--n.index;
				},
				next: function(e) {
					n.index += 1;
				}
			}
		})], 1),
		t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, [
			t(n.ModuleLink, { attrs: {
				module: "andon",
				href: "#navigation"
			} }, [e._v("Простой линии 1")]),
			t(n.ModuleLink, { attrs: {
				module: "docs",
				href: "#navigation"
			} }, [e._v("Инструкция ТО")]),
			t(n.ModuleSwitcher, { attrs: { current: "maintenance" } })
		], 1),
		t(n.RelatedRecords, {
			staticClass: "mgc:max-w-xl",
			attrs: { items: n.related }
		})
	], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
