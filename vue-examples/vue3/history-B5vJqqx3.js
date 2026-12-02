import { $ as e, It as t, J as n, Q as r, bt as i, tn as a, tt as o } from "./PopperRoot-C2lkHtXO.js";
import { As as s, Hi as c, ca as l, ks as u, la as d, sa as f, xs as p } from "./isolated-Bg_zYGkT.js";
import { t as m } from "./wrench-DU1mi1IL.js";
var h = s({
	name: "message-square",
	size: 24,
	node: [["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}]]
}), g = /* @__PURE__ */ o({
	__name: "history",
	setup(o) {
		return (o, s) => (i(), n(a(d), { class: "mgc:max-w-xl" }, {
			default: t(() => [e(a(f), { title: "Сегодня" }, {
				default: t(() => [
					e(a(l), {
						title: "Ремонт начат",
						time: "14:32",
						author: "Иванов И. И., слесарь",
						current: ""
					}, {
						icon: t(() => [e(a(m))]),
						status: t(() => [e(a(c), { status: "in_progress" })]),
						default: t(() => [s[0] ||= r(" Меняем уплотнение гидроцилиндра, запчасть на месте. ", -1)]),
						_: 1
					}),
					e(a(l), {
						title: "Добавлен комментарий",
						time: "14:24",
						author: "Петрова А. С., мастер"
					}, {
						icon: t(() => [e(a(h))]),
						default: t(() => [s[1] ||= r(" Течь усиливается под нагрузкой. ", -1)]),
						_: 1
					}),
					e(a(l), {
						title: "Линия остановлена",
						time: "14:18",
						author: "Автоматически, датчик давления",
						tone: "critical"
					}, {
						icon: t(() => [e(a(p))]),
						_: 1
					})
				]),
				_: 1
			}), e(a(f), { title: "29.11.2026" }, {
				default: t(() => [e(a(l), {
					title: "Плановое ТО выполнено",
					time: "09:40",
					author: "Сидоров П. К., наладчик",
					tone: "success"
				}, {
					icon: t(() => [e(a(u))]),
					_: 1
				}), e(a(l), {
					title: "Заявка создана",
					time: "08:05",
					author: "Петрова А. С., мастер"
				})]),
				_: 1
			})]),
			_: 1
		}));
	}
});
export { g as default };
