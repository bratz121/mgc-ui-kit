import { t as e } from "./runtime-dom.esm-bundler-Dhdt28Gn.js";
import { it as t } from "./PopperRoot-DIwaw-Cj.js";
import { Yi as n } from "./isolated-CWv4uJsU.js";
// packages/ui-vue/examples/runtime.ts
var r = /* #__PURE__ */ Object.assign({
	"./analytics/legend.vue": () => import("./legend-Cs0HMavE.js"),
	"./buttons/behaviour.vue": () => import("./behaviour-DWmWr_OW.js"),
	"./buttons/groups.vue": () => import("./groups-B_aEsfbB.js"),
	"./buttons/variants.vue": () => import("./variants-DbQ2v8qc.js"),
	"./cards/card.vue": () => import("./card-CLzkjtYQ.js"),
	"./cards/stat.vue": () => import("./stat-BkQQ-tsw.js"),
	"./charts/output.vue": () => import("./output-vrA1Jy1d.js"),
	"./charts/threshold.vue": () => import("./threshold-DoLfAesB.js"),
	"./dropdowns/combobox.vue": () => import("./combobox-BjF7Uj2I.js"),
	"./dropdowns/command.vue": () => import("./command-BywORVQR.js"),
	"./dropdowns/context-menu.vue": () => import("./context-menu-DRgjIbEr.js"),
	"./dropdowns/menu.vue": () => import("./menu-CCJXfWAm.js"),
	"./dropdowns/select.vue": () => import("./select-xywX3rzX.js"),
	"./feedback/empty.vue": () => import("./empty-mA4y6XjD.js"),
	"./feedback/progress.vue": () => import("./progress-C7XBV1Yf.js"),
	"./feedback/toast.vue": () => import("./toast-D_kC-q28.js"),
	"./forms/input-group.vue": () => import("./input-group-CC5KLdnV.js"),
	"./forms/request.vue": () => import("./request-BewDY059.js"),
	"./inputs/dates.vue": () => import("./dates-Dg4MwMOM.js"),
	"./inputs/otp.vue": () => import("./otp-CdBTkZmn.js"),
	"./inputs/slider.vue": () => import("./slider-DutDwX08.js"),
	"./inputs/tags.vue": () => import("./tags-kwbBb7zT.js"),
	"./layout/accordion.vue": () => import("./accordion-wNVWQc86.js"),
	"./layout/carousel.vue": () => import("./carousel-B6nK7LJG.js"),
	"./layout/items.vue": () => import("./items-Bc23z1IK.js"),
	"./layout/resizable.vue": () => import("./resizable-D3m7gE_7.js"),
	"./layout/titles.vue": () => import("./titles-Dm45vXWR.js"),
	"./mobile-components/actions.vue": () => import("./actions-B9RuyWIa.js"),
	"./mobile-components/numpad.vue": () => import("./numpad-_1bCXs-E.js"),
	"./mobile-components/screen.vue": () => import("./screen-_I3gt-JY.js"),
	"./navigation/cross.vue": () => import("./cross-sleg1mWB.js"),
	"./navigation/menubar.vue": () => import("./menubar-q30nOIrh.js"),
	"./navigation/navigation-menu.vue": () => import("./navigation-menu-D99UX7Xs.js"),
	"./navigation/path.vue": () => import("./path-CCThas09.js"),
	"./navigation/sidebar.vue": () => import("./sidebar-BE_WsiJQ.js"),
	"./overlays/alert-dialog.vue": () => import("./alert-dialog-DDrY1E62.js"),
	"./overlays/dialog.vue": () => import("./dialog-pnTkaG-T.js"),
	"./overlays/drawer.vue": () => import("./drawer-DFBQ5AVI.js"),
	"./overlays/popovers.vue": () => import("./popovers-DVjk4Y_q.js"),
	"./overlays/sheet.vue": () => import("./sheet-hBCqHVnl.js"),
	"./selection/checks.vue": () => import("./checks-DRFL4ius.js"),
	"./selection/disclosure.vue": () => import("./disclosure-BK4HXOek.js"),
	"./selection/ok-nok.vue": () => import("./ok-nok-CR4FOF8W.js"),
	"./statuses/alerts.vue": () => import("./alerts-CxJIRVf_.js"),
	"./statuses/statuses.vue": () => import("./statuses-D_VcmfVh.js"),
	"./statuses/version.vue": () => import("./version-CWuDM0kr.js"),
	"./tables/data-table.vue": () => import("./data-table-B_zSkL3X.js"),
	"./tables/simple.vue": () => import("./simple-fEXeUD4i.js"),
	"./widgets/board.vue": () => import("./board-B7CZUV7D.js"),
	"./widgets/kanban.vue": () => import("./kanban-BNG77Zm4.js"),
	"./widgets/list.vue": () => import("./list-QIW3lIGx.js")
}), i, a = 0;
async function o(o, s) {
	let c = r[`./${o}.vue`];
	if (!c) throw Error(`Нет примера ${o}`);
	let { default: l } = await c();
	i || (i = e({ render: () => t(n) }), i.mount(document.body.appendChild(document.createElement("div"))));
	let u = e(l);
	return u.config.idPrefix = `ex${++a}`, u.mount(s), () => u.unmount();
}
export { o as mount };
