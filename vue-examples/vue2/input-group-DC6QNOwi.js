import { C as e, l as t, t as n } from "./icons-Cfhz7ZZY.js";
import { An as r, Fs as i, Gn as a, Hn as o, Kn as s, Ms as c, Tn as l, Un as u, Wn as d, kn as f, qn as p } from "./dist-DUBfymC9.js";
import { t as m } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var h = (/* @__PURE__ */ m({
	__name: "input-group",
	setup(m) {
		return {
			__sfc: !0,
			search: i(""),
			mail: i("ivanov"),
			reply: i(""),
			copy: () => c.success("Адрес скопирован"),
			AtSignIcon: n,
			CopyIcon: t,
			SearchIcon: e,
			Field: l,
			FieldGroup: f,
			FieldLabel: r,
			InputGroup: o,
			InputGroupAddon: u,
			InputGroupButton: d,
			InputGroupInput: a,
			InputGroupText: s,
			InputGroupTextarea: p
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.FieldGroup, { staticClass: "mgc:w-full mgc:max-w-xl" }, [
		t(n.Field, [t(n.FieldLabel, { attrs: { for: "ig-search" } }, [e._v("Поиск")]), t(n.InputGroup, [t(n.InputGroupAddon, [t(n.SearchIcon)], 1), t(n.InputGroupInput, {
			attrs: {
				id: "ig-search",
				placeholder: "Номер заявки"
			},
			model: {
				value: n.search,
				callback: function(e) {
					n.search = e;
				},
				expression: "search"
			}
		})], 1)], 1),
		t(n.Field, [t(n.FieldLabel, { attrs: { for: "ig-mail" } }, [e._v("Почта")]), t(n.InputGroup, [
			t(n.InputGroupAddon, [t(n.AtSignIcon)], 1),
			t(n.InputGroupInput, {
				attrs: { id: "ig-mail" },
				model: {
					value: n.mail,
					callback: function(e) {
						n.mail = e;
					},
					expression: "mail"
				}
			}),
			t(n.InputGroupAddon, { attrs: { align: "inline-end" } }, [t(n.InputGroupText, [e._v("@mgc-group.ru")]), t(n.InputGroupButton, {
				attrs: { size: "icon-xs" },
				on: { click: n.copy }
			}, [t(n.CopyIcon), t("span", { staticClass: "mgc:sr-only" }, [e._v("Скопировать")])], 1)], 1)
		], 1)], 1),
		t(n.Field, [t(n.FieldLabel, { attrs: { for: "ig-reply" } }, [e._v("Ответ мастеру")]), t(n.InputGroup, [t(n.InputGroupTextarea, {
			attrs: {
				id: "ig-reply",
				placeholder: "Что сделано"
			},
			model: {
				value: n.reply,
				callback: function(e) {
					n.reply = e;
				},
				expression: "reply"
			}
		}), t(n.InputGroupAddon, { attrs: { align: "block-end" } }, [t(n.InputGroupText, [e._v(e._s(n.reply.length) + " из 500")])], 1)], 1)], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { h as default };
