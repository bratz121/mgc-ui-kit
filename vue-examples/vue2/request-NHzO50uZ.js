import { An as e, Ci as t, Dn as n, Fs as r, G as i, On as a, P as o, Ps as s, Si as c, Tn as l, U as u, V as d, Vn as f, W as p, _i as m, gi as h, kn as g, ra as _, vi as v, yi as y, z as b } from "./dist-DUBfymC9.js";
import { t as x } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var S = (/* @__PURE__ */ x({
	__name: "request",
	setup(x) {
		let S = [{
			value: "press",
			label: "Прессовый цех"
		}, {
			value: "weld",
			label: "Сварочный цех"
		}], C = r("Пресс П-400"), w = r("ПР42");
		return {
			__sfc: !0,
			WORKSHOPS: S,
			name: C,
			serial: w,
			workshop: r("press"),
			comment: r(""),
			error: s(() => /^[А-Я]{2}-\d{4}$/.test(w.value) ? "" : "Формат: две буквы, дефис и четыре цифры"),
			Button: o,
			Card: b,
			CardContent: d,
			CardFooter: u,
			CardHeader: p,
			CardTitle: i,
			Field: l,
			FieldDescription: n,
			FieldError: a,
			FieldGroup: g,
			FieldLabel: e,
			Input: f,
			Select: h,
			SelectContent: m,
			SelectGroup: v,
			SelectItem: y,
			SelectTrigger: c,
			SelectValue: t,
			Textarea: _
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Card, { staticClass: "mgc:w-full mgc:max-w-xl" }, [
		t(n.CardHeader, [t(n.CardTitle, [e._v("Заявка на ремонт")])], 1),
		t(n.CardContent, [t(n.FieldGroup, [
			t(n.Field, [t(n.FieldLabel, { attrs: { for: "rq-name" } }, [e._v("Оборудование")]), t(n.Input, {
				attrs: { id: "rq-name" },
				model: {
					value: n.name,
					callback: function(e) {
						n.name = e;
					},
					expression: "name"
				}
			})], 1),
			t(n.Field, { attrs: { "data-invalid": n.error ? !0 : void 0 } }, [
				t(n.FieldLabel, { attrs: { for: "rq-serial" } }, [e._v("Инвентарный номер")]),
				t(n.Input, {
					attrs: {
						id: "rq-serial",
						"aria-invalid": n.error ? !0 : void 0,
						"aria-describedby": "rq-serial-hint"
					},
					model: {
						value: n.serial,
						callback: function(e) {
							n.serial = e;
						},
						expression: "serial"
					}
				}),
				t(n.FieldDescription, { attrs: { id: "rq-serial-hint" } }, [e._v("Например, ПР-0042")]),
				n.error ? t(n.FieldError, [e._v(e._s(n.error))]) : e._e()
			], 1),
			t(n.Field, [t(n.FieldLabel, { attrs: { id: "rq-workshop" } }, [e._v("Цех")]), t(n.Select, { model: {
				value: n.workshop,
				callback: function(e) {
					n.workshop = e;
				},
				expression: "workshop"
			} }, [t(n.SelectTrigger, {
				staticClass: "mgc:w-full",
				attrs: { "aria-labelledby": "rq-workshop" }
			}, [t(n.SelectValue, { attrs: { placeholder: "Выберите цех" } })], 1), t(n.SelectContent, [t(n.SelectGroup, e._l(n.WORKSHOPS, function(r) {
				return t(n.SelectItem, {
					key: r.value,
					attrs: { value: r.value }
				}, [e._v(e._s(r.label))]);
			}), 1)], 1)], 1)], 1),
			t(n.Field, [t(n.FieldLabel, { attrs: { for: "rq-comment" } }, [e._v("Комментарий")]), t(n.Textarea, {
				attrs: {
					id: "rq-comment",
					placeholder: "Что случилось"
				},
				model: {
					value: n.comment,
					callback: function(e) {
						n.comment = e;
					},
					expression: "comment"
				}
			})], 1)
		], 1)], 1),
		t(n.CardFooter, { staticClass: "mgc:justify-end mgc:gap-2" }, [t(n.Button, { attrs: { variant: "outline" } }, [e._v("Отмена")]), t(n.Button, { attrs: { disabled: !!n.error } }, [e._v("Создать")])], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { S as default };
