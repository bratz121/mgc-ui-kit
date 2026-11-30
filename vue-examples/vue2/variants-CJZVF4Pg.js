import { _ as e, v as t, x as n } from "./icons-C30hOJV-.js";
import { P as r } from "./dist-DuoICDEY.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "variants",
	setup(i) {
		return {
			__sfc: !0,
			PencilIcon: e,
			PlusIcon: t,
			Trash2Icon: n,
			Button: r
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:flex-col mgc:gap-4" }, [t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, [
		t(n.Button, [t(n.PlusIcon, { attrs: { "data-icon": "inline-start" } }), e._v("Создать заявку")], 1),
		t(n.Button, { attrs: { variant: "outline" } }, [e._v("Отмена")]),
		t(n.Button, { attrs: { variant: "secondary" } }, [e._v("Черновик")]),
		t(n.Button, { attrs: { variant: "ghost" } }, [e._v("Подробнее")]),
		t(n.Button, { attrs: { variant: "destructive" } }, [t(n.Trash2Icon, { attrs: { "data-icon": "inline-start" } }), e._v("Удалить")], 1),
		t(n.Button, { attrs: {
			as: "a",
			href: "#buttons",
			variant: "link"
		} }, [e._v("Ссылка")]),
		t(n.Button, { attrs: { disabled: "" } }, [e._v("Недоступно")])
	], 1), t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2" }, [
		t(n.Button, { attrs: { size: "xs" } }, [e._v("Очень маленькая")]),
		t(n.Button, { attrs: { size: "sm" } }, [e._v("Маленькая")]),
		t(n.Button, [e._v("Обычная")]),
		t(n.Button, { attrs: { size: "lg" } }, [e._v("Большая")]),
		t(n.Button, { attrs: {
			size: "icon",
			variant: "outline"
		} }, [t(n.PencilIcon), t("span", { staticClass: "mgc:sr-only" }, [e._v("Изменить")])], 1)
	], 1)]);
}, [], !1, null, null, null, null)).exports;
export { a as default };
