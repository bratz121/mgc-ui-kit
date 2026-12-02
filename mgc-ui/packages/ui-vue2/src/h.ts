import { h as h3 } from "vue"

import { unwrap } from "./bridge"

/**
 * h() для своих рендер-функций кита — например, ячеек DataTable:
 *   cell: ({ getValue }) => h(StatusBadge, { status: getValue() })
 * Импортируйте h отсюда, а не из "vue": ячейки рисует Vue 3. Компоненты Vue 2 в ячейках не работают.
 */
export const h = ((type: unknown, ...rest: unknown[]) => (h3 as (...a: unknown[]) => unknown)(unwrap(type), ...rest)) as typeof h3
