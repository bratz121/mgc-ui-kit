/*
 * 3D-лэйаут цеха — ракурсы камеры. Модель — из ролика «300 секунд» (film/p3d).
 * Координаты сцены: x вправо и z вниз по плану цеха (центр плана 960×540 — ноль), y — высота.
 * Цех занимает примерно x −560…560, z −495…495, крыши — на высоте около 60.
 */

export type PlantView = {
  id: string
  title: string
  /** Где камера и куда смотрит. */
  position: [number, number, number]
  target: [number, number, number]
}

export const PLANT_VIEWS: PlantView[] = [
  { id: "overview", title: "Общий вид", position: [0, 900, 1150], target: [0, 0, 40] },
  { id: "top", title: "Сверху", position: [0, 1750, 1], target: [0, 0, 0] },
  { id: "main", title: "Главный цех", position: [-80, 230, 150], target: [-260, 0, -230] },
  { id: "store", title: "Склад", position: [420, 200, 60], target: [160, 0, -100] },
  { id: "assembly", title: "Участок сборки", position: [-420, 170, 640], target: [0, 0, 330] },
  { id: "office", title: "Офис", position: [520, 320, -120], target: [157, 40, -380] },
]

/** Границы, за которые не уводим точку, вокруг которой летает камера. */
export const PLANT_BOUNDS = { x: 640, z: 560 }

/** Участки цеха на плане (x0, y0, x1, y1 в пикселях плана) — для подписи «где это». Первый подходящий. */
export const PLANT_AREAS: { name: string; rect: [number, number, number, number] }[] = [
  { name: "Офис", rect: [1012, 50, 1222, 270] },
  { name: "Склад", rect: [1018, 275, 1225, 590] },
  { name: "Главный цех", rect: [400, 45, 1012, 600] },
  { name: "Участок сборки", rect: [500, 720, 1520, 1035] },
]

export const areaAt = (x: number, y: number) =>
  PLANT_AREAS.find(({ rect: [x0, y0, x1, y1] }) => x >= x0 && x <= x1 && y >= y0 && y <= y1)?.name ?? "Проезд между корпусами"

/* Виды станков и оснастки (модели — machines.ts). Здесь, а не там: странице не нужен three.js ради подписей. */
export type MachineType =
  | "cnc"
  | "lathe"
  | "robot"
  | "press"
  | "molding"
  | "injection"
  | "packer"
  | "rack"
  | "pallet"
  | "bench"
  | "conveyor"
  | "cabinet"
  | "crates"
  | "drum"

/** Название для карточки и есть ли у станка сигнальная колонна (у оснастки и тары — нет). */
export const MACHINE_INFO: Record<MachineType, { title: string; andon: boolean }> = {
  cnc: { title: "Обрабатывающий центр", andon: true },
  lathe: { title: "Токарный станок", andon: true },
  robot: { title: "Сварочная ячейка", andon: true },
  press: { title: "Пресс", andon: true },
  molding: { title: "Термопластавтомат", andon: true },
  injection: { title: "Литьевая машина", andon: true },
  packer: { title: "Упаковочная машина", andon: true },
  drum: { title: "Ёмкость-смеситель", andon: false },
  rack: { title: "Стеллаж", andon: false },
  pallet: { title: "Поддон с заготовками", andon: false },
  bench: { title: "Монтажный стол", andon: false },
  conveyor: { title: "Конвейер", andon: false },
  cabinet: { title: "Шкаф управления", andon: false },
  crates: { title: "Тара", andon: false },
}

/** Остановки экскурсии: куда смотрит камера и что рассказать (облёт — сцена, текст — карточка на странице). */
export const PLANT_TOUR: (Omit<PlantView, "id"> & { text: string })[] = [
  { title: "Сварочная линия", position: [-40, 130, 430], target: [130, 10, 240], text: "Роботизированные ячейки в жёлтом ограждении: два робота варят раму с двух сторон." },
  { title: "Мостовой кран", position: [-420, 200, 650], target: [0, 20, 340], text: "Кран над участком сборки подаёт тяжёлые узлы между ячейками." },
  { title: "Смесители", position: [-60, 170, -70], target: [-190, 10, -250], text: "Ёмкости на платформе готовят массу для термопластавтоматов." },
  { title: "Сборочная комната", position: [-300, 150, 110], target: [-440, 0, -60], text: "Монтажные столы в три ряда: здесь собирают и проверяют узлы." },
  { title: "Склад", position: [420, 200, 60], target: [160, 0, -100], text: "Стеллажи, поддоны с заготовками и упаковочная машина." },
]

/** Поток продукции по проходам (пиксели плана): склад → сборка, сборка → отгрузка, подача сырья в главном цехе. */
export const PLANT_FLOWS: { name: string; path: [number, number][] }[] = [
  {
    name: "Склад → сборка",
    path: [[1095, 555], [1062, 598], [1050, 650], [1044, 700], [1026, 745], [1014, 800], [1010, 832], [900, 831], [760, 833], [645, 837], [626, 850], [620, 900], [616, 960]],
  },
  { name: "Сборка → отгрузка", path: [[1010, 832], [1120, 833], [1205, 837], [1240, 842], [1290, 868], [1325, 900], [1340, 930]] },
  { name: "Подача сырья", path: [[570, 138], [610, 142], [636, 190], [644, 265], [652, 325], [668, 350], [700, 392], [780, 378], [860, 376], [884, 392], [896, 425]] },
]

/** Где на текстуре пола нарисованы машины, которых в сцене нет (стоянка погрузчика): [x0, y0, x1, y1] плана. */
export const FLOOR_PAINT: [number, number, number, number][] = [[908, 512, 982, 576]]
