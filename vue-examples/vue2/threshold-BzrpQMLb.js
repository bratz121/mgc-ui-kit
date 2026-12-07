import { c as e, d as t, i as n, n as r, t as i, u as a } from "./charts-DSh4R1-x.js";
import { So as o, dt as s, lt as c } from "./dist-DqEHP8pP.js";
import { t as l } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var u = (/* @__PURE__ */ l({
	__name: "threshold",
	setup(l) {
		let u = [
			182,
			176,
			168,
			141,
			128,
			149,
			171,
			188
		].map((e, t) => ({
			hour: `${8 + t}:00`,
			out: e
		}));
		return {
			__sfc: !0,
			data: u,
			values: u.map((e) => e.out),
			config: { out: {
				label: "Выпуск в час",
				color: "var(--chart-1)"
			} },
			Area: i,
			AreaChart: r,
			CartesianGrid: n,
			ReferenceLine: e,
			XAxis: a,
			YAxis: t,
			ChartContainer: c,
			ChartTooltip: s,
			ThresholdSplit: o
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.ChartContainer, {
		staticClass: "mgc:aspect-auto mgc:h-64 mgc:w-full",
		attrs: { config: n.config }
	}, [t(n.AreaChart, { attrs: {
		data: n.data,
		margin: {
			top: 8,
			right: 8,
			bottom: 0,
			left: 0
		}
	} }, [
		t(n.ThresholdSplit, { attrs: {
			id: "hourly",
			values: n.values,
			threshold: 150
		} }),
		t(n.CartesianGrid, { attrs: { vertical: !1 } }),
		t(n.XAxis, { attrs: {
			"data-key": "hour",
			"tick-line": !1,
			"axis-line": !1
		} }),
		t(n.YAxis, { attrs: {
			"tick-line": !1,
			"axis-line": !1,
			width: 40,
			domain: [0, 200],
			ticks: [
				0,
				50,
				100,
				150,
				200
			]
		} }),
		t(n.ReferenceLine, { attrs: {
			y: 150,
			stroke: "var(--muted-foreground)",
			"stroke-dasharray": "4 4"
		} }),
		t(n.ChartTooltip, { attrs: { indicator: "line" } }),
		t(n.Area, { attrs: {
			type: "linear",
			"data-key": "out",
			stroke: "url(#hourly-line)",
			fill: "url(#hourly-fill)",
			"fill-opacity": 1,
			"stroke-width": 2,
			dot: !1
		} })
	], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { u as default };
