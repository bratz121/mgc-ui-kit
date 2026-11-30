import { Cr as e, En as t, Sr as n, Tn as r, ci as i, di as a, fi as o, li as s, mi as c, pi as l, ps as u, si as d, ui as f, xn as p } from "./dist-BV4JR96J.js";
import { t as m } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var h = (/* @__PURE__ */ m({
	__name: "select",
	setup(m) {
		return {
			__sfc: !0,
			line: u("press-1"),
			unit: u("pcs"),
			Field: p,
			FieldGroup: r,
			FieldLabel: t,
			NativeSelect: n,
			NativeSelectOption: e,
			Select: d,
			SelectContent: i,
			SelectGroup: s,
			SelectItem: f,
			SelectLabel: a,
			SelectSeparator: o,
			SelectTrigger: l,
			SelectValue: c
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.FieldGroup, { staticClass: "mgc:w-full mgc:max-w-sm" }, [t(n.Field, [t(n.FieldLabel, { attrs: { id: "sl-line" } }, [e._v("Линия")]), t(n.Select, { model: {
		value: n.line,
		callback: function(e) {
			n.line = e;
		},
		expression: "line"
	} }, [t(n.SelectTrigger, {
		staticClass: "mgc:w-full",
		attrs: { "aria-labelledby": "sl-line" }
	}, [t(n.SelectValue)], 1), t(n.SelectContent, [
		t(n.SelectGroup, [
			t(n.SelectLabel, [e._v("Прессовый цех")]),
			t(n.SelectItem, { attrs: { value: "press-1" } }, [e._v("Пресс П-400")]),
			t(n.SelectItem, { attrs: { value: "press-2" } }, [e._v("Пресс П-630")])
		], 1),
		t(n.SelectSeparator),
		t(n.SelectGroup, [
			t(n.SelectLabel, [e._v("Сварочный цех")]),
			t(n.SelectItem, { attrs: { value: "weld-1" } }, [e._v("Робот R-1")]),
			t(n.SelectItem, { attrs: {
				value: "weld-2",
				disabled: ""
			} }, [e._v("Робот R-2 (в ремонте)")])
		], 1)
	], 1)], 1)], 1), t(n.Field, [t(n.FieldLabel, { attrs: { for: "ns-unit" } }, [e._v("Единица измерения (системный список)")]), t(n.NativeSelect, {
		attrs: { id: "ns-unit" },
		model: {
			value: n.unit,
			callback: function(e) {
				n.unit = e;
			},
			expression: "unit"
		}
	}, [t(n.NativeSelectOption, { attrs: { value: "pcs" } }, [e._v("шт.")]), t(n.NativeSelectOption, { attrs: { value: "kg" } }, [e._v("кг")])], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { h as default };
