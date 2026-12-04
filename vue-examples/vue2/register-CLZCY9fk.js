import { Hn as e, Io as t, Ja as n, bt as r, fl as i, ia as a, ul as o, ya as s } from "./dist-DbHcI_0r.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "register",
	setup(c) {
		let l = [{
			id: "status",
			label: "Статус",
			locked: !0
		}, {
			id: "owner",
			label: "Ответственный",
			editable: !0
		}], u = i(l.map((e) => e.id)), d = i("list"), f = i([]), p = i("all"), m = i([]), h = i([{
			id: "all",
			label: "Все работы",
			protected: !0
		}]), g = i("all"), _ = /* @__PURE__ */ new Map(), v = i([
			{
				id: "1",
				label: "Осмотр привода",
				cells: {
					status: "Готово",
					owner: "Смена А"
				}
			},
			{
				id: "2",
				label: "Замена датчика",
				cells: {
					status: "В работе",
					owner: "Смена Б"
				}
			},
			{
				id: "3",
				label: "Замер вибрации",
				cells: {
					status: "Ожидает",
					owner: "Смена Б"
				}
			}
		]), y = 1;
		function b() {
			f.value = [...f.value, {
				id: "query-" + y++,
				field: "status",
				operator: "contains",
				value: ""
			}];
		}
		function x(e, t, n) {
			v.value = v.value.map((r) => r.id === e ? {
				...r,
				cells: {
					...r.cells,
					[t]: n
				}
			} : r);
		}
		function S(e) {
			g.value = e;
			let t = _.get(e);
			u.value = t?.columns ?? l.map((e) => e.id), f.value = t?.conditions ?? [], p.value = t?.combine ?? "all", m.value = t?.order ?? [], d.value = t?.mode ?? "list";
		}
		function C(e) {
			let t = "view-" + y++;
			_.set(t, {
				columns: [...u.value],
				conditions: f.value.map((e) => ({ ...e })),
				combine: p.value,
				order: m.value.map((e) => ({ ...e })),
				mode: d.value
			}), h.value = [...h.value, {
				id: t,
				label: e
			}], g.value = t;
		}
		function w(e) {
			_.delete(e), h.value = h.value.filter((t) => t.id !== e), g.value === e && S("all");
		}
		let T = o(() => l.filter((e) => u.value.includes(e.id))), E = o(() => {
			let e = f.value.filter((e) => e.value.trim());
			return v.value.filter(({ cells: t }) => {
				let n = e.map((e) => {
					let n = (t[e.field] ?? "").toLocaleLowerCase("ru"), r = e.value.trim().toLocaleLowerCase("ru");
					return e.operator === "equals" ? n === r : e.operator === "not-equals" ? n !== r : n.includes(r);
				});
				return !e.length || (p.value === "all" ? n.every(Boolean) : n.some(Boolean));
			}).sort((e, t) => {
				for (let n of m.value) {
					let r = (e.cells[n.field] ?? "").localeCompare(t.cells[n.field] ?? "", "ru");
					if (r) return n.direction === "asc" ? r : -r;
				}
				return 0;
			});
		});
		return {
			__sfc: !0,
			fields: l,
			columns: u,
			mode: d,
			conditions: f,
			combine: p,
			order: m,
			views: h,
			current: g,
			definitions: _,
			rows: v,
			count: y,
			add: b,
			edit: x,
			select: S,
			save: C,
			remove: w,
			visibleColumns: T,
			shown: E,
			ColumnChooser: r,
			EditableGrid: e,
			QueryBuilder: a,
			SavedViews: s,
			SortBuilder: n,
			ViewModeSwitcher: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, [
		t(n.SavedViews, {
			attrs: {
				"model-value": n.current,
				views: n.views,
				"on-save": n.save,
				"on-remove": n.remove
			},
			on: { "update:model-value": n.select }
		}),
		t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:items-start mgc:gap-3 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [t(n.ColumnChooser, {
			attrs: { columns: n.fields },
			model: {
				value: n.columns,
				callback: function(e) {
					n.columns = e;
				},
				expression: "columns"
			}
		}), t(n.SortBuilder, {
			attrs: { fields: n.fields },
			model: {
				value: n.order,
				callback: function(e) {
					n.order = e;
				},
				expression: "order"
			}
		})], 1), t(n.QueryBuilder, {
			attrs: {
				mode: n.combine,
				fields: n.fields
			},
			on: {
				"update:mode": function(e) {
					n.combine = e;
				},
				add: n.add
			},
			model: {
				value: n.conditions,
				callback: function(e) {
					n.conditions = e;
				},
				expression: "conditions"
			}
		})], 1),
		t(n.ViewModeSwitcher, { model: {
			value: n.mode,
			callback: function(e) {
				n.mode = e;
			},
			expression: "mode"
		} }),
		n.mode === "list" ? t(n.EditableGrid, { attrs: {
			columns: n.visibleColumns,
			rows: n.shown,
			"on-cell-change": n.edit
		} }) : n.shown.length ? t("ol", {
			staticClass: "mgc:grid mgc:gap-2",
			class: { "mgc:sm:grid-cols-2": n.mode === "cards" }
		}, e._l(n.shown, function(r) {
			return t("li", {
				key: r.id,
				staticClass: "mgc:rounded-lg mgc:border mgc:bg-card mgc:p-3 mgc:text-sm"
			}, [t("strong", [e._v(e._s(r.label))]), e._l(n.visibleColumns, function(n) {
				return t("p", {
					key: n.id,
					staticClass: "mgc:text-muted-foreground"
				}, [e._v(e._s(n.label) + ": " + e._s(r.cells[n.id]))]);
			})], 2);
		}), 0) : t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Ничего не найдено.")])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
