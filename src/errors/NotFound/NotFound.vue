<script>
import { RouterLink } from 'vue-router';
import { publicRoutes } from '@/configs/routes'
import R from '@/assets/images'
export default {
    name: 'NotFound',
    components: {
        RouterLink
    },
    computed: {
        R() {
            return R
        },
        publicRoutes() {
            return publicRoutes
        }
    }
}
</script>

<template>
    <main class="not-found text-center pb-10">
        <img :src="R.cryingCowbowEmoji" width="300" alt="Not Found" />
        <h2 class="text-h4 text-sm-h3 mb-4">404 - PAGE NOT FOUND</h2>
        <p>Oops! The page you are looking for might have been removed had its name changed or is temporarily unavailable.
        </p>
        <router-link :to="publicRoutes.home.path" class="btn mt-4 text-white mx-auto" style="max-width: 200px;">Go back
            home</router-link>
    </main>
</template>