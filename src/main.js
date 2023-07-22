import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import stores from './stores';
import vuetify from '@/plugins/vuetify';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import ToastPlugin from 'vue-toast-notification';
// Import one of the available themes
//import 'vue-toast-notification/dist/theme-default.css';
import 'vue-toast-notification/dist/theme-bootstrap.css';
const app = createApp(App);

app.component('font-awesome-icon', FontAwesomeIcon);
app.use(router);
app.use(stores);
app.use(ToastPlugin);
app.use(vuetify);
app.mount('#app');
