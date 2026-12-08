import { gl as e, nn as t, or as n, rn as r, vl as i } from "./dist-BeDrfJxo.js";
import { t as a } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var o = (/* @__PURE__ */ a({
	__name: "exchange",
	setup(a) {
		let o = i("Оборудование;Замер;Смена\nПривод;184;Утро\nДатчик;31;Вечер"), s = i(";"), c = i(null), l = i({}), u = [
			{
				id: "asset",
				label: "Актив",
				required: !0
			},
			{
				id: "reading",
				label: "Показание",
				required: !0
			},
			{
				id: "shift",
				label: "Смена"
			}
		];
		function d(e) {
			c.value = e, l.value = {};
		}
		let f = e(() => u.filter((e) => l.value[e.id]));
		return {
			__sfc: !0,
			text: o,
			separator: s,
			imported: c,
			mapping: l,
			targets: u,
			receive: d,
			keys: f,
			ready: e(() => u.filter((e) => e.required).every((e) => l.value[e.id])),
			rows: e(() => c.value?.rows.map((e) => f.value.map((t) => e[c.value?.headers.indexOf(l.value[t.id] ?? "") ?? -1] ?? "")) ?? []),
			CsvExportPanel: t,
			CsvImportPreview: r,
			FieldMapping: n
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, [t(n.CsvImportPreview, {
		attrs: {
			separator: n.separator,
			"on-import": n.receive
		},
		on: { "update:separator": function(e) {
			n.separator = e;
		} },
		model: {
			value: n.text,
			callback: function(e) {
				n.text = e;
			},
			expression: "text"
		}
	}), n.imported ? [
		t("p", {
			staticClass: "mgc:text-sm mgc:text-muted-foreground",
			attrs: { role: "status" }
		}, [e._v("Принято строк: " + e._s(n.imported.rows.length))]),
		t(n.FieldMapping, {
			attrs: {
				targets: n.targets,
				columns: n.imported.headers
			},
			model: {
				value: n.mapping,
				callback: function(e) {
					n.mapping = e;
				},
				expression: "mapping"
			}
		}),
		n.ready ? t(n.CsvExportPanel, { attrs: {
			headers: n.keys.map((e) => e.label),
			rows: n.rows,
			"file-name": "замеры.csv"
		} }) : t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Сопоставьте обязательные поля перед выгрузкой.")])
	] : e._e()], 2);
}, [], !1, null, null, null, null)).exports;
export { o as default };
