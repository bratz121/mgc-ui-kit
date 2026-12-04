import { Bo as e, H as t, M as n, Wa as r, Yr as i, ll as a } from "./dist-CfeU8Hgd.js";
import { t as o } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var s = (/* @__PURE__ */ o({
	__name: "acceptance",
	setup(o) {
		let s = [
			{
				id: "identify",
				label: "Идентификация"
			},
			{
				id: "sign",
				label: "Подпись сотрудника"
			},
			{
				id: "review",
				label: "Проверка данных"
			}
		], c = a("identify"), l = a(""), u = a(""), d = a({
			strokes: [],
			typed: ""
		}), f = a(!1);
		function p(e) {
			u.value = e;
		}
		function m(e) {
			return e === "identify" && l.value.length !== 6 ? "Заполните все шесть цифр номера заявки." : e === "identify" && !u.value ? "Примите код оборудования." : e === "sign" && !(d.value.strokes.length || d.value.typed.trim()) ? "Поставьте подпись или введите имя." : null;
		}
		function h() {
			c.value = "identify", l.value = "", u.value = "", d.value = {
				strokes: [],
				typed: ""
			}, f.value = !1;
		}
		return {
			__sfc: !0,
			steps: s,
			step: c,
			number: l,
			code: u,
			signature: d,
			saved: f,
			acceptCode: p,
			validate: m,
			restart: h,
			BarcodeInput: n,
			Button: t,
			MaskedInput: i,
			SignaturePad: r,
			WizardShell: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-3" }, [n.saved ? t("div", { staticClass: "mgc:grid mgc:gap-2 mgc:rounded-xl mgc:border mgc:bg-success-soft mgc:p-3" }, [t("p", {
		staticClass: "mgc:text-sm mgc:font-medium mgc:text-success",
		attrs: { role: "status" }
	}, [e._v("Приёмка сохранена в демо.")]), t(n.Button, {
		staticClass: "mgc:justify-self-start",
		attrs: {
			type: "button",
			variant: "outline",
			size: "sm"
		},
		on: { click: n.restart }
	}, [e._v("Начать заново")])], 1) : t(n.WizardShell, {
		attrs: {
			steps: n.steps,
			validate: n.validate,
			label: "Приёмка оборудования"
		},
		on: { finish: function(e) {
			n.saved = !0;
		} },
		scopedSlots: e._u([{
			key: "default",
			fn: function({ step: r }) {
				return [r.id === "identify" ? t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3 mgc:xl:grid-cols-2" }, [t(n.MaskedInput, {
					attrs: {
						label: "Номер заявки",
						mask: "##-####"
					},
					model: {
						value: n.number,
						callback: function(e) {
							n.number = e;
						},
						expression: "number"
					}
				}), t("div", { staticClass: "mgc:grid mgc:gap-2" }, [t(n.BarcodeInput, {
					attrs: { label: "Код оборудования" },
					on: { scan: n.acceptCode }
				}), t("p", {
					staticClass: "mgc:text-sm mgc:text-muted-foreground",
					attrs: { role: "status" }
				}, [e._v(e._s(n.code ? "Принят: " + n.code : "Для примера используйте ПР-114."))])], 1)], 1) : r.id === "sign" ? t(n.SignaturePad, { model: {
					value: n.signature,
					callback: function(e) {
						n.signature = e;
					},
					expression: "signature"
				} }) : t("dl", { staticClass: "mgc:grid mgc:gap-2 mgc:text-sm mgc:sm:grid-cols-3" }, [
					t("div", [t("dt", { staticClass: "mgc:text-muted-foreground" }, [e._v("Заявка")]), t("dd", [e._v(e._s(n.number.slice(0, 2)) + "-" + e._s(n.number.slice(2)))])]),
					t("div", [t("dt", { staticClass: "mgc:text-muted-foreground" }, [e._v("Оборудование")]), t("dd", [e._v(e._s(n.code))])]),
					t("div", [t("dt", { staticClass: "mgc:text-muted-foreground" }, [e._v("Подпись")]), t("dd", [e._v(e._s(n.signature.typed.trim() || "Рукописная"))])])
				])];
			}
		}]),
		model: {
			value: n.step,
			callback: function(e) {
				n.step = e;
			},
			expression: "step"
		}
	})], 1);
}, [], !1, null, null, null, null)).exports;
export { s as default };
