import { a as e, d as t, i as n, l as r, r as i, u as a } from "./charts-DO-dQO3b.js";
import { Gi as o, Ko as s, ct as c, dt as l, lt as u, ut as d } from "./dist-BQobIqa8.js";
import { t as f } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var p = (/* @__PURE__ */ f({
	__name: "output",
	setup(f) {
		return {
			__sfc: !0,
			data: [
				{
					day: "Пн",
					fact: 420,
					plan: 400
				},
				{
					day: "Вт",
					fact: 380,
					plan: 400
				},
				{
					day: "Ср",
					fact: 455,
					plan: 430
				},
				{
					day: "Чт",
					fact: 410,
					plan: 430
				},
				{
					day: "Пт",
					fact: 470,
					plan: 450
				}
			],
			config: {
				fact: {
					label: "Факт",
					color: "var(--chart-1)"
				},
				plan: {
					label: "План",
					color: "var(--foreground)"
				}
			},
			columns: [
				{
					key: "day",
					label: "День"
				},
				{
					key: "fact",
					label: "Факт, шт",
					align: "right"
				},
				{
					key: "plan",
					label: "План, шт",
					align: "right"
				}
			],
			ticks: s(500),
			pieces: (e) => `${e} шт`,
			Bar: i,
			CartesianGrid: n,
			ComposedChart: e,
			Scatter: r,
			XAxis: a,
			YAxis: t,
			ChartCard: c,
			ChartContainer: u,
			ChartLegend: d,
			ChartTooltip: l,
			PlanTick: o
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.ChartCard, {
		staticClass: "mgc:w-full",
		attrs: {
			title: "Выпуск по дням",
			description: "Текущая неделя, шт",
			data: n.data,
			columns: n.columns
		}
	}, [t(n.ChartContainer, {
		staticClass: "mgc:aspect-auto mgc:h-64 mgc:w-full",
		attrs: { config: n.config }
	}, [t(n.ComposedChart, { attrs: {
		data: n.data,
		margin: {
			top: 8,
			right: 8,
			bottom: 0,
			left: 0
		}
	} }, [
		t(n.CartesianGrid, { attrs: { vertical: !1 } }),
		t(n.XAxis, { attrs: {
			"data-key": "day",
			"tick-line": !1,
			"axis-line": !1
		} }),
		t(n.YAxis, { attrs: {
			"tick-line": !1,
			"axis-line": !1,
			width: 40,
			ticks: n.ticks,
			domain: [0, n.ticks[n.ticks.length - 1]]
		} }),
		t(n.ChartTooltip, { attrs: { "value-formatter": n.pieces } }),
		t(n.ChartLegend),
		t(n.Bar, { attrs: {
			"data-key": "fact",
			fill: "var(--color-fact)",
			radius: [
				4,
				4,
				0,
				0
			],
			"bar-size": 28
		} }),
		t(n.Scatter, {
			attrs: {
				"data-key": "plan",
				fill: "var(--color-plan)"
			},
			scopedSlots: e._u([{
				key: "shape",
				fn: function({ cx: e, cy: r }) {
					return [t(n.PlanTick, { attrs: {
						cx: e,
						cy: r,
						size: 36
					} })];
				}
			}])
		})
	], 1)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { p as default };
