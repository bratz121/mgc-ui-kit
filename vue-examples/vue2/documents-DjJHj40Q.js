import { lr as e, vl as t, yn as n } from "./dist-DqEHP8pP.js";
import { t as r } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var i = (/* @__PURE__ */ r({
	__name: "documents",
	setup(r) {
		let i = [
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
		], a = t("summary"), o = t([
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
		]), s = {
			pause: "paused",
			start: "uploading",
			resume: "uploading",
			retry: "uploading"
		};
		function c(e, t) {
			t === "remove" ? o.value = o.value.filter((t) => t.id !== e) : o.value = o.value.map((n) => n.id === e ? {
				...n,
				state: s[t],
				detail: void 0,
				progress: t === "retry" ? 0 : n.progress
			} : n);
		}
		return {
			__sfc: !0,
			sheets: i,
			sheet: a,
			files: o,
			states: s,
			update: c,
			DocumentPager: n,
			FileTransferQueue: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-3 mgc:lg:grid-cols-2" }, [t(n.DocumentPager, {
		attrs: { sheets: n.sheets },
		scopedSlots: e._u([{
			key: "default",
			fn: function({ index: r }) {
				return [t("h4", { staticClass: "mgc:mb-2 mgc:font-semibold" }, [e._v(e._s(n.sheets[r].label))]), t("p", { staticClass: "mgc:text-sm" }, [e._v(e._s(n.sheets[r].text))])];
			}
		}]),
		model: {
			value: n.sheet,
			callback: function(e) {
				n.sheet = e;
			},
			expression: "sheet"
		}
	}), t(n.FileTransferQueue, {
		attrs: { items: n.files },
		on: { action: n.update }
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { i as default };
