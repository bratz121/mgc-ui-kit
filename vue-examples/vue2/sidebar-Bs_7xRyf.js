import { Ha as e, Ki as t, Ua as n, ll as r, qi as i } from "./dist-CfeU8Hgd.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "sidebar",
	setup(a) {
		return {
			__sfc: !0,
			modules: [
				{
					key: "andon",
					url: "#navigation",
					badge: 3,
					badgeTone: "overdue"
				},
				{ key: "maintenance" },
				{
					key: "qrci",
					url: "#navigation"
				}
			],
			pages: [
				{
					id: "summary",
					title: "Сводка"
				},
				{
					id: "requests",
					title: "Заявки",
					group: "Работа",
					badge: 12
				},
				{
					id: "plan",
					title: "План ППР",
					group: "Работа"
				}
			],
			user: {
				login: "i.ivanov",
				name: "Иван Иванов",
				role: "Мастер участка"
			},
			version: {
				version: "2.4.1",
				appName: "Техобслуживание"
			},
			page: r("requests"),
			theme: r("light"),
			PlatformHeader: t,
			PlatformSidebar: i,
			SidebarInset: e,
			SidebarProvider: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:h-[40rem] mgc:w-full mgc:overflow-hidden mgc:rounded-xl mgc:border" }, [t(n.SidebarProvider, { staticClass: "mgc:h-full mgc:min-h-0" }, [t(n.PlatformSidebar, {
		attrs: {
			theme: n.theme,
			collapsible: "none",
			"location-name": "Площадка Липецк",
			"current-module": "maintenance",
			modules: n.modules,
			pages: n.pages,
			"active-page-id": n.page,
			user: n.user,
			version: n.version
		},
		on: {
			"update:theme": function(e) {
				n.theme = e;
			},
			navigate: function(e) {
				n.page = e;
			}
		}
	}), t(n.SidebarInset, { staticClass: "mgc:max-md:hidden" }, [t(n.PlatformHeader, { attrs: { title: "Техобслуживание" } }), t("p", { staticClass: "mgc:p-6 mgc:text-sm mgc:text-muted-foreground" }, [e._v("Открыт раздел: " + e._s(n.page))])], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { o as default };
