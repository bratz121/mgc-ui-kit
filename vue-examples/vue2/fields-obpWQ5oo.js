import { Wi as e, ca as t, fl as n, ht as r, st as i } from "./dist-DbHcI_0r.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "fields",
	setup(a) {
		return {
			__sfc: !0,
			password: n(""),
			note: n(""),
			priority: n("normal"),
			rating: n(0),
			options: [{
				id: "normal",
				label: "Плановый",
				description: "Внести в план смены"
			}, {
				id: "urgent",
				label: "Срочный",
				description: "Нужна быстрая проверка"
			}],
			CharacterCountField: i,
			ChoiceCardGroup: r,
			PasswordInput: e,
			Rating: t
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:lg:grid-cols-2" }, [t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [t(n.PasswordInput, {
		attrs: {
			label: "Пароль для демо",
			autocomplete: "new-password"
		},
		model: {
			value: n.password,
			callback: function(e) {
				n.password = e;
			},
			expression: "password"
		}
	}), t(n.CharacterCountField, {
		attrs: {
			label: "Комментарий",
			"max-length": 70
		},
		model: {
			value: n.note,
			callback: function(e) {
				n.note = e;
			},
			expression: "note"
		}
	})], 1), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3" }, [t(n.ChoiceCardGroup, {
		attrs: {
			options: n.options,
			label: "Приоритет заявки"
		},
		model: {
			value: n.priority,
			callback: function(e) {
				n.priority = e;
			},
			expression: "priority"
		}
	}), t(n.Rating, {
		attrs: { label: "Оценка осмотра" },
		model: {
			value: n.rating,
			callback: function(e) {
				n.rating = e;
			},
			expression: "rating"
		}
	})], 1)]);
}, [], !1, null, null, null, null)).exports;
export { o as default };
