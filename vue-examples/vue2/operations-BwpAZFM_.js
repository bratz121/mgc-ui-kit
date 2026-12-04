import { Kr as e, T as t, _a as n, ll as r, o as i, rn as a, sl as o, zt as s } from "./dist-CfeU8Hgd.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "operations",
	setup(c) {
		let l = [
			{
				id: "08",
				label: "08:00"
			},
			{
				id: "09",
				label: "09:00"
			},
			{
				id: "10",
				label: "10:00"
			}
		], u = [{
			id: "team-a",
			label: "Бригада А",
			slots: {
				"08": "free",
				"09": "busy"
			}
		}, {
			id: "team-b",
			label: "Бригада Б",
			slots: {
				"08": "busy",
				"09": "free",
				10: "free"
			}
		}], d = r(null), f = o(() => [{
			id: "today",
			label: "Текущая смена",
			events: [{
				id: "maintenance",
				start: "07:30",
				title: "Подготовка к осмотру"
			}, ...d.value ? [{
				id: "reserved",
				start: d.value.columnId + ":00",
				title: "Осмотр: " + u.find((e) => e.id === d.value?.rowId)?.label
			}] : []]
		}]), p = r([{
			id: "1",
			title: "Акт осмотра",
			priority: "attention"
		}, {
			id: "2",
			title: "Показания шлюза"
		}]), m = r(null), h = r(""), g = o(() => [{
			id: "check",
			label: "Все записи обработаны",
			passed: !p.value.length,
			detail: "Осталось: " + p.value.length
		}]);
		function _(e, t) {
			h.value = (t === "approve" ? "Принято: " : "Возвращено: ") + (p.value.find((t) => t.id === e)?.title ?? ""), p.value = p.value.filter((t) => t.id !== e), m.value = null;
		}
		return {
			__sfc: !0,
			columns: l,
			rows: u,
			slot: d,
			days: f,
			queue: p,
			selected: m,
			decision: h,
			checks: g,
			decide: _,
			fields: [{
				id: "limit",
				label: "Порог"
			}, {
				id: "unit",
				label: "Единица"
			}],
			records: [{
				id: "old",
				title: "До",
				values: {
					limit: "150",
					unit: "мс"
				}
			}, {
				id: "next",
				title: "После",
				values: {
					limit: "130",
					unit: "мс"
				}
			}],
			size: r(2),
			AgendaList: i,
			AvailabilityGrid: t,
			CompareRecords: s,
			DataQualityPanel: a,
			LoadMoreList: e,
			ReviewQueue: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [
		t(n.AvailabilityGrid, {
			attrs: {
				columns: n.columns,
				rows: n.rows
			},
			model: {
				value: n.slot,
				callback: function(e) {
					n.slot = e;
				},
				expression: "slot"
			}
		}),
		t(n.AgendaList, { attrs: { days: n.days } }),
		t(n.CompareRecords, { attrs: {
			fields: n.fields,
			records: n.records,
			"differences-only": ""
		} })
	], 1), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [
		t(n.ReviewQueue, {
			attrs: {
				items: n.queue,
				"on-decision": n.decide
			},
			model: {
				value: n.selected,
				callback: function(e) {
					n.selected = e;
				},
				expression: "selected"
			}
		}),
		n.decision ? t("p", {
			staticClass: "mgc:text-sm",
			attrs: { role: "status" }
		}, [e._v(e._s(n.decision))]) : e._e(),
		t(n.DataQualityPanel, { attrs: { checks: n.checks } }),
		t(n.LoadMoreList, {
			attrs: {
				count: n.size,
				total: 6,
				"has-more": n.size < 6
			},
			on: { load: function(e) {
				n.size = Math.min(6, n.size + 2);
			} }
		}, [t("ul", {
			staticClass: "mgc:grid mgc:gap-1 mgc:text-sm",
			attrs: { "aria-label": "История осмотров" }
		}, e._l(n.size, function(n) {
			return t("li", { key: n }, [e._v("Осмотр № " + e._s(n))]);
		}), 0)])
	], 1)]);
}, [], !1, null, null, null, null)).exports;
export { l as default };
