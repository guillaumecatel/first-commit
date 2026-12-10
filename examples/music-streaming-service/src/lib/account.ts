/**
 * The demo account: there is no server behind it. A cookie says it signed
 * out, another one which notifications it read; the server reads both to
 * render the header.
 */

/** Set while signed out: signed in by default. */
export const SIGNED_OUT_COOKIE = 'signed-out'
export const NOTIFICATIONS_COOKIE = 'notifications-read'
export const MAX_AGE = 60 * 60 * 24 * 365

export const NOTIFICATIONS = [
  'new-release',
  'playlist-updated',
  'new-follower',
] as const

export type NotificationId = (typeof NOTIFICATIONS)[number]

const isNotification = (value: string): value is NotificationId =>
  (NOTIFICATIONS as readonly string[]).includes(value)

/** The read notifications, from their cookie: unknown ids are dropped. */
export const parseRead = (value: string | undefined): NotificationId[] =>
  [...new Set(value?.split(',') ?? [])].filter(isNotification)

export const serializeRead = (ids: readonly NotificationId[]) => ids.join(',')
