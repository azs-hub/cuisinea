import { createToastManager } from 'reka-ui'

// One shared manager: stores, services and composables can fire a toast without being a component.
// Nothing touches window at import time (SSR-safe): reka-ui only queues events on the client.
export const toast = createToastManager()
