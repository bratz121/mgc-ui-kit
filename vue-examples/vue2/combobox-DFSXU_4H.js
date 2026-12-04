import { At as e, Ct as t, Dt as n, Et as r, Ot as i, St as a, Tt as o, Zn as s, kt as c, ll as l, nr as u, wt as d, xt as f } from "./dist-CfeU8Hgd.js";
import { t as p } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var m = (/* @__PURE__ */ p({
	__name: "combobox",
	setup(p) {
		return {
			__sfc: !0,
			press: [{
				value: "p400",
				label: "Пресс П-400"
			}, {
				value: "p630",
				label: "Пресс П-630"
			}],
			weld: [{
				value: "r1",
				label: "Робот сварки R-1"
			}, {
				value: "r2",
				label: "Робот сварки R-2"
			}],
			people: [
				{
					value: "ivanov",
					label: "Иванов И. И."
				},
				{
					value: "petrov",
					label: "Петров П. П."
				},
				{
					value: "sidorova",
					label: "Сидорова А. В."
				}
			],
			equipment: l(""),
			team: l(["ivanov"]),
			Combobox: f,
			ComboboxCollection: a,
			ComboboxContent: t,
			ComboboxEmpty: d,
			ComboboxGroup: o,
			ComboboxInput: r,
			ComboboxItem: n,
			ComboboxLabel: i,
			ComboboxList: c,
			ComboboxSeparator: e,
			Field: s,
			FieldLabel: u
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:gap-6 mgc:md:grid-cols-2" }, [t(n.Field, [t(n.FieldLabel, { attrs: { for: "cb-equipment" } }, [e._v("Оборудование")]), t(n.Combobox, {
		attrs: { items: [{
			label: "Прессовый цех",
			items: n.press
		}, {
			label: "Сварочный цех",
			items: n.weld
		}] },
		model: {
			value: n.equipment,
			callback: function(e) {
				n.equipment = e;
			},
			expression: "equipment"
		}
	}, [t(n.ComboboxInput, { attrs: {
		id: "cb-equipment",
		placeholder: "Найти оборудование",
		"show-clear": ""
	} }), t(n.ComboboxContent, [t(n.ComboboxEmpty, [e._v("Ничего не найдено")]), t(n.ComboboxList, [
		t(n.ComboboxGroup, { attrs: { items: n.press } }, [t(n.ComboboxLabel, [e._v("Прессовый цех")]), t(n.ComboboxCollection, { scopedSlots: e._u([{
			key: "default",
			fn: function({ item: r }) {
				return [t(n.ComboboxItem, { attrs: { value: r.value } }, [e._v(e._s(r.label))])];
			}
		}]) })], 1),
		t(n.ComboboxSeparator),
		t(n.ComboboxGroup, { attrs: { items: n.weld } }, [t(n.ComboboxLabel, [e._v("Сварочный цех")]), t(n.ComboboxCollection, { scopedSlots: e._u([{
			key: "default",
			fn: function({ item: r }) {
				return [t(n.ComboboxItem, { attrs: { value: r.value } }, [e._v(e._s(r.label))])];
			}
		}]) })], 1)
	], 1)], 1)], 1)], 1), t(n.Field, [t(n.FieldLabel, { attrs: { for: "cb-team" } }, [e._v("Бригада")]), t(n.Combobox, {
		attrs: {
			id: "cb-team",
			multiple: "",
			items: n.people,
			placeholder: "Добавить"
		},
		model: {
			value: n.team,
			callback: function(e) {
				n.team = e;
			},
			expression: "team"
		}
	})], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { m as default };
