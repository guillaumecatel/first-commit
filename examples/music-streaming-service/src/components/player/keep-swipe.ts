/**
 * A swipe on a slider of the opened player seeks: it does not close the
 * drawer. Spread on the element that holds the slider.
 */
export const keepSwipe = {
  onpointerdown: (event: Event) => event.stopPropagation(),
  ontouchstart: (event: Event) => event.stopPropagation(),
}
