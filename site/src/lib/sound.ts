import { play, setEnabled, unlock } from 'cuelume'

/**
 * Sound only answers an action the visitor just took (theme, copy, project tab, open row).
 * Never on load, hover or scroll. The nav speaker button turns it off and the choice is remembered.
 */
const KEY = 'sound'

export function soundIsOn() {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

let on = soundIsOn()
setEnabled(on)

export function cue(name: 'toggle' | 'select' | 'success' | 'open' | 'close') {
  // Same weighting as the reference: opening and closing rows is quieter than the rest.
  if (on) play(name, name === 'open' || name === 'close' ? { emphasis: 'subtle' } : undefined)
}

/** onClick for a <summary>: `open` still holds the state from before the click. */
export function cueDisclosure(event: { currentTarget: HTMLElement }) {
  cue((event.currentTarget.parentElement as HTMLDetailsElement).open ? 'close' : 'open')
}

export async function setSound(next: boolean) {
  on = next
  setEnabled(next)
  try {
    localStorage.setItem(KEY, next ? 'on' : 'off')
  } catch {
    // Private mode: the choice just lasts for this page view.
  }
  if (next && (await unlock())) cue('toggle')
}
