import { _ as e, l as t, r as n } from "./icons-DAQqA3wV.js";
import { Br as r, Ir as i, Lr as a, N as o, Pr as s, bi as c, mt as l, vi as u, vl as d } from "./dist-BeDrfJxo.js";
import { t as f } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var p = (/* @__PURE__ */ f({
	__name: "screen",
	setup(f) {
		return {
			__sfc: !0,
			tab: d("requests"),
			filter: d("all"),
			back: d(0),
			NAV: [
				{
					id: "home",
					label: "Главная",
					icon: e
				},
				{
					id: "requests",
					label: "Заявки",
					icon: t,
					badge: 3
				},
				{
					id: "alerts",
					label: "События",
					icon: n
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
			BottomNav: o,
			ChipScroller: l,
			Item: s,
			ItemContent: i,
			ItemDescription: a,
			ItemTitle: r,
			MobileHeader: u,
			MobileSection: c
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
