import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from '@/router'
import AppLayout from '@/layouts/AppLayout.vue'

import '@/../css/app.css'

const app = createApp(AppLayout)

app.use(createPinia())
app.use(router)

app.mount('#app')
