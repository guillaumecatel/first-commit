/**
 * A swipe on a slider of the player seeks: it neither opens nor closes the
 * drawer. Spread on the element that holds the slider.
 */
export const keepSwipe = {
  onpointerdown: (event: Event) => event.stopPropagation(),
  ontouchstart: (event: Event) => event.stopPropagation(),
}
