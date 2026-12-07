import { Bo as e, H as t, Jr as n, Ti as r, Zr as i, b as a, ba as o, gl as s, mr as c, s as l, vl as u } from "./dist-DqEHP8pP.js";
import { t as d } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var f = (/* @__PURE__ */ d({
	__name: "monitor",
	setup(d) {
		let f = 6e4, p = Date.UTC(2026, 10, 30, 10), m = u(p), h = u({
			minutes: 60,
			frozenAt: null
		}), g = u("line"), _ = u({
			operator: "gt",
			threshold: 150
		}), v = u(184), y = u([
			{
				id: "south",
				at: p - 3 * f,
				source: "Шлюз Юг",
				priority: "critical",
				state: "new",
				title: "Шлюз не отвечает"
			},
			{
				id: "lag",
				at: p - 7 * f,
				source: "Линия А",
				priority: "warning",
				state: "new",
				title: "Рост задержки на линии"
			},
			{
				id: "arch",
				at: p - 38 * f,
				source: "Архив телеметрии",
				priority: "info",
				state: "resolved",
				title: "Архив восстановлен"
			}
		]), b = u([
			{
				id: "e2",
				at: p - 3 * f,
				source: "Шлюз Юг",
				priority: "critical",
				message: "Нет ответа за 3 попытки",
				detail: "GW_TIMEOUT · attempts=3"
			},
			{
				id: "e1",
				at: p - 7 * f,
				source: "Линия А",
				priority: "warning",
				message: "Задержка превысила 150 мс",
				detail: "LATENCY_HIGH · observed=184ms"
			},
			{
				id: "e0",
				at: p - 38 * f,
				source: "Архив телеметрии",
				priority: "info",
				message: "Восстановлено чтение архива",
				detail: "STORE_READY · queue_depth=0"
			}
		]), x = [
			{
				from: "line",
				to: "north"
			},
			{
				from: "line",
				to: "south"
			},
			{
				from: "north",
				to: "archive"
			},
			{
				from: "south",
				to: "archive"
			}
		], S = s(() => [
			{
				id: "line",
				name: "Линия А",
				health: v.value > 150 ? "degraded" : "healthy",
				latencyMs: v.value
			},
			{
				id: "north",
				name: "Шлюз Север",
				health: "healthy",
				latencyMs: 31
			},
			{
				id: "south",
				name: "Шлюз Юг",
				health: "down"
			},
			{
				id: "archive",
				name: "Архив телеметрии",
				health: "healthy",
				latencyMs: 23
			}
		]), C = s(() => S.value.find((e) => e.id === g.value)), w = s(() => h.value.frozenAt ?? m.value);
		function T(e) {
			return e <= w.value && e >= w.value - h.value.minutes * f;
		}
		let E = s(() => b.value.filter((e) => T(e.at))), D = {
			line: [
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				19,
				18,
				19,
				20,
				18
			],
			north: [
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				19,
				20,
				20,
				20
			],
			south: [
				20,
				20,
				20,
				18,
				20,
				19,
				16,
				8,
				0,
				0,
				0,
				-1
			],
			archive: [
				19,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20,
				20
			]
		}, O = s(() => (D[g.value] ?? []).map((e, t, n) => {
			let r = p - (n.length - t) * 5 * f;
			return {
				id: String(r),
				label: new Date(r).toISOString().slice(11, 16) + " UTC",
				total: e < 0 ? 0 : 20,
				ok: e,
				at: r
			};
		}).filter((e) => T(e.at))), k = s(() => y.value.filter((e) => e.state !== "resolved").length);
		function A(e) {
			m.value += f, b.value = [{
				...e,
				id: String(m.value),
				at: m.value
			}, ...b.value];
		}
		function j(e, t) {
			let n = y.value.find((t) => t.id === e);
			n && n.state === (t === "resolved" ? "acknowledged" : "new") && (y.value = y.value.map((n) => n.id === e ? {
				...n,
				state: t
			} : n), A({
				source: n.source,
				priority: "info",
				message: (t === "resolved" ? "Закрыта тревога: " : "Принята тревога: ") + n.title,
				detail: "OPERATOR_ACTION · alarm=" + e + " · state=" + t
			}));
		}
		function M() {
			v.value = v.value === 208 ? 114 : 208, A({
				source: "Линия А",
				priority: v.value > 150 ? "warning" : "info",
				message: "Новый замер: " + v.value + " мс",
				detail: "PROBE_SAMPLE · latency_ms=" + v.value
			});
		}
		return {
			__sfc: !0,
			minute: f,
			start: p,
			now: m,
			range: h,
			selected: g,
			rule: _,
			reading: v,
			alarms: y,
			events: b,
			links: x,
			resources: S,
			node: C,
			end: w,
			inRange: T,
			filtered: E,
			windows: D,
			buckets: O,
			active: k,
			add: A,
			update: j,
			simulate: M,
			AlarmQueue: l,
			AlertRuleEditor: a,
			Button: t,
			HealthOverview: c,
			LiveEventFeed: n,
			LogViewer: i,
			MonitorTimeRange: r,
			ResourceTopology: o,
			UptimeHistory: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:grid mgc:w-full mgc:min-w-0 mgc:gap-4" }, [t("div", { staticClass: "mgc:grid mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4" }, [
		t("div", { staticClass: "mgc:flex mgc:flex-wrap mgc:items-center mgc:justify-between mgc:gap-2" }, [t("p", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Производственный контур")]), t(n.Button, {
			attrs: {
				type: "button",
				variant: "outline",
				size: "sm"
			},
			on: { click: n.simulate }
		}, [e._v("Симулировать замер")])], 1),
		t("dl", { staticClass: "mgc:grid mgc:grid-cols-2 mgc:gap-2 mgc:border-y mgc:py-3 mgc:sm:grid-cols-3" }, [
			t("div", [t("dt", { staticClass: "mgc:text-xs mgc:text-muted-foreground" }, [e._v("Открытые тревоги")]), t("dd", { staticClass: "mgc:text-xl mgc:font-semibold mgc:tabular-nums" }, [e._v(e._s(n.active))])]),
			t("div", [t("dt", { staticClass: "mgc:text-xs mgc:text-muted-foreground" }, [e._v("Ресурсы")]), t("dd", { staticClass: "mgc:text-xl mgc:font-semibold mgc:tabular-nums" }, [e._v(e._s(n.resources.length))])]),
			t("div", [t("dt", { staticClass: "mgc:text-xs mgc:text-muted-foreground" }, [e._v("События за период")]), t("dd", { staticClass: "mgc:text-xl mgc:font-semibold mgc:tabular-nums" }, [e._v(e._s(n.filtered.length))])])
		]),
		t(n.MonitorTimeRange, {
			attrs: { now: n.now },
			model: {
				value: n.range,
				callback: function(e) {
					n.range = e;
				},
				expression: "range"
			}
		})
	], 1), t("div", { staticClass: "mgc:grid mgc:min-w-0 mgc:gap-4 mgc:xl:grid-cols-2" }, [
		t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4",
			attrs: { "aria-label": "Тревоги" }
		}, [t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Тревоги")]), t(n.AlarmQueue, {
			attrs: { alarms: n.alarms },
			on: {
				acknowledge: function(e) {
					return n.update(e, "acknowledged");
				},
				resolve: function(e) {
					return n.update(e, "resolved");
				}
			}
		})], 1),
		t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4",
			attrs: { "aria-label": "Лента событий (UTC)" }
		}, [t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Лента событий (UTC)")]), t(n.LiveEventFeed, { attrs: { events: n.filtered } })], 1),
		t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4",
			attrs: { "aria-label": "Топология контура" }
		}, [t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Топология контура")]), t(n.ResourceTopology, {
			attrs: {
				resources: n.resources,
				links: n.links
			},
			model: {
				value: n.selected,
				callback: function(e) {
					n.selected = e;
				},
				expression: "selected"
			}
		})], 1),
		t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4",
			attrs: { "aria-label": "Состояние узлов" }
		}, [t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Состояние узлов")]), t(n.HealthOverview, {
			attrs: {
				resources: n.resources,
				selectable: ""
			},
			model: {
				value: n.selected,
				callback: function(e) {
					n.selected = e;
				},
				expression: "selected"
			}
		})], 1),
		n.node ? t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4",
			attrs: { "aria-label": "Доступность: " + n.node.name }
		}, [t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Доступность: " + e._s(n.node.name))]), t(n.UptimeHistory, {
			key: n.selected,
			attrs: { buckets: n.buckets }
		})], 1) : e._e(),
		n.node ? t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4",
			attrs: { "aria-label": "Проверка порога: " + n.node.name }
		}, [
			t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Проверка порога: " + e._s(n.node.name))]),
			t(n.AlertRuleEditor, {
				attrs: { reading: n.node.latencyMs },
				model: {
					value: n.rule,
					callback: function(e) {
						n.rule = e;
					},
					expression: "rule"
				}
			}),
			t("p", { staticClass: "mgc:text-xs mgc:text-muted-foreground" }, [e._v("Проверка использует последний замер и не создаёт тревогу.")])
		], 1) : e._e(),
		t("section", {
			staticClass: "mgc:grid mgc:min-w-0 mgc:content-start mgc:gap-3 mgc:rounded-xl mgc:border mgc:bg-card mgc:p-4 mgc:xl:col-span-2",
			attrs: { "aria-label": "Диагностический журнал" }
		}, [t("h3", { staticClass: "mgc:text-sm mgc:font-semibold" }, [e._v("Диагностический журнал")]), t(n.LogViewer, { attrs: { entries: n.filtered } })], 1)
	])]);
}, [], !1, null, null, null, null)).exports;
export { f as default };
