import { eo as e, vl as t } from "./dist-BeDrfJxo.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "list",
	setup(n) {
		return {
			__sfc: !0,
			operations: t([
				{
					id: "cut",
					name: "Резка",
					time: "12 мин"
				},
				{
					id: "bend",
					name: "Гибка",
					time: "8 мин"
				},
				{
					id: "weld",
					name: "Сварка",
					time: "25 мин"
				},
				{
					id: "paint",
					name: "Окраска",
					time: "40 мин"
				}
			]),
			label: (e) => e.name,
			SortableList: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.SortableList, {
		staticClass: "mgc:w-full mgc:max-w-lg",
		attrs: { "get-label": n.label },
		scopedSlots: e._u([{
			key: "default",
			fn: function({ item: n, index: r }) {
				return [
					t("span", { staticClass: "mgc:w-6 mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, [e._v(e._s(r + 1))]),
					t("span", { staticClass: "mgc:flex-1 mgc:text-sm mgc:font-medium" }, [e._v(e._s(n.name))]),
					t("span", { staticClass: "mgc:text-sm mgc:text-muted-foreground mgc:tabular-nums" }, [e._v(e._s(n.time))])
				];
			}
		}]),
		model: {
			value: n.operations,
			callback: function(e) {
				n.operations = e;
			},
			expression: "operations"
		}
	});
}, [], !1, null, null, null, null)).exports;
export { r as default };
