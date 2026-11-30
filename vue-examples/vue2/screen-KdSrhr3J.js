import { f as e, n as t, o as n } from "./icons-CMdU5ViU.js";
import { D as r, Jn as i, Kn as a, Qn as o, Yn as s, nt as c, ps as l, vr as u, yr as d } from "./dist-BV4JR96J.js";
import { t as f } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var p = (/* @__PURE__ */ f({
	__name: "screen",
	setup(f) {
		return {
			__sfc: !0,
			tab: l("requests"),
			filter: l("all"),
			back: l(0),
			NAV: [
				{
					id: "home",
					label: "Главная",
					icon: e
				},
				{
					id: "requests",
					label: "Заявки",
					icon: n,
					badge: 3
				},
				{
					id: "alerts",
					label: "События",
					icon: t
				}
			],
			FILTERS: [
				{
					value: "all",
					label: "Все",
					count: 12
				},
				{
					value: "mine",
					label: "Мои",
					count: 3
				},
				{
					value: "late",
					label: "Просрочены",
					count: 1
				}
			],
			BottomNav: r,
			ChipScroller: c,
			Item: a,
			ItemContent: i,
			ItemDescription: s,
			ItemTitle: o,
			MobileHeader: u,
			MobileSection: d
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:mx-auto mgc:flex mgc:h-[30rem] mgc:w-full mgc:max-w-sm mgc:flex-col mgc:overflow-hidden mgc:rounded-2xl mgc:border mgc:bg-background" }, [
		t(n.MobileHeader, {
			attrs: {
				title: "Заявки",
				subtitle: n.back ? "Нажато «Назад»" : "Прессовый цех",
				"show-back": ""
			},
			on: { back: function(e) {
				n.back += 1;
			} }
		}),
		t("div", {
			staticClass: "mgc:flex-1 mgc:overflow-y-auto",
			attrs: {
				tabindex: "0",
				role: "region",
				"aria-label": "Список заявок"
			}
		}, [t(n.ChipScroller, {
			attrs: {
				options: n.FILTERS,
				"aria-label": "Фильтр заявок"
			},
			model: {
				value: n.filter,
				callback: function(e) {
					n.filter = e;
				},
				expression: "filter"
			}
		}), t(n.MobileSection, { attrs: { title: "Сегодня" } }, [t("div", { staticClass: "mgc:flex mgc:flex-col mgc:gap-2 mgc:px-4" }, e._l(3, function(r) {
			return t(n.Item, {
				key: r,
				attrs: { variant: "outline" }
			}, [t(n.ItemContent, [t(n.ItemTitle, [e._v("ЗН-2026-0048" + e._s(r))]), t(n.ItemDescription, [e._v("Течь масла, пресс П-400")])], 1)], 1);
		}), 1)])], 1),
		t(n.BottomNav, {
			attrs: { items: n.NAV },
			model: {
				value: n.tab,
				callback: function(e) {
					n.tab = e;
				},
				expression: "tab"
			}
		})
	], 1);
}, [], !1, null, null, null, null)).exports;
export { p as default };
