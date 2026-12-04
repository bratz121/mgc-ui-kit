import { va as e } from "./dist-CfeU8Hgd.js";
import { t } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var n = (/* @__PURE__ */ t({
	__name: "ring",
	setup(t) {
		return {
			__sfc: !0,
			RingProgress: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-8" }, [
		t(n.RingProgress, { attrs: {
			"aria-label": "Выполнение плана смены",
			value: 1248,
			max: 1800,
			target: 1530,
			sublabel: "план 1 800"
		} }),
		t(n.RingProgress, { attrs: {
			"aria-label": "OEE участка",
			value: 86,
			tone: "success",
			sublabel: "OEE"
		} }),
		t(n.RingProgress, {
			attrs: {
				"aria-label": "Брак за смену",
				value: 4.2,
				max: 5,
				tone: "warning",
				sublabel: "порог 5%"
			},
			scopedSlots: e._u([{
				key: "label",
				fn: function() {
					return [t("span", { staticClass: "mgc:text-lg mgc:font-semibold mgc:tabular-nums" }, [e._v("4,2%")])];
				},
				proxy: !0
			}])
		}),
		t(n.RingProgress, { attrs: {
			"aria-label": "Заполненность склада",
			value: 37,
			size: 72,
			thickness: 7
		} })
	], 1);
}, [], !1, null, null, null, null)).exports;
export { n as default };
