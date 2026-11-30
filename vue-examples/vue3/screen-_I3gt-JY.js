import { $ as e, Ft as t, Kt as n, Q as r, St as i, V as a, X as o, bt as s, en as c, q as l, tt as u, xn as d } from "./PopperRoot-DIwaw-Cj.js";
import { D as f, Jn as p, Kn as m, Qn as h, Yn as g, _r as _, cs as v, nt as y, vr as b } from "./isolated-CWv4uJsU.js";
var x = v({
	name: "bell",
	size: 24,
	node: [["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}], ["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}]]
}), S = v({
	name: "clipboard-list",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1",
			key: "tgr4d6"
		}],
		["path", {
			d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
			key: "116196"
		}],
		["path", {
			d: "M12 11h4",
			key: "1jrz19"
		}],
		["path", {
			d: "M12 16h4",
			key: "n85exb"
		}],
		["path", {
			d: "M8 11h.01",
			key: "1dfujw"
		}],
		["path", {
			d: "M8 16h.01",
			key: "18s6g9"
		}]
	]
}), C = v({
	name: "house",
	size: 24,
	node: [["path", {
		d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
		key: "5wwlr5"
	}], ["path", {
		d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
		key: "r6nss1"
	}]],
	aliases: ["home"]
}), w = { class: "mgc:mx-auto mgc:flex mgc:h-[30rem] mgc:w-full mgc:max-w-sm mgc:flex-col mgc:overflow-hidden mgc:rounded-2xl mgc:border mgc:bg-background" }, T = {
	class: "mgc:flex-1 mgc:overflow-y-auto",
	tabindex: "0",
	role: "region",
	"aria-label": "Список заявок"
}, E = { class: "mgc:flex mgc:flex-col mgc:gap-2 mgc:px-4" }, D = /* @__PURE__ */ u({
	__name: "screen",
	setup(u) {
		let v = n("requests"), D = n("all"), O = n(0), k = [
			{
				id: "home",
				label: "Главная",
				icon: C
			},
			{
				id: "requests",
				label: "Заявки",
				icon: S,
				badge: 3
			},
			{
				id: "alerts",
				label: "События",
				icon: x
			}
		], A = [
			{
				value: "all",
				label: "Все",
				count: 12
			},
			{
				value: "mine",
				label: "Мои",
				count: 3
			},
			{
				value: "late",
				label: "Просрочены",
				count: 1
			}
		];
		return (n, u) => (s(), o("div", w, [
			e(c(_), {
				title: "Заявки",
				subtitle: O.value ? "Нажато «Назад»" : "Прессовый цех",
				"show-back": "",
				onBack: u[0] ||= (e) => O.value += 1
			}, null, 8, ["subtitle"]),
			l("div", T, [e(c(y), {
				modelValue: D.value,
				"onUpdate:modelValue": u[1] ||= (e) => D.value = e,
				options: A,
				"aria-label": "Фильтр заявок"
			}, null, 8, ["modelValue"]), e(c(b), { title: "Сегодня" }, {
				default: t(() => [l("div", E, [(s(), o(a, null, i(3, (n) => e(c(m), {
					key: n,
					variant: "outline"
				}, {
					default: t(() => [e(c(p), null, {
						default: t(() => [e(c(h), null, {
							default: t(() => [r("ЗН-2026-0048" + d(n), 1)]),
							_: 2
						}, 1024), e(c(g), null, {
							default: t(() => [...u[3] ||= [r("Течь масла, пресс П-400", -1)]]),
							_: 1
						})]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024)), 64))])]),
				_: 1
			})]),
			e(c(f), {
				modelValue: v.value,
				"onUpdate:modelValue": u[2] ||= (e) => v.value = e,
				items: k
			}, null, 8, ["modelValue"])
		]));
	}
});
export { D as default };
