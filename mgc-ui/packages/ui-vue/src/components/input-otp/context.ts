import { inject, type ComputedRef, type InjectionKey } from "vue"

export type OtpSlot = { char: string | undefined; active: boolean; caret: boolean }
export const OTP_KEY: InjectionKey<ComputedRef<OtpSlot[]>> = Symbol("mgc-input-otp")

export function useOtpSlots() {
  const ctx = inject(OTP_KEY, null)
  if (!ctx) throw new Error("InputOTPSlot должен быть внутри InputOTP")
  return ctx
}
