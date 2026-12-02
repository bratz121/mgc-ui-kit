import { u as e, x as t } from "./icons-DUHXw6Kw.js";
import { $a as n, Fi as r, H as i, Sa as a, al as o } from "./dist-BQobIqa8.js";
import { t as s } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var c = (/* @__PURE__ */ s({
	__name: "titles",
	setup(s) {
		return {
			__sfc: !0,
			back: () => o("Возврат к списку заявок"),
			DownloadIcon: e,
			PlusIcon: t,
			Button: i,
			PageTitle: r,
			SectionTitle: a,
			StatusBadge: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-6" }, [
		t(n.PageTitle, {
			attrs: {
				level: 3,
				title: "Мониторинг почты",
				description: "Площадка Липецк, обновлено в 10:42"
			},
			scopedSlots: e._u([{
				key: "actions",
				fn: function() {
					return [t(n.Button, { attrs: { variant: "outline" } }, [t(n.DownloadIcon, { attrs: { "data-icon": "inline-start" } }), e._v("Выгрузить")], 1), t(n.Button, [t(n.PlusIcon, { attrs: { "data-icon": "inline-start" } }), e._v("Создать")], 1)];
				},
				proxy: !0
			}])
		}),
		t(n.SectionTitle, { attrs: {
			title: "Выпуск по линиям",
			value: "1 284 шт",
			level: 3
		} }, [t(n.Button, { attrs: {
			variant: "ghost",
			size: "icon-sm"
		} }, [t(n.DownloadIcon), t("span", { staticClass: "mgc:sr-only" }, [e._v("Выгрузить график")])], 1)], 1),
		t(n.PageTitle, {
			attrs: {
				level: 3,
				title: "Запрос ЗИ-2026-118",
				"show-back": ""
			},
			on: { back: n.back },
			scopedSlots: e._u([{
				key: "status",
				fn: function() {
					return [t(n.StatusBadge, { attrs: { status: "in_progress" } })];
				},
				proxy: !0
			}])
		}),
		t(n.PageTitle, { attrs: {
			level: 3,
			title: "Заголовок без плашки",
			variant: "plain"
		} })
	], 1);
}, [], !1, null, null, null, null)).exports;
export { c as default };
