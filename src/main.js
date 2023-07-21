import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import authStore from './stores/authStore';
import imagesStore from './stores/imagesStore';
import vuetify from '@/plugins/vuetify';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
const app = createApp(App);

app.component('font-awesome-icon', FontAwesomeIcon);
app.use(router);
app.use(authStore);
app.use(imagesStore);
app.use(vuetify);
app.mount('#app');
