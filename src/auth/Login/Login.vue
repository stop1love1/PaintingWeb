<script>
import { RouterLink } from 'vue-router';
import { privateRoutes, publicRoutes } from '@/configs/routes';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faFacebook, faGoogle, faGithub } from '@fortawesome/free-brands-svg-icons';
import { mapMutations } from 'vuex';
import { login } from '@/api/functions/users'
import R from '@/assets/images'
import './Login.scss'

library.add(faFacebook, faGithub, faGoogle)

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: "Login",
    components: { RouterLink },
    data() {
        return {
            email: '',
            password: '',
        };
    },
    computed: {
        R() {
            return R;
        },
        privateRoutes() {
            return privateRoutes;
        },
        publicRoutes() {
            return publicRoutes;
        }
    },
    methods: {
        ...mapMutations(['setUser']),
        async handleLogin() {
            const res = await login(this.email, this.password);
            if (!res) {
                this.$toast.error('Password is incorrect!');
                document.getElementById('password').focus();
            } else {
                this.setUser(res);
                this.$router.push(this.publicRoutes.home.path);
                this.$toast.success('Login successful');
            }
        }
    }
}
</script>
<template>
    <main class="login">
        <div class="container">
            <form @submit.prevent="handleLogin" class="login__form">
                <h3>Login to Painting</h3>
                <div class="row">
                    <label for="email">Email</label>
                    <input v-model="email" type="email" id="email" name="email" placeholder="Enter your email" required />
                </div>
                <div class="row">
                    <div class="row__password">
                        <label for="password">Password</label>
                        <RouterLink :to="privateRoutes.forgotPassword.path">Forgot password?</RouterLink>
                    </div>
                    <input v-model="password" type="password" id="password" name="password" placeholder="Your password"
                        required />
                </div>
                <button type="submit" class="login-btn btn">Login</button>
                <div class="row__register">
                    <p>Don't have an account? <RouterLink :to="privateRoutes.register.path">Create new account</RouterLink>
                    </p>
                </div>
                <p>_____Or_____</p>
                <div class="row__loginWith">
                    <a href="#"><font-awesome-icon :icon="['fab', 'facebook']" /></a>
                    <a href="#"><font-awesome-icon :icon="['fab', 'google']" /></a>
                    <a href="#"><font-awesome-icon :icon="['fab', 'github']" /></a>
                </div>
            </form>
        </div>
    </main>
</template>
      
