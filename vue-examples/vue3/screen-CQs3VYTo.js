import { $ as e, Cn as t, Ct as n, Jt as r, Lt as i, V as a, X as o, et as s, nn as c, nt as l, q as u, xt as d } from "./PopperRoot-B1MCp0uD.js";
import { Fr as f, Mr as p, N as m, Pr as h, Rr as g, hi as _, mi as v, mt as y, nl as b, rl as x } from "./isolated-_j-c-Yq-.js";
var S = x({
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
}), C = x({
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
}, E = { class: "mgc:flex mgc:flex-col mgc:gap-2 mgc:px-4" }, D = /* @__PURE__ */ l({
	__name: "screen",
	setup(l) {
		let x = r("requests"), D = r("all"), O = r(0), k = [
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
				icon: b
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
		return (r, l) => (d(), o("div", w, [
			s(c(v), {
				title: "Заявки",
				subtitle: O.value ? "Нажато «Назад»" : "Прессовый цех",
				"show-back": "",
				onBack: l[0] ||= (e) => O.value += 1
			}, null, 8, ["subtitle"]),
			u("div", T, [s(c(y), {
				modelValue: D.value,
				"onUpdate:modelValue": l[1] ||= (e) => D.value = e,
				options: A,
				"aria-label": "Фильтр заявок"
			}, null, 8, ["modelValue"]), s(c(_), { title: "Сегодня" }, {
				default: i(() => [u("div", E, [(d(), o(a, null, n(3, (n) => s(c(p), {
					key: n,
					variant: "outline"
				}, {
					default: i(() => [s(c(h), null, {
						default: i(() => [s(c(g), null, {
							default: i(() => [e("ЗН-2026-0048" + t(n), 1)]),
							_: 2
						}, 1024), s(c(f), null, {
							default: i(() => [...l[3] ||= [e("Течь масла, пресс П-400", -1)]]),
							_: 1
						})]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024)), 64))])]),
				_: 1
			})]),
			s(c(m), {
				modelValue: x.value,
				"onUpdate:modelValue": l[2] ||= (e) => x.value = e,
				items: k
			}, null, 8, ["modelValue"])
		]));
	}
});
export { D as default };
