import { H as e, To as t, ga as n, ll as r, wo as i } from "./dist-BQobIqa8.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "result",
	setup(a) {
		let o = r("offline"), s = [
			["404", "404"],
			["403", "Нет доступа"],
			["500", "Ошибка сервера"],
			["offline", "Нет связи"],
			["success", "Успех"],
			["empty", "Пусто"]
		];
		function c(e) {
			typeof e == "string" && e && (o.value = e);
		}
		return {
			__sfc: !0,
			status: o,
			options: s,
			pick: c,
			Button: e,
			ResultState: n,
			ToggleGroup: i,
			ToggleGroupItem: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, [t(n.ToggleGroup, {
		staticClass: "mgc:flex-wrap",
		attrs: {
			type: "single",
			variant: "outline",
			"aria-label": "Состояние",
			"model-value": n.status
		},
		on: { "update:model-value": n.pick }
	}, e._l(n.options, function([r, i]) {
		return t(n.ToggleGroupItem, {
			key: r,
			attrs: { value: r }
		}, [e._v(e._s(i))]);
	}), 1), t("div", { staticClass: "mgc:rounded-xl mgc:border mgc:bg-card" }, [t(n.ResultState, {
		attrs: { status: n.status },
		scopedSlots: e._u([{
			key: "actions",
			fn: function() {
				return [n.status === "success" ? t(n.Button, [e._v("К списку заявок")]) : [t(n.Button, { attrs: { variant: "outline" } }, [e._v("На главную")]), n.status === "500" || n.status === "offline" ? t(n.Button, [e._v("Повторить")]) : e._e()]];
			},
			proxy: !0
		}, n.status === "500" ? {
			key: "details",
			fn: function() {
				return [e._v("ID запроса 7f3a-41c2 · 02.12.2026 09:14")];
			},
			proxy: !0
		} : null], null, !0)
	})], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { o as default };
