import { o as e, t } from "./icons-DdSNVCsN.js";
import { oo as n, vl as r, yi as i } from "./dist-DqEHP8pP.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "list",
	setup(a) {
		return {
			__sfc: !0,
			done: r(""),
			actions: [{
				id: "archive",
				label: "В архив",
				icon: t,
				tone: "secondary"
			}, {
				id: "accept",
				label: "Принять",
				icon: e
			}],
			MobileListItem: i,
			SwipeRow: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-sm mgc:flex-col mgc:gap-3" }, [
		t("div", { staticClass: "mgc:overflow-hidden mgc:rounded-2xl mgc:border" }, [
			t(n.MobileListItem, { attrs: {
				code: "П-04",
				title: "Пресс гидравлический",
				description: "Авария 18 мин · мастер в пути",
				label: "Авария",
				tone: "critical",
				value: "0 шт/ч",
				interactive: ""
			} }),
			t(n.MobileListItem, { attrs: {
				code: "С-12",
				title: "Сварочный робот KR-12",
				description: "Заказ 4471 · 312 из 400",
				label: "Работает",
				tone: "success",
				value: "96 шт/ч",
				interactive: ""
			} }),
			t(n.MobileListItem, { attrs: {
				code: "Л-02",
				title: "Линия окраски",
				description: "Ждёт материал · 7 мин",
				label: "Простой",
				tone: "warning",
				value: "0 шт/ч",
				interactive: ""
			} })
		], 1),
		t("div", { staticClass: "mgc:overflow-hidden mgc:rounded-2xl mgc:border" }, [t(n.SwipeRow, {
			attrs: { actions: n.actions },
			on: { action: function(e) {
				n.done = e === "accept" ? "Заявка принята" : "Заявка в архиве";
			} }
		}, [t(n.MobileListItem, { attrs: {
			code: "К-01",
			title: "Конвейер сборки",
			description: "Сдвиньте влево",
			label: "Новая",
			tone: "info"
		} })], 1)], 1),
		t("p", {
			staticClass: "mgc:text-sm mgc:text-muted-foreground",
			attrs: { role: "status" }
		}, [e._v(e._s(n.done))])
	]);
}, [], !1, null, null, null, null)).exports;
export { o as default };
