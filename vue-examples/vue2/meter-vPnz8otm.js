import { pi as e } from "./dist-CgV6gopk.js";
import { t } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var n = (/* @__PURE__ */ t({
	__name: "meter",
	setup(t) {
		return {
			__sfc: !0,
			losses: [
				{
					id: "breakdown",
					label: "Поломки",
					value: 47
				},
				{
					id: "setup",
					label: "Наладка",
					value: 35
				},
				{
					id: "parts",
					label: "Нет комплектующих",
					value: 18
				},
				{
					id: "staff",
					label: "Нет людей",
					value: 3
				}
			],
			MeterGroup: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.MeterGroup, { attrs: {
		segments: n.losses,
		total: 480,
		unit: "мин",
		label: "Потери смены, 480 минут"
	} });
}, [], !1, null, null, null, null)).exports;
export { n as default };
