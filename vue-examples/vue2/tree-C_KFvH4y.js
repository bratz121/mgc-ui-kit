import { Mo as e, br as t, fl as n } from "./dist-DbHcI_0r.js";
import { t as r } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var i = (/* @__PURE__ */ r({
	__name: "tree",
	setup(r) {
		return {
			__sfc: !0,
			nodes: [{
				id: "lipetsk",
				label: "Липецк",
				children: [
					{
						id: "assembly",
						label: "Участок сборки",
						meta: "3 заявки",
						children: [{
							id: "line-1",
							label: "Линия сборки №1",
							children: [{
								id: "pr-114",
								label: "Пресс ПР-114",
								meta: "2"
							}, {
								id: "gm-41",
								label: "Гайковёрт ГМ-41",
								meta: "1"
							}]
						}, {
							id: "line-2",
							label: "Линия сборки №2"
						}]
					},
					{
						id: "paint",
						label: "Окраска",
						children: [{
							id: "ko-03",
							label: "Камера КО-03"
						}]
					},
					{
						id: "archive",
						label: "Списанное оборудование",
						disabled: !0
					}
				]
			}],
			selected: n("pr-114"),
			query: n(""),
			Input: t,
			TreeView: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:max-w-md mgc:flex-col mgc:gap-3" }, [
		t(n.Input, {
			attrs: {
				"aria-label": "Поиск оборудования",
				placeholder: "Поиск оборудования"
			},
			model: {
				value: n.query,
				callback: function(e) {
					n.query = e;
				},
				expression: "query"
			}
		}),
		t(n.TreeView, {
			attrs: {
				nodes: n.nodes,
				query: n.query,
				"default-expanded": [
					"lipetsk",
					"assembly",
					"line-1"
				],
				label: "Оборудование"
			},
			model: {
				value: n.selected,
				callback: function(e) {
					n.selected = e;
				},
				expression: "selected"
			}
		}),
		t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Выбрано: " + e._s(n.selected))])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { i as default };
