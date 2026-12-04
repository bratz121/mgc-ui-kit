import { E as e, _ as t, i as n, y as r } from "./icons-DAkQK5nm.js";
import { $a as i, bo as a, xo as o, yo as s } from "./dist-CgV6gopk.js";
import { t as c } from "./_plugin-vue2_normalizer-BsQCPe9D.js";
var l = (/* @__PURE__ */ c({
	__name: "history",
	setup(c) {
		return {
			__sfc: !0,
			CheckIcon: n,
			MessageSquareIcon: t,
			OctagonXIcon: r,
			WrenchIcon: e,
			StatusBadge: i,
			Timeline: s,
			TimelineGroup: a,
			TimelineItem: o
		};
	}
}, function() {
	var e = this, t = e._self._c, n = e._self._setupProxy;
	return t(n.Timeline, { staticClass: "mgc:max-w-xl" }, [t(n.TimelineGroup, { attrs: { title: "Сегодня" } }, [
		t(n.TimelineItem, {
			attrs: {
				title: "Ремонт начат",
				time: "14:32",
				author: "Иванов И. И., слесарь",
				current: ""
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.WrenchIcon)];
				},
				proxy: !0
			}, {
				key: "status",
				fn: function() {
					return [t(n.StatusBadge, { attrs: { status: "in_progress" } })];
				},
				proxy: !0
			}])
		}, [e._v(" Меняем уплотнение гидроцилиндра, запчасть на месте. ")]),
		t(n.TimelineItem, {
			attrs: {
				title: "Добавлен комментарий",
				time: "14:24",
				author: "Петрова А. С., мастер"
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.MessageSquareIcon)];
				},
				proxy: !0
			}])
		}, [e._v(" Течь усиливается под нагрузкой. ")]),
		t(n.TimelineItem, {
			attrs: {
				title: "Линия остановлена",
				time: "14:18",
				author: "Автоматически, датчик давления",
				tone: "critical"
			},
			scopedSlots: e._u([{
				key: "icon",
				fn: function() {
					return [t(n.OctagonXIcon)];
				},
				proxy: !0
			}])
		})
	], 1), t(n.TimelineGroup, { attrs: { title: "29.11.2026" } }, [t(n.TimelineItem, {
		attrs: {
			title: "Плановое ТО выполнено",
			time: "09:40",
			author: "Сидоров П. К., наладчик",
			tone: "success"
		},
		scopedSlots: e._u([{
			key: "icon",
			fn: function() {
				return [t(n.CheckIcon)];
			},
			proxy: !0
		}])
	}), t(n.TimelineItem, { attrs: {
		title: "Заявка создана",
		time: "08:05",
		author: "Петрова А. С., мастер"
	} })], 1)], 1);
}, [], !1, null, null, null, null)).exports;
export { l as default };
