import { createStore } from 'vuex';
import localStorageService, { USER } from '@/services/localStorageService';
const stores = createStore({
    state: {
        user: JSON.parse(localStorageService.getItem(USER)) || null,
    },
    mutations: {
        setUser(state, user) {
            state.user = user;
        },
    },
    actions: {},
    getters: {
        getUser: (state) => state.user,
    },
});
export default stores;
