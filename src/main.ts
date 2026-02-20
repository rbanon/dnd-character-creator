import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import 'primevue/paginator/style'
import 'primevue/card/style'
import 'primevue/button/style'
import 'primevue/inputtext/style'
import 'primevue/dropdown/style'
import 'primevue/checkbox/style'
import 'primevue/divider/style'
import 'primevue/message/style'
import 'primevue/menubar/style'
import 'primeicons/primeicons.css'
import App from './App.vue'
import router from './router'
import './styles.css'

const app = createApp(App)
app.use(PrimeVue)
app.use(router)
app.mount('#app')
