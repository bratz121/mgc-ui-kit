import { Cn as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, q as s, xt as c } from "./PopperRoot-B1MCp0uD.js";
import { sr as l, vn as u } from "./isolated-B96tTngu.js";
// packages/ui-vue/examples/form-studio/documents.vue?vue&type=script&setup=true&lang.ts
var d = { class: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-3 mgc:lg:grid-cols-2" }, f = { class: "mgc:mb-2 mgc:font-semibold" }, p = { class: "mgc:text-sm" }, m = /* @__PURE__ */ o({
	__name: "documents",
	setup(o) {
		let m = [
			{
				id: "summary",
				label: "Титульный лист",
				text: "Паспорт привода ПР-114. Участок № 4."
			},
			{
				id: "checklist",
				label: "Карта контроля",
				text: "Проверьте уровень вибрации, затяжку крепежа и чистоту фильтра."
			},
			{
				id: "revision",
				label: "Ревизии",
				text: "Ревизия 02 — заменён приводной ремень."
			}
		], h = t("summary"), g = t([
			{
				id: "passport",
				label: "Паспорт привода.pdf",
				state: "done",
				progress: 100
			},
			{
				id: "snapshot",
				label: "Показания прибора.csv",
				state: "uploading",
				progress: 45
			},
			{
				id: "photo",
				label: "Фото зоны осмотра.jpg",
				state: "error",
				progress: 17,
				detail: "Передача прервалась"
			}
		]), _ = {
			pause: "paused",
			start: "uploading",
			resume: "uploading",
			retry: "uploading"
		};
		function v(e, t) {
			t === "remove" ? g.value = g.value.filter((t) => t.id !== e) : g.value = g.value.map((n) => n.id === e ? {
				...n,
				state: _[t],
				detail: void 0,
				progress: t === "retry" ? 0 : n.progress
			} : n);
		}
		return (t, o) => (c(), r("div", d, [i(a(u), {
			modelValue: h.value,
			"onUpdate:modelValue": o[0] ||= (e) => h.value = e,
			sheets: m
		}, {
			default: n(({ index: t }) => [s("h4", f, e(m[t].label), 1), s("p", p, e(m[t].text), 1)]),
			_: 1
		}, 8, ["modelValue"]), i(a(l), {
			items: g.value,
			onAction: v
		}, null, 8, ["items"])]));
	}
});
export { m as default };
