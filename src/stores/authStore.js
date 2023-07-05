import { createStore } from 'vuex';

const authStore = createStore({
    state: {
        user: null,
        isAuthenticated: false,
    },
    mutations: {
        setUser(state, user) {
            state.user = user;
        },
        setAuthenticated(state, isAuthenticated) {
            state.isAuthenticated = isAuthenticated;
        },
    },
    actions: {
        login({ commit }, user) {
            commit('setUser', user);
            commit('setAuthenticated', true);
        },
        logout({ commit }) {
            commit('setUser', null);
            commit('setAuthenticated', false);
        },
    },
    getters: {
        getUser: (state) => state.user,
        isAuthenticated: (state) => state.isAuthenticated,
    },
});
export default authStore;
