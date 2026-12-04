import { Aa as e, Ca as t, Ea as n, H as r, Sr as i, Ta as a, Tr as o, Vo as s, Yo as c, Zn as l, br as u, cl as d, er as f, ft as p, ho as m, ka as h, nr as g, tr as _, wa as v, wr as y, xr as b } from "./dist-DbHcI_0r.js";
import { t as x } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var S = (/* @__PURE__ */ x({
	__name: "validation",
	setup(x) {
		let S = [
			{
				value: "press",
				label: "Прессовый цех"
			},
			{
				value: "weld",
				label: "Сварочный участок"
			},
			{
				value: "paint",
				label: "Окрасочный цех"
			}
		], C = "ПР-0001", { values: w, errors: T, set: E, touch: D, submit: O, setErrors: k, reset: A, errorId: j } = s({
			initial: {
				serial: "",
				area: "",
				downtime: "",
				details: "",
				stopped: !1
			},
			rules: {
				serial: [c.required("Укажите инвентарный номер"), c.pattern(/^[А-Я]{2}-\d{4}$/, "Формат: две буквы, дефис, четыре цифры — ПР-0042")],
				area: [c.required("Выберите участок")],
				downtime: [
					c.required("Укажите простой"),
					c.integer(),
					c.min(0),
					c.max(1440, "Не больше суток — 1 440 мин")
				],
				details: [c.minLength(10), c.maxLength(500)]
			},
			id: (e) => `vv-${e}`
		});
		return {
			__sfc: !0,
			AREAS: S,
			TAKEN_SERIAL: C,
			values: w,
			errors: T,
			set: E,
			touch: D,
			submit: O,
			setErrors: k,
			reset: A,
			errorId: j,
			onSubmit: O((e) => {
				e.serial === C ? (k({ serial: "Номер уже занят — проверьте табличку на оборудовании" }), document.getElementById("vv-serial")?.focus()) : (d.success("Заявка создана", { description: `${e.serial} · простой ${Number(e.downtime).toLocaleString("ru-RU")} мин` }), A());
			}),
			onAreaOpen: (e) => {
				e || D("area");
			},
			Button: r,
			Checkbox: p,
			Field: l,
			FieldError: f,
			FieldGroup: _,
			FieldLabel: g,
			Input: u,
			InputGroup: b,
			InputGroupAddon: i,
			InputGroupInput: y,
			InputGroupText: o,
			Select: t,
			SelectContent: v,
			SelectGroup: a,
			SelectItem: n,
			SelectTrigger: h,
			SelectValue: e,
			Textarea: m
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("form", {
		staticClass: "mgc:w-full mgc:max-w-xl",
		attrs: {
			novalidate: "",
			"aria-label": "Заявка с проверкой"
		},
		on: { submit: n.onSubmit }
	}, [t(n.FieldGroup, [
		t("div", { staticClass: "mgc:grid mgc:gap-4 mgc:sm:grid-cols-2" }, [t(n.Field, { attrs: { "data-invalid": n.errors.serial ? !0 : void 0 } }, [
			t(n.FieldLabel, { attrs: { for: "vv-serial" } }, [e._v("Инвентарный номер")]),
			t(n.Input, {
				attrs: {
					id: "vv-serial",
					"model-value": n.values.serial,
					placeholder: "ПР-0042",
					autocomplete: "off",
					"aria-invalid": n.errors.serial ? !0 : void 0,
					"aria-describedby": n.errors.serial ? n.errorId("serial") : void 0
				},
				on: {
					"update:model-value": function(e) {
						n.set("serial", String(e));
					},
					blur: function(e) {
						return n.touch("serial");
					}
				}
			}),
			t(n.FieldError, { attrs: { id: n.errorId("serial") } }, [e._v(e._s(n.errors.serial))])
		], 1), t(n.Field, { attrs: { "data-invalid": n.errors.area ? !0 : void 0 } }, [
			t(n.FieldLabel, { attrs: { for: "vv-area" } }, [e._v("Участок")]),
			t(n.Select, {
				attrs: { "model-value": n.values.area },
				on: {
					"update:model-value": function(e) {
						n.set("area", String(e));
					},
					"update:open": n.onAreaOpen
				}
			}, [t(n.SelectTrigger, {
				staticClass: "mgc:w-full",
				attrs: {
					id: "vv-area",
					"aria-invalid": n.errors.area ? !0 : void 0,
					"aria-describedby": n.errors.area ? n.errorId("area") : void 0
				}
			}, [t(n.SelectValue, { attrs: { placeholder: "Выберите участок" } })], 1), t(n.SelectContent, [t(n.SelectGroup, e._l(n.AREAS, function(r) {
				return t(n.SelectItem, {
					key: r.value,
					attrs: { value: r.value }
				}, [e._v(e._s(r.label))]);
			}), 1)], 1)], 1),
			t(n.FieldError, { attrs: { id: n.errorId("area") } }, [e._v(e._s(n.errors.area))])
		], 1)], 1),
		t(n.Field, { attrs: { "data-invalid": n.errors.downtime ? !0 : void 0 } }, [
			t(n.FieldLabel, { attrs: { for: "vv-downtime" } }, [e._v("Простой")]),
			t(n.InputGroup, [t(n.InputGroupInput, {
				attrs: {
					id: "vv-downtime",
					"model-value": n.values.downtime,
					inputmode: "numeric",
					"aria-invalid": n.errors.downtime ? !0 : void 0,
					"aria-describedby": n.errors.downtime ? n.errorId("downtime") : void 0
				},
				on: {
					"update:model-value": function(e) {
						n.set("downtime", String(e));
					},
					blur: function(e) {
						return n.touch("downtime");
					}
				}
			}), t(n.InputGroupAddon, { attrs: { align: "inline-end" } }, [t(n.InputGroupText, [e._v("мин")])], 1)], 1),
			t(n.FieldError, { attrs: { id: n.errorId("downtime") } }, [e._v(e._s(n.errors.downtime))])
		], 1),
		t(n.Field, { attrs: { "data-invalid": n.errors.details ? !0 : void 0 } }, [
			t(n.FieldLabel, { attrs: { for: "vv-details" } }, [e._v("Описание неисправности")]),
			t(n.Textarea, {
				attrs: {
					id: "vv-details",
					"model-value": n.values.details,
					rows: 3,
					placeholder: "Необязательно. Если пишете — от 10 символов",
					"aria-invalid": n.errors.details ? !0 : void 0,
					"aria-describedby": n.errors.details ? n.errorId("details") : void 0
				},
				on: {
					"update:model-value": function(e) {
						n.set("details", String(e));
					},
					blur: function(e) {
						return n.touch("details");
					}
				}
			}),
			e._v(" "),
			t(n.FieldError, { attrs: { id: n.errorId("details") } }, [e._v(e._s(n.errors.details))])
		], 1),
		t(n.Field, { attrs: { orientation: "horizontal" } }, [t(n.Checkbox, {
			attrs: {
				id: "vv-stopped",
				"model-value": n.values.stopped
			},
			on: { "update:model-value": function(e) {
				return n.set("stopped", e === !0);
			} }
		}), t(n.FieldLabel, {
			staticClass: "mgc:font-normal",
			attrs: { for: "vv-stopped" }
		}, [e._v("Линия остановлена")])], 1),
		t("div", { staticClass: "mgc:flex mgc:justify-end mgc:gap-2" }, [t(n.Button, {
			attrs: {
				type: "button",
				variant: "outline"
			},
			on: { click: function(e) {
				return n.reset();
			} }
		}, [e._v("Сбросить")]), t(n.Button, { attrs: { type: "submit" } }, [e._v("Создать заявку")])], 1)
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { S as default };
