import { t as e } from "./runtime-dom.esm-bundler-C0Eey8YY.js";
import { it as t } from "./PopperRoot-C2lkHtXO.js";
import { ua as n } from "./isolated-Bg_zYGkT.js";
// packages/ui-vue/examples/runtime.ts
var r = /* #__PURE__ */ Object.assign({
	"./analytics/legend.vue": () => import("./legend-6lPrpK44.js"),
	"./buttons/behaviour.vue": () => import("./behaviour-CB_HjroW.js"),
	"./buttons/groups.vue": () => import("./groups-CZpxTeJ3.js"),
	"./buttons/variants.vue": () => import("./variants-4EqAYEM8.js"),
	"./cards/card.vue": () => import("./card-DDq0OS-Z.js"),
	"./cards/meter.vue": () => import("./meter-Bwh2Yar5.js"),
	"./cards/stat.vue": () => import("./stat-D8Eod9to.js"),
	"./charts/output.vue": () => import("./output-CPjfsftw.js"),
	"./charts/threshold.vue": () => import("./threshold-0e5yz5_c.js"),
	"./dropdowns/combobox.vue": () => import("./combobox-uevHivyf.js"),
	"./dropdowns/command.vue": () => import("./command-BeYWUabV.js"),
	"./dropdowns/context-menu.vue": () => import("./context-menu-CYpXwjtg.js"),
	"./dropdowns/menu.vue": () => import("./menu-DxXeGF1g.js"),
	"./dropdowns/select.vue": () => import("./select-DPliQgy8.js"),
	"./feedback/empty.vue": () => import("./empty-Dai7u6UR.js"),
	"./feedback/progress.vue": () => import("./progress-CmZSdB3Q.js"),
	"./feedback/toast.vue": () => import("./toast-DQZk40RI.js"),
	"./forms/input-group.vue": () => import("./input-group-C9F-3-5y.js"),
	"./forms/request.vue": () => import("./request-CLQllHQH.js"),
	"./inputs/dates.vue": () => import("./dates-Bkq97fm-.js"),
	"./inputs/files.vue": () => import("./files-QnW9Btm2.js"),
	"./inputs/numbers.vue": () => import("./numbers-DMW5zbrS.js"),
	"./inputs/otp.vue": () => import("./otp-C0ZNWJsA.js"),
	"./inputs/slider.vue": () => import("./slider-DJfnn0cq.js"),
	"./inputs/tags.vue": () => import("./tags-BRzAhTwV.js"),
	"./layout/accordion.vue": () => import("./accordion-CyrB0vLZ.js"),
	"./layout/carousel.vue": () => import("./carousel-Djj5JnGW.js"),
	"./layout/details.vue": () => import("./details-CHNapccs.js"),
	"./layout/items.vue": () => import("./items-CpcGOSA5.js"),
	"./layout/photos.vue": () => import("./photos-mWZzAKHF.js"),
	"./layout/resizable.vue": () => import("./resizable-C-had5t4.js"),
	"./layout/titles.vue": () => import("./titles-BLK-ixn_.js"),
	"./layout/tree.vue": () => import("./tree-Dnleyipx.js"),
	"./mobile-components/actions.vue": () => import("./actions-B5jlFPAi.js"),
	"./mobile-components/numpad.vue": () => import("./numpad-BVSUR6vD.js"),
	"./mobile-components/screen.vue": () => import("./screen-BawFLwTi.js"),
	"./navigation/cross.vue": () => import("./cross-DsN9INH0.js"),
	"./navigation/menubar.vue": () => import("./menubar-pkm2G13K.js"),
	"./navigation/navigation-menu.vue": () => import("./navigation-menu-C2fZ27_g.js"),
	"./navigation/path.vue": () => import("./path-lNEpeCb0.js"),
	"./navigation/sidebar.vue": () => import("./sidebar-CZ8eARUj.js"),
	"./overlays/alert-dialog.vue": () => import("./alert-dialog-ohkUwZ0R.js"),
	"./overlays/dialog.vue": () => import("./dialog-YLfzXMjQ.js"),
	"./overlays/drawer.vue": () => import("./drawer-C0W6-n0u.js"),
	"./overlays/popovers.vue": () => import("./popovers-DttpmfcX.js"),
	"./overlays/sheet.vue": () => import("./sheet-x8Ho126L.js"),
	"./selection/checks.vue": () => import("./checks-BbUhyG-s.js"),
	"./selection/disclosure.vue": () => import("./disclosure-CGTlz2n_.js"),
	"./selection/ok-nok.vue": () => import("./ok-nok-DRXtdZ3t.js"),
	"./statuses/alerts.vue": () => import("./alerts-KjbS6_sJ.js"),
	"./statuses/statuses.vue": () => import("./statuses-8IDJuppM.js"),
	"./statuses/version.vue": () => import("./version-DVRsuU59.js"),
	"./tables/data-table.vue": () => import("./data-table-Cieug8FR.js"),
	"./tables/simple.vue": () => import("./simple-LjKyzRWG.js"),
	"./timelines/gantt.vue": () => import("./gantt-UJxxf8iN.js"),
	"./timelines/history.vue": () => import("./history-B5vJqqx3.js"),
	"./timelines/states.vue": () => import("./states-DVOXrUrD.js"),
	"./timelines/stepper.vue": () => import("./stepper-BxMH0rct.js"),
	"./widgets/board.vue": () => import("./board-wZ_9SXR2.js"),
	"./widgets/kanban.vue": () => import("./kanban-T4KnIIDn.js"),
	"./widgets/list.vue": () => import("./list-CfsoINhK.js")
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
