import { createStore } from 'vuex';
import {} from '../api/functions/images'

const imagesStore = createStore({
    state: {
        initials: [],
    },
    mutations: {
        setImages(state, images) {
            state.initials = images;
        },
    },
    actions: {
        setImages({ commit }, images) {
            commit('setImages', images);
        },
    },
    getters: {
        getImages: (state) => state.initials,
    },
});
export default imagesStore;
