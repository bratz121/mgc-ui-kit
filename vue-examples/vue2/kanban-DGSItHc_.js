import { Fs as e, Yt as t, or as n } from "./dist-DUBfymC9.js";
import { t as r } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var i = (/* @__PURE__ */ r({
	__name: "kanban",
	setup(r) {
		return {
			__sfc: !0,
			COLUMNS: [
				{
					id: "new",
					title: "Новые",
					accent: "var(--info)"
				},
				{
					id: "work",
					title: "В работе",
					accent: "var(--warning)"
				},
				{
					id: "done",
					title: "Выполнены",
					accent: "var(--success)"
				}
			],
			requests: e([
				{
					id: "r481",
					column: "new",
					title: "Течь масла"
				},
				{
					id: "r482",
					column: "new",
					title: "Замена датчика"
				},
				{
					id: "r483",
					column: "work",
					title: "Калибровка"
				}
			]),
			label: (e) => e.title,
			DragHandle: t,
			KanbanBoard: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:w-full" }, [t(n.KanbanBoard, {
		attrs: {
			columns: n.COLUMNS,
			"get-label": n.label
		},
		scopedSlots: e._u([{
			key: "default",
			fn: function({ item: r }) {
				return [t("div", { staticClass: "mgc:flex mgc:items-center mgc:gap-2 mgc:rounded-lg mgc:border mgc:bg-card mgc:p-3 mgc:text-sm mgc:shadow-xs" }, [t("span", { staticClass: "mgc:flex-1 mgc:font-medium" }, [e._v(e._s(r.title))]), t(n.DragHandle, { staticClass: "mgc:-my-1 mgc:-mr-1" })], 1)];
			}
		}]),
		model: {
			value: n.requests,
			callback: function(e) {
				n.requests = e;
			},
			expression: "requests"
		}
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { i as default };
