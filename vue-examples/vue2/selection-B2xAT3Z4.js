import { Ao as e, H as t, V as n, ll as r, lr as i, pt as a, sl as o, xa as s } from "./dist-CfeU8Hgd.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "selection",
	setup(c) {
		let l = r(""), u = r(["p1"]), d = r([]), f = r(""), p = r([{
			id: "shift",
			label: "Смена",
			value: "Утренняя"
		}, {
			id: "status",
			label: "Статус",
			value: "Активный"
		}]), m = [
			{
				id: "p1",
				label: "Привод А-114",
				description: "Цех № 1"
			},
			{
				id: "p2",
				label: "Насос Н-602",
				description: "Цех № 2"
			},
			{
				id: "p3",
				label: "Датчик Д-14",
				disabled: !0
			}
		], h = [{
			id: "identify",
			label: "Сверить номера"
		}, {
			id: "confirm",
			label: "Уведомить смену"
		}], g = o(() => m.filter((e) => u.value.includes(e.id) || e.label.toLocaleLowerCase("ru").includes(l.value.trim().toLocaleLowerCase("ru"))));
		function _(e) {
			p.value = p.value.filter((t) => t.id !== e);
		}
		function v() {
			p.value = [];
		}
		function y() {
			f.value = "Назначено активов: " + u.value.length, u.value = [];
		}
		return {
			__sfc: !0,
			search: l,
			selected: u,
			checked: d,
			saved: f,
			filters: p,
			items: m,
			tasks: h,
			visible: g,
			remove: _,
			clearFilters: v,
			save: y,
			BulkActionBar: n,
			Button: t,
			Checklist: a,
			FilterBar: i,
			SearchField: s,
			TransferList: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-3" }, [
		t(n.SearchField, {
			attrs: {
				label: "Поиск оборудования",
				placeholder: "Насос, датчик, привод"
			},
			model: {
				value: n.search,
				callback: function(e) {
					n.search = e;
				},
				expression: "search"
			}
		}),
		t(n.FilterBar, { attrs: {
			filters: n.filters,
			"on-remove": n.remove,
			"on-clear": n.clearFilters
		} }),
		t(n.TransferList, {
			attrs: {
				items: n.visible,
				label: "Оборудование для обслуживания"
			},
			model: {
				value: n.selected,
				callback: function(e) {
					n.selected = e;
				},
				expression: "selected"
			}
		}),
		t(n.Checklist, {
			attrs: {
				items: n.tasks,
				label: "Подготовка списка"
			},
			model: {
				value: n.checked,
				callback: function(e) {
					n.checked = e;
				},
				expression: "checked"
			}
		}),
		t(n.BulkActionBar, {
			attrs: { count: n.selected.length },
			on: { clear: function(e) {
				n.selected = [];
			} }
		}, [t(n.Button, {
			attrs: {
				type: "button",
				size: "sm",
				disabled: n.checked.length !== n.tasks.length
			},
			on: { click: n.save }
		}, [e._v("Назначить обслуживание")])], 1),
		n.saved ? t("p", {
			staticClass: "mgc:text-sm mgc:text-success",
			attrs: { role: "status" }
		}, [e._v(e._s(n.saved))]) : e._e()
	], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
