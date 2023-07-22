export const publicRoutes = {
    home: {
        path: '/',
        name: 'home',
        component: () => import('@/views/Home'),
    },
    about: {
        path: '/about',
        name: 'about',
        component: () => import('@/views/About'),
        meta: {
            title: 'About',
        },
    },
    pictures: {
        path: '/pictures',
        name: 'pictures',
        component: () => import('@/views/Pictures'),
        meta: {
            title: 'Pictures',
            requireAuth: true,
        },
    },
    upload: {
        path: '/upload',
        name: 'upload',
        component: () => import('@/views/Upload'),
        meta: {
            title: 'Upload pictures',
            requireAuth: true,
        },
    },
    contact: {
        path: '/contact',
        name: 'contact',
        component: () => import('@/views/Contact'),
        meta: {
            title: 'Contact',
        },
    },
};

export const privateRoutes = {
    detail: {
        path: '/detail/:id',
        name: 'detail',
        component: () => import('@/views/Detail'),
        meta: {
            title: 'Detail Picture',
            requireAuth: false,
        },
    },
    notFound: {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/errors/NotFound'),
        meta: {
            title: 'Not Found',
        },
    },
    login: {
        path: '/login',
        name: 'login',
        component: () => import('@/auth/Login'),
        meta: {
            title: 'Login',
        },
    },
    register: {
        path: '/register',
        name: 'register',
        component: () => import('@/auth/Register'),
        meta: {
            title: 'Register',
        },
    },
    forgotPassword: {
        path: '/forgot-password',
        name: 'Forgot Password',
        component: () => import('@/auth/ForgotPassword'),
        meta: {
            title: 'Forgot Password',
        },
    },
    profile: {
        path: '/@:username',
        name: 'profile',
        component: () => import('@/views/Profile'),
        meta: {
            title: 'My profile',
            requireAuth: false,
        },
    },
};

const routes = [...Object.values(publicRoutes), ...Object.values(privateRoutes)];

export default routes;
