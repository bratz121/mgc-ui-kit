import { Lo as e, Uo as t, Vr as n, bo as r, vl as i } from "./dist-BeDrfJxo.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "views",
	setup(a) {
		return {
			__sfc: !0,
			expanded: i([]),
			tree: [{
				id: "l1",
				label: "Линия А",
				cells: ["Активна"],
				children: [{
					id: "n1",
					label: "Шлюз Север",
					cells: ["В норме"]
				}, {
					id: "n2",
					label: "Шлюз Юг",
					cells: ["Недоступен"]
				}]
			}],
			logs: Array.from({ length: 1e3 }, (e, t) => ({
				id: String(t + 1),
				label: "Запись № " + (t + 1)
			})),
			key: (e) => e.id,
			changesOnly: i(!1),
			JsonInspector: n,
			TextDiff: r,
			TreeGrid: e,
			VirtualResults: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-2" }, [
		t("label", { staticClass: "mgc:flex mgc:items-center mgc:gap-2 mgc:text-sm" }, [t("input", {
			directives: [{
				name: "model",
				rawName: "v-model",
				value: n.changesOnly,
				expression: "changesOnly"
			}],
			staticClass: "mgc:size-4 mgc:accent-primary",
			attrs: { type: "checkbox" },
			domProps: { checked: Array.isArray(n.changesOnly) ? e._i(n.changesOnly, null) > -1 : n.changesOnly },
			on: { change: function(t) {
				var r = n.changesOnly, i = t.target, a = !!i.checked;
				if (Array.isArray(r)) {
					var o = null, s = e._i(r, o);
					i.checked ? s < 0 && (n.changesOnly = r.concat([o])) : s > -1 && (n.changesOnly = r.slice(0, s).concat(r.slice(s + 1)));
				} else n.changesOnly = a;
			} }
		}), e._v("Только изменения")]),
		t(n.TextDiff, { attrs: {
			before: "Статус: в норме",
			after: "Статус: недоступен",
			"changes-only": n.changesOnly
		} }),
		t(n.JsonInspector, { attrs: { value: {
			site: "Цех 4",
			readings: [184, 31],
			ready: !1
		} } })
	], 1), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-2" }, [t(n.TreeGrid, {
		attrs: {
			expanded: n.expanded,
			columns: ["Состояние"],
			rows: n.tree
		},
		on: { "update:expanded": function(e) {
			n.expanded = e;
		} }
	}), t(n.VirtualResults, {
		attrs: {
			items: n.logs,
			"get-key": n.key,
			label: "Виртуальный архив"
		},
		scopedSlots: e._u([{
			key: "default",
			fn: function({ item: n }) {
				return [t("span", { staticClass: "mgc:text-sm" }, [e._v(e._s(n.label))])];
			}
		}])
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { o as default };
