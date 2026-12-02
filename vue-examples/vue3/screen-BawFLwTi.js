import { $ as e, It as t, Q as n, Sn as r, St as i, V as a, X as o, bt as s, q as c, qt as l, tn as u, tt as d } from "./PopperRoot-C2lkHtXO.js";
import { $n as f, As as p, D as m, Er as h, Tr as g, ar as _, nr as v, nt as y, tr as b } from "./isolated-Bg_zYGkT.js";
var x = p({
	name: "bell",
	size: 24,
	node: [["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}], ["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}]]
}), S = p({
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
}), C = p({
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
}, E = { class: "mgc:flex mgc:flex-col mgc:gap-2 mgc:px-4" }, D = /* @__PURE__ */ d({
	__name: "screen",
	setup(d) {
		let p = l("requests"), D = l("all"), O = l(0), k = [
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
		return (l, d) => (s(), o("div", w, [
			e(u(g), {
				title: "Заявки",
				subtitle: O.value ? "Нажато «Назад»" : "Прессовый цех",
				"show-back": "",
				onBack: d[0] ||= (e) => O.value += 1
			}, null, 8, ["subtitle"]),
			c("div", T, [e(u(y), {
				modelValue: D.value,
				"onUpdate:modelValue": d[1] ||= (e) => D.value = e,
				options: A,
				"aria-label": "Фильтр заявок"
			}, null, 8, ["modelValue"]), e(u(h), { title: "Сегодня" }, {
				default: t(() => [c("div", E, [(s(), o(a, null, i(3, (i) => e(u(f), {
					key: i,
					variant: "outline"
				}, {
					default: t(() => [e(u(b), null, {
						default: t(() => [e(u(_), null, {
							default: t(() => [n("ЗН-2026-0048" + r(i), 1)]),
							_: 2
						}, 1024), e(u(v), null, {
							default: t(() => [...d[3] ||= [n("Течь масла, пресс П-400", -1)]]),
							_: 1
						})]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024)), 64))])]),
				_: 1
			})]),
			e(u(m), {
				modelValue: p.value,
				"onUpdate:modelValue": d[2] ||= (e) => p.value = e,
				items: k
			}, null, 8, ["modelValue"])
		]));
	}
});
export { D as default };
