import type { InjectionKey, Ref } from "vue"

/* Функции фильтров, подписи плашек и подгонка колонок — в ядре таблицы: src/components/mgc/table-core.ts (общее с React). */

/** «Сегодня» для периодов в фильтрах по дате — задаётся у DataTable (для демо и тестов). */
export const TODAY_KEY: InjectionKey<Readonly<Ref<Date | undefined>>> = Symbol("mgc-table-today")

/** Серверный режим: счётчики и пороги по загруженной странице врут — фильтры показывают только то, что передал сервер. */
export const SERVER_KEY: InjectionKey<Readonly<Ref<boolean>>> = Symbol("mgc-table-server")
