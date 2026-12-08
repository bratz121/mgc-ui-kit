import { Gr as e, Kr as t, Vn as n, ei as r, fa as i, fr as a, gl as o, vl as s } from "./dist-BeDrfJxo.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "fields",
	setup(c) {
		let l = s(null), u = s({
			min: 20,
			max: 15
		}), d = o(() => u.value.min !== null && u.value.max !== null && u.value.min > u.value.max ? [{
			fieldId: "lab-limit",
			message: "Минимум больше максимума."
		}] : []), f = s([{
			id: "1",
			key: "Участок",
			value: "Цех № 1"
		}]), p = s([]), m = s(""), h = [{
			handle: "master",
			label: "Мастер смены"
		}, {
			handle: "quality",
			label: "Контроль качества"
		}], g = 2;
		function _() {
			f.value = [...f.value, {
				id: String(g++),
				key: "",
				value: ""
			}];
		}
		return {
			__sfc: !0,
			duration: l,
			range: u,
			issues: d,
			keys: f,
			shortcut: p,
			message: m,
			people: h,
			next: g,
			add: _,
			DurationInput: n,
			FormErrorSummary: a,
			KeyboardShortcutInput: t,
			KeyValueEditor: e,
			MentionInput: r,
			RangeFields: i
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [
		t(n.FormErrorSummary, { attrs: { issues: n.issues } }),
		t("div", { attrs: {
			id: "lab-limit",
			tabindex: "-1"
		} }, [t(n.RangeFields, {
			attrs: {
				label: "Допустимый диапазон",
				unit: "мс"
			},
			model: {
				value: n.range,
				callback: function(e) {
					n.range = e;
				},
				expression: "range"
			}
		})], 1),
		t(n.DurationInput, {
			attrs: { label: "Длительность осмотра" },
			model: {
				value: n.duration,
				callback: function(e) {
					n.duration = e;
				},
				expression: "duration"
			}
		}),
		t(n.KeyboardShortcutInput, { model: {
			value: n.shortcut,
			callback: function(e) {
				n.shortcut = e;
			},
			expression: "shortcut"
		} })
	], 1), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [t(n.MentionInput, {
		attrs: {
			items: n.people,
			label: "Комментарий смене",
			placeholder: "Введите @ для упоминания"
		},
		model: {
			value: n.message,
			callback: function(e) {
				n.message = e;
			},
			expression: "message"
		}
	}), t(n.KeyValueEditor, {
		on: { add: n.add },
		model: {
			value: n.keys,
			callback: function(e) {
				n.keys = e;
			},
			expression: "keys"
		}
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { l as default };
