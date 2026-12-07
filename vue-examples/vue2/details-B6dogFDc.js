import { Hn as e, io as t, ln as n, tn as r, un as i, vl as a } from "./dist-DqEHP8pP.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "details",
	setup(o) {
		let s = a("Иванов И. И."), c = a(""), l = (e) => e.trim() ? null : "Укажите исполнителя";
		async function u(e) {
			if (await new Promise((e) => setTimeout(e, 600)), e.includes("ошибка")) throw Error("сервер недоступен");
			s.value = e;
		}
		function d(e) {
			c.value = e;
		}
		return {
			__sfc: !0,
			owner: s,
			note: c,
			required: l,
			saveOwner: u,
			saveNote: d,
			CopyButton: r,
			DescriptionItem: n,
			DescriptionList: i,
			EditInPlace: e,
			StatusBadge: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.DescriptionList, { attrs: { columns: 3 } }, [
		t(n.DescriptionItem, { attrs: { label: "Номер" } }, [t("span", { staticClass: "mgc:font-mono" }, [e._v("ЗН-2026-00481")]), t(n.CopyButton, { attrs: {
			text: "ЗН-2026-00481",
			label: "Копировать номер заявки"
		} })], 1),
		t(n.DescriptionItem, { attrs: { label: "Статус" } }, [t(n.StatusBadge, { attrs: { status: "in_progress" } })], 1),
		t(n.DescriptionItem, { attrs: {
			label: "Оборудование",
			value: "Пресс ПР-114"
		} }),
		t(n.DescriptionItem, { attrs: { label: "Исполнитель" } }, [t(n.EditInPlace, { attrs: {
			value: n.owner,
			label: "Исполнитель",
			save: n.saveOwner,
			validate: n.required
		} })], 1),
		t(n.DescriptionItem, { attrs: {
			label: "Простой, мин",
			value: 0
		} }),
		t(n.DescriptionItem, { attrs: { label: "Закрыта" } }),
		t(n.DescriptionItem, { attrs: {
			label: "Комментарий",
			wide: ""
		} }, [t(n.EditInPlace, { attrs: {
			value: n.note,
			label: "Комментарий",
			multiline: "",
			"empty-text": "Добавить комментарий",
			save: n.saveNote
		} })], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
