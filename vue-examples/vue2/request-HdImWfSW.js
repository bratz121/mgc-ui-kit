import { $ as e, $n as t, Aa as n, Ca as r, Ea as i, H as a, J as o, Q as s, Ta as c, X as l, Zn as u, br as d, er as f, et as p, fl as m, ho as h, ka as g, nr as _, tr as v, ul as y, wa as b } from "./dist-DbHcI_0r.js";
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
		}], C = m("Пресс П-400"), w = m("ПР42");
		return {
			__sfc: !0,
			WORKSHOPS: S,
			name: C,
			serial: w,
			workshop: m("press"),
			comment: m(""),
			error: y(() => /^[А-Я]{2}-\d{4}$/.test(w.value) ? "" : "Формат: две буквы, дефис и четыре цифры"),
			Button: a,
			Card: o,
			CardContent: l,
			CardFooter: s,
			CardHeader: e,
			CardTitle: p,
			Field: u,
			FieldDescription: t,
			FieldError: f,
			FieldGroup: v,
			FieldLabel: _,
			Input: d,
			Select: r,
			SelectContent: b,
			SelectGroup: c,
			SelectItem: i,
			SelectTrigger: g,
			SelectValue: n,
			Textarea: h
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
