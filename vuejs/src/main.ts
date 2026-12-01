import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { SendGreetingSimulator } from './adapter/send-greeting.simulator'

const sendGreeting = new SendGreetingSimulator()

const app = createApp(App, { sendGreeting })

app.use(router)

app.mount('#app')
