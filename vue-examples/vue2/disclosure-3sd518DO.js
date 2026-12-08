import { H as e, Ka as t, Zn as n, _t as r, vl as i, vt as a, yt as o } from "./dist-BeDrfJxo.js";
import { t as s } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var c = (/* @__PURE__ */ s({
	__name: "disclosure",
	setup(s) {
		return {
			__sfc: !0,
			open: i(!1),
			events: Array.from({ length: 8 }, (e, t) => ({
				time: `${8 + t}:15`,
				text: t % 2 ? "Остановка: смена оснастки" : "Пуск линии"
			})),
			Button: e,
			Collapsible: r,
			CollapsibleContent: a,
			CollapsibleTrigger: o,
			ExpandableText: n,
			ShowMoreList: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, [t(n.ShowMoreList, {
		attrs: {
			items: n.events,
			initial: 3,
			step: 3
		},
		scopedSlots: e._u([{
			key: "item",
			fn: function({ item: n }) {
				return [t("div", { staticClass: "mgc:flex mgc:gap-3 mgc:border-b mgc:py-1.5 mgc:text-sm" }, [t("span", { staticClass: "mgc:font-mono mgc:text-muted-foreground mgc:tabular-nums" }, [e._v(e._s(n.time))]), e._v(e._s(n.text) + " ")])];
			}
		}])
	}), t("div", { staticClass: "mgc:flex mgc:flex-col mgc:gap-4" }, [t(n.ExpandableText, { attrs: { lines: 2 } }, [e._v(" Пресс остановлен для замены уплотнений гидроцилиндра. Обнаружена течь масла в районе штока, уровень масла снизился на 12 %. После ремонта нужны проверка давления и пробный цикл, результаты запишите в журнал. ")]), t(n.Collapsible, {
		attrs: { open: n.open },
		on: { "update:open": function(e) {
			n.open = e;
		} }
	}, [t(n.CollapsibleTrigger, { attrs: { "as-child": "" } }, [t(n.Button, { attrs: {
		variant: "outline",
		size: "sm"
	} }, [e._v(e._s(n.open ? "Скрыть параметры" : "Показать параметры"))])], 1), t(n.CollapsibleContent, { staticClass: "mgc:pt-3 mgc:text-sm mgc:text-muted-foreground" }, [e._v("Давление 160 бар, температура масла 45 °C")])], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { c as default };
