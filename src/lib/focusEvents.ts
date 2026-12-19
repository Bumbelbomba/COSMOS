export type FocusKind = 'planet' | 'star' | 'nebula' | 'trappist' | 'blackhole'

export interface FocusDetail {
  kind: FocusKind
  id: string
}

export const FOCUS_EVENT = 'cosmos:focus'

/** Ask the atlas to select a specific object (planet, star, nebula…). */
export function emitFocus(detail: FocusDetail): void {
  window.dispatchEvent(new CustomEvent<FocusDetail>(FOCUS_EVENT, { detail }))
}

/** Subscribe to focus requests. Returns an unsubscribe function. */
export function subscribeFocus(handler: (detail: FocusDetail) => void): () => void {
  const listener = (event: Event) => {
    handler((event as CustomEvent<FocusDetail>).detail)
  }
  window.addEventListener(FOCUS_EVENT, listener)
  return () => window.removeEventListener(FOCUS_EVENT, listener)
}
