import { To as e, dr as t, fl as n, wo as r } from "./dist-DbHcI_0r.js";
import { t as i } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var a = (/* @__PURE__ */ i({
	__name: "gantt",
	setup(i) {
		let a = [
			{
				id: "1",
				group: "Подготовка",
				title: "Чертежи оснастки",
				description: "Петрова А. С.",
				start: "2026-11-02",
				end: "2026-11-13",
				progress: 100
			},
			{
				id: "2",
				group: "Подготовка",
				title: "Закупка комплектующих",
				description: "Сидоров П. К.",
				start: "2026-11-09",
				end: "2026-11-27",
				progress: 70
			},
			{
				id: "3",
				group: "Монтаж",
				title: "Монтаж оснастки",
				description: "Иванов И. И.",
				start: "2026-11-23",
				end: "2026-12-11",
				progress: 35
			},
			{
				id: "4",
				group: "Монтаж",
				title: "Пробная партия",
				description: "Участок сборки",
				start: "2026-12-14",
				end: "2026-12-18"
			},
			{
				id: "5",
				group: "Монтаж",
				title: "Запуск линии",
				start: "2026-12-21"
			}
		], o = n("week");
		return {
			__sfc: !0,
			tasks: a,
			scale: o,
			opened: n(""),
			setScale: (e) => {
				e && (o.value = e);
			},
			Gantt: t,
			ToggleGroup: r,
			ToggleGroupItem: e
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t("div", { staticClass: "mgc:flex mgc:w-full mgc:min-w-0 mgc:flex-col mgc:gap-4" }, [
		t(n.ToggleGroup, {
			attrs: {
				type: "single",
				variant: "outline",
				"model-value": n.scale,
				"aria-label": "Масштаб графика"
			},
			on: { "update:model-value": n.setScale }
		}, [
			t(n.ToggleGroupItem, { attrs: { value: "day" } }, [e._v("Дни")]),
			t(n.ToggleGroupItem, { attrs: { value: "week" } }, [e._v("Недели")]),
			t(n.ToggleGroupItem, { attrs: { value: "month" } }, [e._v("Месяцы")])
		], 1),
		t(n.Gantt, {
			attrs: {
				tasks: n.tasks,
				scale: n.scale,
				today: "2026-11-30",
				label: "План запуска линии",
				clickable: ""
			},
			on: { "task-click": (e) => n.opened = e.title }
		}),
		t("p", { staticClass: "mgc:text-sm mgc:text-muted-foreground" }, [e._v("Открыта задача: " + e._s(n.opened || "не выбрана"))])
	], 1);
}, [], !1, null, null, null, null)).exports;
export { a as default };
