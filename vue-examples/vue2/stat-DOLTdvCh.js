import { C as e } from "./icons-CMdU5ViU.js";
import { ji as t } from "./dist-BV4JR96J.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "stat",
	setup(n) {
		return {
			__sfc: !0,
			WrenchIcon: e,
			StatCard: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-4 mgc:sm:grid-cols-2 mgc:lg:grid-cols-3" }, [
		t(n.StatCard, { attrs: {
			label: "Выпуск за смену",
			value: 1284,
			unit: "шт",
			delta: 4.2,
			chart: {
				type: "bars",
				data: [
					980,
					1100,
					1050,
					1284
				]
			},
			emphasis: ""
		} }),
		t(n.StatCard, { attrs: {
			label: "Простои",
			value: 47,
			unit: "мин",
			delta: 12,
			"higher-is-better": !1,
			chart: {
				type: "area",
				data: [
					30,
					42,
					28,
					47
				]
			}
		} }),
		t(n.StatCard, { attrs: {
			label: "OEE",
			value: 78.4,
			unit: "%",
			delta: -1.3,
			chart: {
				type: "meter",
				value: 78.4,
				target: 85
			}
		} }),
		t(n.StatCard, {
			attrs: {
				label: "Открытые заявки",
				value: 12,
				tone: "rose",
				share: {
					value: 12,
					total: 187,
					of: "заявок"
				}
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.WrenchIcon)];
				},
				proxy: !0
			}])
		})
	], 1);
}, [], !1, null, null, null, null)).exports;
export { r as default };
