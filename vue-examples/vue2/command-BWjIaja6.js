import { Ct as e, Fs as t, P as n, St as r, _t as i, bt as a, gt as o, vt as s, xt as c, yt as l } from "./dist-DUBfymC9.js";
import { t as u } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var d = (/* @__PURE__ */ u({
	__name: "command",
	setup(u) {
		let d = t(!1), f = t("—");
		function p(e) {
			f.value = e, d.value = !1;
		}
		return {
			__sfc: !0,
			open: d,
			last: f,
			run: p,
			Button: n,
			Command: o,
			CommandDialog: i,
			CommandEmpty: s,
			CommandGroup: l,
			CommandInput: a,
			CommandItem: c,
			CommandList: r,
			CommandSeparator: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-4" }, [
		t(n.Command, { staticClass: "mgc:max-w-sm mgc:rounded-lg mgc:border" }, [t(n.CommandInput, { attrs: { placeholder: "Раздел или действие" } }), t(n.CommandList, [
			t(n.CommandEmpty, [e._v("Ничего не найдено")]),
			t(n.CommandGroup, { attrs: { heading: "Разделы" } }, [t(n.CommandItem, {
				attrs: { value: "Заявки" },
				on: { select: function(e) {
					n.last = "Заявки";
				} }
			}, [e._v("Заявки")]), t(n.CommandItem, {
				attrs: { value: "Оборудование" },
				on: { select: function(e) {
					n.last = "Оборудование";
				} }
			}, [e._v("Оборудование")])], 1),
			t(n.CommandSeparator),
			t(n.CommandGroup, { attrs: { heading: "Действия" } }, [t(n.CommandItem, {
				attrs: { value: "Создать заявку" },
				on: { select: function(e) {
					n.last = "Создать заявку";
				} }
			}, [e._v("Создать заявку")])], 1)
		], 1)], 1),
		t("div", { staticClass: "mgc:flex mgc:items-center mgc:gap-4" }, [t(n.Button, {
			attrs: { variant: "outline" },
			on: { click: function(e) {
				n.open = !0;
			} }
		}, [e._v("Открыть в окне")]), t("span", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Выбрано: " + e._s(n.last))])], 1),
		t(n.CommandDialog, {
			attrs: {
				open: n.open,
				title: "Поиск",
				description: "Разделы и действия"
			},
			on: { "update:open": function(e) {
				n.open = e;
			} }
		}, [t(n.CommandInput, { attrs: { placeholder: "Что найти" } }), t(n.CommandList, [t(n.CommandEmpty, [e._v("Ничего не найдено")]), t(n.CommandGroup, { attrs: { heading: "Разделы" } }, [t(n.CommandItem, {
			attrs: { value: "Отчёты" },
			on: { select: function(e) {
				return n.run("Отчёты");
			} }
		}, [e._v("Отчёты")])], 1)], 1)], 1)
	], 1);
}, [], !1, null, null, null, null)).exports;
export { d as default };
