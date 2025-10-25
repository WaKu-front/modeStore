import { createApp } from 'vue'
import App from './App.vue'
import '@/assets/style/style.css'
import routers from '@/router'
import store from "@/store/index";
const app = createApp(App)
app.use(store)
app.use(routers)
app.mount('#app')

