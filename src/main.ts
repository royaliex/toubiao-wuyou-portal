import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { createUserStore, provideUserStore } from './composables/useUser';

const app = createApp(App);

// Provide user store
const userStore = createUserStore();
provideUserStore(app, userStore);

app.use(router);
app.mount('#app');

