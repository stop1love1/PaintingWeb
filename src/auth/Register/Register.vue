<script>
import { RouterLink } from 'vue-router';
import { privateRoutes } from '@/configs/routes';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faFacebook, faGoogle, faGithub } from '@fortawesome/free-brands-svg-icons';
import { register } from '@/api/functions/users';
import R from '@/assets/images'
library.add(faFacebook, faGithub, faGoogle)

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: "Register",
    components: { RouterLink },
    data() {
        return {
            name: '',
            email: '',
            password: '',
            repeatPassword: '',
        };
    },
    computed: {
        R() {
            return R;
        },
        privateRoutes() {
            return privateRoutes;
        },
    },
    methods: {
        async handleRegister() {
            if (this.password !== this.repeatPassword) {
                document.getElementById('repeat-password').focus();
                this.$toast.error('Password does not match!');
                return;
            }
            const res = await register(this.name, this.email, this.password);
            if (!res) {
                this.$toast.error('Email exists!');
                document.getElementById('email').focus();
            } else {
                this.$router.push(this.privateRoutes.login.path);
                this.$toast.success('Register successful!');
            }
        }
    }
}
</script>
<template>
    <main class="py-10">
        <div class="container">
            <form @submit.prevent="handleRegister" class="form">
                <h3>Register to Painting</h3>
                <div class="row">
                    <label for="name">Name</label>
                    <input v-model="name" type="text" id="name" name="name" placeholder="Name" required />
                </div>
                <div class="row">
                    <label for="email">Email</label>
                    <input v-model="email" type="email" id="email" name="email" placeholder="Email" required />
                </div>
                <div class="row">
                    <label for="password">Password</label>
                    <input v-model="password" type="password" id="password" name="password" placeholder="Your password"
                        required />
                </div>
                <div class="row">
                    <label for="repeat-password">Repeat password</label>
                    <input v-model="repeatPassword" type="password" id="repeat-password" name="repeat-password"
                        placeholder="Repeat your password" required />
                </div>
                <button type="submit" class="mt-5 btn">Register</button>
                <div class="row__register">
                    <p>Already have an account? <RouterLink :to="privateRoutes.login.path">Login</RouterLink>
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
      
<style lang="scss" scoped>
.form {
    margin: 0 auto;
    max-width: 320px;
    transition: var(--transition-linear);

    h3 {
        font-size: 2.4rem;
        text-align: center;
        line-height: 4rem;
        margin-bottom: 20px;
    }

    p {
        padding: 10px 0;
        text-align: center;
    }

    .row {
        display: flex;
        flex-direction: column;
        margin-bottom: 10px;

        label {
            padding: 10px 0;
        }

        input {
            font-size: 1.4rem;
            padding: 10px;
            border-radius: var(--border-radius-1);
            border: 1px solid #ddd;

            &::placeholder {
                text-transform: capitalize;
            }
        }

        &__register {
            margin-top: 20px;
            font-size: 1.4rem;

            a {
                color: var(--color-2);
            }
        }

        &__loginWith {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-top: 20px;
            font-size: 2rem;

            a {
                transition: var(--transition-linear);

                &:hover {
                    color: var(--color-2);
                }
            }
        }
    }
}
</style>