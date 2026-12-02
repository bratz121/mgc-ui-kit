export type ComboboxOption = { value: string; label: string; disabled?: boolean }
/** Группа вариантов: заголовок и список. */
export type ComboboxOptionGroup = { label: string; items: ComboboxOption[] }
export type ComboboxItems = (ComboboxOption | ComboboxOptionGroup)[]
