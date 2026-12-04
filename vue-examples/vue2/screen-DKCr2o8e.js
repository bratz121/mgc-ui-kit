import { n as e, p as t, s as n } from "./icons-C84NVFLe.js";
import { Fr as r, Mr as i, N as a, Pr as o, Rr as s, fl as c, gi as l, hi as u, mt as d } from "./dist-DbHcI_0r.js";
import { t as f } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var p = (/* @__PURE__ */ f({
	__name: "screen",
	setup(f) {
		return {
			__sfc: !0,
			tab: c("requests"),
			filter: c("all"),
			back: c(0),
			NAV: [
				{
					id: "home",
					label: "Главная",
					icon: t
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
					icon: e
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
			BottomNav: a,
			ChipScroller: d,
			Item: i,
			ItemContent: o,
			ItemDescription: r,
			ItemTitle: s,
			MobileHeader: u,
			MobileSection: l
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
