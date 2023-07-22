<script>
import { RouterLink } from 'vue-router'
import { mapState } from 'vuex'
import { library } from '@fortawesome/fontawesome-svg-core';
import { faMagnifyingGlass, faBars, faX, faArrowRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { publicRoutes, privateRoutes } from '@/configs/routes'
import User from '@/components/User'
import Search from '@/components/Search';
import R from '@/assets/images'
import './Header.scss'

library.add(faMagnifyingGlass, faBars, faX, faArrowRightToBracket);

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'HeaderComponent',
    components: {
        RouterLink,
        User,
        Search
    },
    data() {
        return {
            isMenuVisiable: false,
            menuSelected: publicRoutes.home.path,
        }
    },
    computed: {
        R() {
            return R
        },
        publicRoutes() {
            return publicRoutes
        },
        privateRoutes() {
            return privateRoutes
        },
        ...mapState(['user'])

    },
    methods: {
        showMenubar() {
            this.isMenuVisiable = true;
        },
        hideMenubar() {
            this.isMenuVisiable = false;
        },

    },
    watch: {
        '$route.path': {
            immediate: true,
            handler(newPath) {
                this.menuSelected = newPath;
            }
        }
    },

}
</script>

<template>
    <header class="Header">
        <nav class="Header__nav container">
            <div class="nav__logo">
                <RouterLink :to="publicRoutes.home.path">
                    <img :src="R.logo" alt="Logo Painting" width="50" height="50" />
                </RouterLink>
                <button type="button" class="toggle-btn" @click="showMenubar()">
                    <font-awesome-icon :icon="['fas', 'bars']" />
                </button>
            </div>
            <div class="nav__menu" :class="{ 'show-menu': isMenuVisiable }">
                <ul>
                    <RouterLink :to="publicRoutes.home.path" class="logo-mobile">
                        <img :src="R.logo" alt="Logo Painting" width="50" height="50" />
                    </RouterLink>
                    <button type="button" class="close-btn" @click="hideMenubar()"><font-awesome-icon
                            :icon="['fas', 'x']" /></button>
                    <li v-for="(item, index) in publicRoutes" :key="index">
                        <RouterLink :to="item.path" :class="{ active: menuSelected === item.path }">{{ item.name }}
                        </RouterLink>
                    </li>
                </ul>
            </div>
            <div class="nav__controls">
                <Search id="search" action="#" placeholder="Search" />
                <User v-if="user" />
                <RouterLink v-if="!user" :to="privateRoutes.login.path" class="login-link"><font-awesome-icon
                        :icon="['fas', 'arrow-right-to-bracket']" /> Login</RouterLink>
            </div>
        </nav>
    </header>
</template>
