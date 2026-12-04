import type { InjectionKey, Ref } from "vue"

export const RESIZABLE_KEY: InjectionKey<Readonly<Ref<"horizontal" | "vertical">>> = Symbol("mgc-resizable")
