import { Dr as e, Er as t, Or as n, Tr as r, kr as i, wr as a } from "./dist-DuoICDEY.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "navigation-menu",
	setup(o) {
		return {
			__sfc: !0,
			REPORTS: [
				{
					title: "Выпуск",
					text: "План и факт по линиям"
				},
				{
					title: "Простои",
					text: "Причины и длительность"
				},
				{
					title: "Качество",
					text: "Брак по участкам"
				},
				{
					title: "OEE",
					text: "Загрузка оборудования"
				}
			],
			NavigationMenu: a,
			NavigationMenuContent: r,
			NavigationMenuItem: t,
			NavigationMenuLink: e,
			NavigationMenuList: n,
			NavigationMenuTrigger: i
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:min-h-56 mgc:w-full mgc:items-start" }, [t(n.NavigationMenu, [t(n.NavigationMenuList, [t(n.NavigationMenuItem, [t(n.NavigationMenuTrigger, [e._v("Отчёты")]), t(n.NavigationMenuContent, [t("ul", { staticClass: "mgc:grid mgc:w-[22rem] mgc:max-w-full mgc:gap-1 mgc:sm:grid-cols-2" }, e._l(n.REPORTS, function(r) {
		return t("li", { key: r.title }, [t(n.NavigationMenuLink, {
			staticClass: "mgc:flex-col mgc:items-start mgc:gap-0.5",
			attrs: { href: "#" },
			on: { click: function(e) {
				e.preventDefault();
			} }
		}, [t("span", { staticClass: "mgc:font-medium" }, [e._v(e._s(r.title))]), t("span", { staticClass: "mgc:text-muted-foreground" }, [e._v(e._s(r.text))])])], 1);
	}), 0)])], 1), t(n.NavigationMenuItem, [t(n.NavigationMenuLink, {
		attrs: { href: "#" },
		on: { click: function(e) {
			e.preventDefault();
		} }
	}, [e._v("Справочники")])], 1)], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
