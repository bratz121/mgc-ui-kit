import { t as e } from "./runtime-dom.esm-bundler-Dhdt28Gn.js";
import { it as t } from "./PopperRoot-DIwaw-Cj.js";
import { Yi as n } from "./isolated-S2RZvPgx.js";
// packages/ui-vue/examples/runtime.ts
var r = /* #__PURE__ */ Object.assign({
	"./analytics/legend.vue": () => import("./legend-BN7k4q5P.js"),
	"./buttons/behaviour.vue": () => import("./behaviour-DGOLdi3j.js"),
	"./buttons/groups.vue": () => import("./groups-DBTNQ6W7.js"),
	"./buttons/variants.vue": () => import("./variants-CKOVSb32.js"),
	"./cards/card.vue": () => import("./card-Dy7SutDZ.js"),
	"./cards/stat.vue": () => import("./stat-CxykJWlo.js"),
	"./charts/output.vue": () => import("./output-D4nE4hXN.js"),
	"./charts/threshold.vue": () => import("./threshold-D-owe5cl.js"),
	"./dropdowns/combobox.vue": () => import("./combobox-CiwE-xvV.js"),
	"./dropdowns/command.vue": () => import("./command-tYPUFhdW.js"),
	"./dropdowns/context-menu.vue": () => import("./context-menu-DvGCM7qg.js"),
	"./dropdowns/menu.vue": () => import("./menu-CbQeFBpO.js"),
	"./dropdowns/select.vue": () => import("./select-CqR1Cv29.js"),
	"./feedback/empty.vue": () => import("./empty-BFtnf3_s.js"),
	"./feedback/progress.vue": () => import("./progress-C2LeE3u9.js"),
	"./feedback/toast.vue": () => import("./toast-CIKDAbjf.js"),
	"./forms/input-group.vue": () => import("./input-group-B1wx0B0t.js"),
	"./forms/request.vue": () => import("./request-DoOy_hdT.js"),
	"./inputs/dates.vue": () => import("./dates-d6Ql5W4Z.js"),
	"./inputs/otp.vue": () => import("./otp-CQc7KyC3.js"),
	"./inputs/slider.vue": () => import("./slider-SZ1J0vHm.js"),
	"./inputs/tags.vue": () => import("./tags-CtrSifDn.js"),
	"./layout/accordion.vue": () => import("./accordion-1QDUvifH.js"),
	"./layout/carousel.vue": () => import("./carousel-DAYh_i-a.js"),
	"./layout/items.vue": () => import("./items-BTS7xlHx.js"),
	"./layout/resizable.vue": () => import("./resizable-DQ8DE2m2.js"),
	"./layout/titles.vue": () => import("./titles-u59H4A4z.js"),
	"./mobile-components/actions.vue": () => import("./actions-B4TE3_-m.js"),
	"./mobile-components/numpad.vue": () => import("./numpad-EWJZe0jk.js"),
	"./mobile-components/screen.vue": () => import("./screen-Bgh2ZIaZ.js"),
	"./navigation/cross.vue": () => import("./cross-CLPCuk7Y.js"),
	"./navigation/menubar.vue": () => import("./menubar-CWmu0ydU.js"),
	"./navigation/navigation-menu.vue": () => import("./navigation-menu-Be58Qo7c.js"),
	"./navigation/path.vue": () => import("./path-rKbeHAyA.js"),
	"./navigation/sidebar.vue": () => import("./sidebar-BGdeCVGz.js"),
	"./overlays/alert-dialog.vue": () => import("./alert-dialog-Wv-mAt3j.js"),
	"./overlays/dialog.vue": () => import("./dialog-BTutB0rd.js"),
	"./overlays/drawer.vue": () => import("./drawer-C8M0yVH8.js"),
	"./overlays/popovers.vue": () => import("./popovers-E0BDXx7n.js"),
	"./overlays/sheet.vue": () => import("./sheet-aL_mBUVY.js"),
	"./selection/checks.vue": () => import("./checks-IVZ2lZgz.js"),
	"./selection/disclosure.vue": () => import("./disclosure-Cxm8r1ZO.js"),
	"./selection/ok-nok.vue": () => import("./ok-nok-CbZlSTAp.js"),
	"./statuses/alerts.vue": () => import("./alerts-CjXA3pul.js"),
	"./statuses/statuses.vue": () => import("./statuses-BWMLbNlY.js"),
	"./statuses/version.vue": () => import("./version-CFzA-bDD.js"),
	"./tables/data-table.vue": () => import("./data-table-D7oGWr5n.js"),
	"./tables/simple.vue": () => import("./simple-CvJGLA6v.js"),
	"./widgets/board.vue": () => import("./board-DUaxPdFZ.js"),
	"./widgets/kanban.vue": () => import("./kanban-BzkjV3Nf.js"),
	"./widgets/list.vue": () => import("./list-YvKEFq5I.js")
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
