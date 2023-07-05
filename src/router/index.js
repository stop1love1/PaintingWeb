import { createRouter, createWebHistory } from 'vue-router';
import routes, { publicRoutes } from '@/configs/routes';
import authStore from '@/stores/authStore';
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior() {
        return { top: 0 };
    },
    routes,
});
router.beforeEach((to, from, next) => {
    // to and from are both route objects. must call `next`.
    // if the route requires auth and the user is not authenticated then redirect to home
    if (to.matched.some((record) => record.meta.requireAuth)) {
        if (!authStore.getters.isAuthenticated) {
            next({ path: publicRoutes.home.path });
            return;
        }
    }
    if (to.matched.length == 0) {
        next({ name: 'not-found' });
        return;
    }

    // if the route requires auth and the user is authenticated then continue to the route
    if (to.meta && to.meta.title) {
        document.title = to.meta.title + ' - ' + ' The Art Gallery: Where Creativity Comes to Life';
    }
    next();
});
export default router;
