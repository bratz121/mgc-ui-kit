import { $ as e, Jt as t, Lt as n, X as r, et as i, nn as a, nt as o, xt as s } from "./PopperRoot-B1MCp0uD.js";
import { G as c, Wn as l, fl as u, gt as d, il as f, sa as p } from "./isolated-CwRmNRyr.js";
import { t as m } from "./wrench-SZvsdWbo.js";
var h = u({
	name: "box",
	size: 24,
	node: [
		["path", {
			d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
			key: "hh9hay"
		}],
		["path", {
			d: "m3.3 7 8.7 5 8.7-5",
			key: "g66t2b"
		}],
		["path", {
			d: "M12 22V12",
			key: "d0xqtd"
		}]
	]
}), g = u({
	name: "droplet",
	size: 24,
	node: [["path", {
		d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
		key: "c7niix"
	}]]
}), _ = u({
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
}), v = u({
	name: "zap",
	size: 24,
	node: [["path", {
		d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
		key: "1v7up4"
	}]]
}), y = { class: "mgc:mx-auto mgc:flex mgc:w-full mgc:max-w-sm mgc:flex-col mgc:gap-4" }, b = /* @__PURE__ */ o({
	__name: "report",
	setup(o) {
		let u = Date.now() - 145e4, b = t("hydraulics"), x = t(312), S = [
			{
				value: "hydraulics",
				label: "Гидравлика",
				icon: g
			},
			{
				value: "electrics",
				label: "Электрика",
				icon: v
			},
			{
				value: "material",
				label: "Материал",
				icon: h
			},
			{
				value: "tooling",
				label: "Оснастка",
				icon: m
			},
			{
				value: "quality",
				label: "Качество",
				icon: _
			},
			{
				value: "other",
				label: "Другое",
				icon: f
			}
		];
		return (t, o) => (s(), r("div", y, [
			i(a(l), { since: u }),
			i(a(d), {
				modelValue: b.value,
				"onUpdate:modelValue": o[0] ||= (e) => b.value = e,
				options: S,
				"aria-label": "Причина простоя"
			}, null, 8, ["modelValue"]),
			i(a(p), {
				modelValue: x.value,
				"onUpdate:modelValue": o[1] ||= (e) => x.value = e,
				label: "Выпуск за смену, шт",
				plan: 400
			}, null, 8, ["modelValue"]),
			i(a(c), { size: "lg" }, {
				default: n(() => [...o[2] ||= [e("Закрыть простой", -1)]]),
				_: 1
			})
		]));
	}
});
export { b as default };
