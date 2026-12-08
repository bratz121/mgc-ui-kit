import { H as e, P as t, Sr as n, Wo as r, en as i, gl as a, hr as o, q as s, qi as c, vl as l } from "./dist-BeDrfJxo.js";
import { t as u } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var d = (/* @__PURE__ */ u({
	__name: "quality",
	setup(u) {
		let d = {
			morning: {
				label: "Утренняя смена",
				samples: [
					42,
					43,
					43,
					45,
					46,
					47,
					45,
					44,
					46,
					48,
					43,
					52,
					44,
					45,
					47,
					44,
					46,
					45,
					48,
					56
				],
				causes: [
					2,
					9,
					4,
					1,
					5
				],
				changes: [
					18,
					-6,
					-3,
					12,
					-7
				]
			},
			evening: {
				label: "Вечерняя смена",
				samples: [
					41,
					39,
					42,
					40,
					44,
					43,
					42,
					39,
					42,
					40,
					47,
					44,
					43,
					41,
					39,
					42,
					43,
					44,
					43,
					31
				],
				causes: [
					7,
					3,
					11,
					6,
					3
				],
				changes: [
					12,
					-8,
					-9,
					8,
					-4
				]
			}
		}, f = [
			"Сырьё",
			"Оснастка",
			"Маркировка",
			"Упаковка",
			"Другое"
		], p = [
			"Доп. выпуск",
			"Наладка",
			"Брак",
			"Вторая партия",
			"Перенос"
		], m = Array.from({ length: 28 }, (e, t) => ({
			date: new Date(Date.UTC(2026, 10, t + 1)).toISOString().slice(0, 10),
			count: t * 13 % 17
		})).filter((e, t) => t % 8 != 6), h = l("morning"), g = l(6), _ = l(51), v = a(() => d[h.value]), y = a(() => v.value.samples.map((e, t) => ({
			id: String(t),
			label: "Замер " + (t + 1),
			value: e
		}))), b = a(() => f.map((e, t) => ({
			id: String(t),
			label: e,
			count: v.value.causes[t]
		}))), x = a(() => p.map((e, t) => ({
			id: String(t),
			label: e,
			delta: v.value.changes[t]
		}))), S = a(() => m.map((e) => ({
			...e,
			count: h.value === "morning" ? e.count : e.count * 3 % 11
		})));
		function C(e) {
			g.value = e.currentTarget.valueAsNumber;
		}
		return {
			__sfc: !0,
			shifts: d,
			causeNames: f,
			stepNames: p,
			calendar: m,
			shift: h,
			bins: g,
			upper: _,
			data: v,
			readings: y,
			categories: b,
			steps: x,
			days: S,
			setBins: C,
			BoxPlot: t,
			Button: e,
			CalendarHeatmap: s,
			ControlChart: i,
			HistogramChart: o,
			Input: n,
			ParetoChart: c,
			WaterfallChart: r
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, [t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-muted/30 mgc:p-4" }, [t("div", {
		staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-1.5",
		attrs: {
			role: "group",
			"aria-label": "Набор измерений"
		}
	}, e._l(n.shifts, function(r, i) {
		return t(n.Button, {
			key: i,
			attrs: {
				type: "button",
				size: "sm",
				variant: n.shift === i ? "secondary" : "outline",
				"aria-pressed": n.shift === i
			},
			on: { click: function(e) {
				n.shift = i;
			} }
		}, [e._v(e._s(r.label))]);
	}), 1), t("p", {
		staticClass: "mgc:text-sm mgc:text-muted-foreground",
		attrs: { role: "status" }
	}, [e._v(e._s(n.data.label) + " · " + e._s(n.data.samples.length) + " замеров")])]), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:items-start mgc:gap-4 mgc:xl:grid-cols-2" }, [
		t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [t(n.HistogramChart, { attrs: {
			label: "Распределение размеров, мм",
			samples: n.data.samples,
			bins: n.bins
		} }), t("label", { staticClass: "mgc:grid mgc:gap-1.5 mgc:text-sm" }, [e._v("Интервалы: " + e._s(n.bins)), t("input", {
			staticClass: "mgc:w-full mgc:accent-primary",
			attrs: {
				type: "range",
				min: "3",
				max: "12"
			},
			domProps: { value: n.bins },
			on: { input: n.setBins }
		})])], 1),
		t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [t(n.ControlChart, { attrs: {
			label: "Стабильность процесса, мм",
			samples: n.readings,
			lower: 37,
			upper: n.upper === "" ? NaN : Number(n.upper),
			target: 45
		} }), t("label", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:gap-2 mgc:text-sm" }, [e._v("Верхняя граница, мм"), t(n.Input, {
			staticClass: "mgc:w-24",
			attrs: {
				type: "number",
				min: "45",
				max: "65"
			},
			model: {
				value: n.upper,
				callback: function(e) {
					n.upper = e;
				},
				expression: "upper"
			}
		})], 1)], 1),
		t("div", { staticClass: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [t(n.ParetoChart, { attrs: {
			label: "Причины брака",
			categories: n.categories
		} })], 1),
		t("div", { staticClass: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [t(n.WaterfallChart, { attrs: {
			label: "Изменение выпуска, шт.",
			steps: n.steps,
			start: 100
		} })], 1),
		t("div", { staticClass: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [t(n.BoxPlot, { attrs: {
			label: "Разброс размеров, мм",
			samples: n.data.samples
		} })], 1),
		t("div", { staticClass: "mgc:min-w-0 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [t(n.CalendarHeatmap, { attrs: {
			label: "Замечания по дням",
			days: n.days,
			from: "2026-11-01",
			to: "2026-11-28"
		} })], 1)
	])]);
}, [], !1, null, null, null, null)).exports;
export { d as default };
