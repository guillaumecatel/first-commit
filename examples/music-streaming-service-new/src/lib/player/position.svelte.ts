/**
 * Where the track playing is, in seconds: kept out of the store, which every
 * island follows, as it changes several times a second. `Player` binds it
 * to the audio; set it to seek.
 */
import { player, previous } from '#/lib/stores/player'

export const position = $state({ time: 0 })

/** Past it, "previous" restarts the track instead of going back. */
export const RESTART_AFTER = 3

/** Past a few seconds, back to the start of the track; before, the track before. */
export const back = () => {
  if (position.time > RESTART_AFTER || player.get().history.length === 0) {
    position.time = 0
  } else {
    previous()
  }
}
