import { d as e, i as t, o as n, s as r, u as i } from "./charts-BFm8wYdB.js";
import { Jo as a, Nr as o, dt as s, gl as c, lt as l } from "./dist-BeDrfJxo.js";
import { t as u } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var d = (/* @__PURE__ */ u({
	__name: "legend",
	setup(u) {
		let d = [
			"Пн",
			"Вт",
			"Ср",
			"Чт",
			"Пт"
		].map((e, t) => ({
			day: e,
			line1: 78 + t,
			line2: 84 - t * 2,
			line3: 70 + t * 5 % 9
		})), f = [
			{
				key: "line1",
				label: "Линия 1",
				color: "var(--chart-1)"
			},
			{
				key: "line2",
				label: "Линия 2",
				color: "var(--chart-2)"
			},
			{
				key: "line3",
				label: "Линия 3",
				color: "var(--chart-3)"
			}
		], p = {
			line1: { label: "Линия 1" },
			line2: { label: "Линия 2" },
			line3: { label: "Линия 3" }
		}, { hidden: m, toggle: h, only: g, reset: _, setHover: v, opacity: y } = a(f.map((e) => e.key));
		return {
			__sfc: !0,
			data: d,
			series: f,
			config: p,
			hidden: m,
			toggle: h,
			only: g,
			reset: _,
			setHover: v,
			opacity: y,
			shown: c(() => f.filter((e) => !m.value.has(e.key))),
			CartesianGrid: t,
			MgcLine: r,
			LineChart: n,
			XAxis: i,
			YAxis: e,
			ChartContainer: l,
			ChartTooltip: s,
			InteractiveLegend: o
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:flex-col mgc:gap-3" }, [t(n.InteractiveLegend, {
		attrs: {
			items: n.series,
			hidden: n.hidden,
			mark: "line"
		},
		on: {
			toggle: n.toggle,
			only: n.only,
			hover: n.setHover,
			reset: n.reset
		}
	}), t(n.ChartContainer, {
		staticClass: "mgc:aspect-auto mgc:h-64 mgc:w-full",
		attrs: { config: n.config }
	}, [t(n.LineChart, { attrs: {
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
			domain: [60, 90],
			ticks: [
				60,
				70,
				80,
				90
			]
		} }),
		t(n.ChartTooltip),
		e._l(n.shown, function(e) {
			return t(n.MgcLine, {
				key: e.key,
				attrs: {
					type: "linear",
					"data-key": e.key,
					stroke: e.color,
					"stroke-width": 2,
					"stroke-opacity": n.opacity(e.key),
					dot: !1
				}
			});
		})
	], 2)], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { d as default };
