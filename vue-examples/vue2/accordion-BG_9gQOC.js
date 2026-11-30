import { i as e, n as t, r as n, t as r } from "./dist-DuoICDEY.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "accordion",
	setup(i) {
		return {
			__sfc: !0,
			Accordion: r,
			AccordionContent: t,
			AccordionItem: n,
			AccordionTrigger: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Accordion, {
		staticClass: "mgc:w-full mgc:max-w-xl",
		attrs: {
			type: "single",
			collapsible: "",
			"default-value": "create"
		}
	}, [t(n.AccordionItem, { attrs: { value: "create" } }, [t(n.AccordionTrigger, [e._v("Как создать заявку?")]), t(n.AccordionContent, [e._v("Нажмите «Создать заявку», выберите оборудование и опишите неисправность.")])], 1), t(n.AccordionItem, { attrs: { value: "notify" } }, [t(n.AccordionTrigger, [e._v("Кто получает уведомления?")]), t(n.AccordionContent, [e._v("Мастер участка и назначенный исполнитель.")])], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { a as default };
