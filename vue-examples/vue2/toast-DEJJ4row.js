import { H as e, cl as t } from "./dist-DbHcI_0r.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "toast",
	setup(n) {
		return {
			__sfc: !0,
			created: () => t.success("Заявка создана", { description: "ЗН-2026-00481" }),
			warn: () => t.warning("Срок выполнения истекает завтра"),
			fail: () => t.error("Не удалось сохранить"),
			Button: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:gap-2" }, [
		t(n.Button, {
			attrs: { variant: "outline" },
			on: { click: n.created }
		}, [e._v("Успех")]),
		t(n.Button, {
			attrs: { variant: "outline" },
			on: { click: n.warn }
		}, [e._v("Предупреждение")]),
		t(n.Button, {
			attrs: { variant: "outline" },
			on: { click: n.fail }
		}, [e._v("Ошибка")])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { r as default };
