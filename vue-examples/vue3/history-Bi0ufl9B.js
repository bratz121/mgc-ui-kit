import { $ as e, J as t, Lt as n, et as r, nn as i, nt as a, xt as o } from "./PopperRoot-B1MCp0uD.js";
import { $a as s, Gc as c, So as l, bo as u, rl as d, tl as f, xo as p } from "./isolated-CyEpcHjm.js";
import { t as m } from "./wrench-2EMoN7JG.js";
var h = d({
	name: "message-square",
	size: 24,
	node: [["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}]]
}), g = /* @__PURE__ */ a({
	__name: "history",
	setup(a) {
		return (a, d) => (o(), t(i(l), { class: "mgc:max-w-xl" }, {
			default: n(() => [r(i(u), { title: "Сегодня" }, {
				default: n(() => [
					r(i(p), {
						title: "Ремонт начат",
						time: "14:32",
						author: "Иванов И. И., слесарь",
						current: ""
					}, {
						icon: n(() => [r(i(m))]),
						status: n(() => [r(i(s), { status: "in_progress" })]),
						default: n(() => [d[0] ||= e(" Меняем уплотнение гидроцилиндра, запчасть на месте. ", -1)]),
						_: 1
					}),
					r(i(p), {
						title: "Добавлен комментарий",
						time: "14:24",
						author: "Петрова А. С., мастер"
					}, {
						icon: n(() => [r(i(h))]),
						default: n(() => [d[1] ||= e(" Течь усиливается под нагрузкой. ", -1)]),
						_: 1
					}),
					r(i(p), {
						title: "Линия остановлена",
						time: "14:18",
						author: "Автоматически, датчик давления",
						tone: "critical"
					}, {
						icon: n(() => [r(i(c))]),
						_: 1
					})
				]),
				_: 1
			}), r(i(u), { title: "29.11.2026" }, {
				default: n(() => [r(i(p), {
					title: "Плановое ТО выполнено",
					time: "09:40",
					author: "Сидоров П. К., наладчик",
					tone: "success"
				}, {
					icon: n(() => [r(i(f))]),
					_: 1
				}), r(i(p), {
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
