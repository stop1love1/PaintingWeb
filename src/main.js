import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import stores from './stores';
import vuetify from '@/plugins/vuetify';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
const app = createApp(App);

app.component('font-awesome-icon', FontAwesomeIcon);
app.use(router);
app.use(stores);
app.use(vuetify);
app.mount('#app');
