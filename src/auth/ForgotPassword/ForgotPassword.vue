<script>
import { RouterLink } from 'vue-router';
import { privateRoutes } from '@/configs/routes';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import R from '@/assets/images'
import './ForgotPassword.scss'

library.add(faArrowLeft)

export default {
    name: "ForgotPassword",
    components: { RouterLink },
    data() {
        return {};
    },
    computed: {
        R() {
            return R;
        },
        privateRoutes() {
            return privateRoutes;
        }
    },
}
</script>
<template>
    <main class="forgot-password">
        <div class="container">
            <form action="#" class="form">
                <h3>Don't worry, we will help you</h3>
                <label for="email">Enter your email</label>
                <input type="email" name="email" id="email" placeholder="Enter your email here" required/>
                <button type="submit" class="btn">Get password</button>
                <RouterLink :to="privateRoutes.login.path"><font-awesome-icon :icon="['fas', 'arrow-left']" /> Back to login
                </RouterLink>
            </form>
        </div>
    </main>
</template>
      
