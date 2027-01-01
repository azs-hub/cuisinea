import './assets/main.css'
import 'primeicons/primeicons.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import Lara from '@primevue/themes/lara'
import PrimeVue from 'primevue/config'
import { definePreset } from '@primevue/themes'

import App from './App.vue'
import router from './router'

import Ripple from 'primevue/ripple'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Tag from 'primevue/tag'
import Chip from 'primevue/chip'
import Panel from 'primevue/panel'
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
import Carousel from 'primevue/carousel'
import ToastService from 'primevue/toastservice'
import Message from 'primevue/message'
import Password from 'primevue/password'
import Toast from 'primevue/toast'

import { Form } from '@primevue/forms'
import { FormField } from '@primevue/forms'

const app = createApp(App)

const MyPreset = definePreset(Lara, {
  semantic: {
    primary: {
      50: '#faf5f7',
      100: '#f7ecf1',
      200: '#f0dae4',
      300: '#e6bbcd',
      400: '#d591ac',
      500: '#c56f8e',
      600: '#b05270',
      700: '#964059',
      800: '#7d374a',
      900: '#592a37',
      950: '#3e1923',
    },
  },
})

app.use(createPinia())
app.use(PrimeVue, {
  theme: {
    preset: MyPreset,
    options: {
      darkModeSelector: '.app-dark',
    },
  },
})

app.component('PvButton', Button)
app.component('PvInputText', InputText)
app.component('PvTag', Tag)
app.component('PvChip', Chip)
app.component('PvPanel', Panel)
app.component('PvCard', Card)
app.component('PvSkeleton', Skeleton)
app.component('PvCarousel', Carousel)
app.component('PvMessage', Message)
app.component('PvPassword', Password)
app.component('PvToast', Toast)

app.component('PvForm', Form)
app.component('PvFormField', FormField)

app.directive('ripple', Ripple)

app.use(ToastService)

// Waits for the first route so that a page without layout does not flash the NavBar
// router.isReady().then(() => app.mount('#app'))

async function bootstrap() {
  try {
    const { worker } = await import('./mocks/server/browser')
    await worker.start({ onUnhandledRequest: 'bypass' })
  } catch (error) {
    console.error('Mock server failed to start', error)
  }

  app.use(router)
  // Waits for the first route so that a page without layout does not flash the NavBar
  await router.isReady()
  app.mount('#app')
}

bootstrap()
