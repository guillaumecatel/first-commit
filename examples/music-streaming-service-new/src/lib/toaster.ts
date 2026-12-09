/**
 * The notifications of the app (a library change, a copied link): one
 * toaster, shown by `Notifications.svelte` in the layout, kept from page to
 * page. Create toasts in the browser only.
 */
import * as Toast from '@first-commit/svelte/components/toast'

export const toaster = Toast.createToaster({
  placement: 'top-end',
  overlap: true,
  gap: 16,
  duration: 4000,
})
