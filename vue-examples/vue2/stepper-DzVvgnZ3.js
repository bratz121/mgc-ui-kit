import { eo as e, fl as t } from "./dist-DbHcI_0r.js";
import { t as n } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var r = (/* @__PURE__ */ n({
	__name: "stepper",
	setup(n) {
		let r = [
			{
				id: "request",
				title: "Запрос",
				description: "Петрова А. С., 24.11"
			},
			{
				id: "estimate",
				title: "Оценка",
				description: "Нужно уточнить расчёт",
				status: "problem"
			},
			{
				id: "trial",
				title: "Пробная партия",
				description: "Не требуется",
				status: "skipped"
			},
			{
				id: "approve",
				title: "Согласование",
				description: "Срок 02.12"
			},
			{
				id: "launch",
				title: "Внедрение"
			}
		], i = t("");
		return {
			__sfc: !0,
			steps: r,
			opened: i,
			open: (e) => i.value = r.find((t) => t.id === e)?.title ?? "",
			Stepper: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, [t(n.Stepper, {
		attrs: {
			steps: n.steps,
			value: "approve",
			label: "Этапы запроса",
			clickable: ""
		},
		on: { "step-click": n.open }
	}), t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Открыт этап: " + e._s(n.opened || "не выбран"))])], 1);
}, [], !1, null, null, null, null)).exports;
export { r as default };
