<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { VAvatar, VBtn, VDivider, VContainer, VMenu, VRow, VCard, VCardText } from 'vuetify/components';
import { publicRoutes } from '@/configs/routes';
import { mapMutations, mapState } from 'vuex';
import { getInitials } from '@/utils/helpers';
import { logout } from '@/api/functions/users';
import './User.scss'

library.add();

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'User',
    components: {
        VAvatar, VBtn, VDivider, VContainer, VMenu, VRow, VCard, VCardText
    },
    computed: {
        ...mapState(['user']),
        publicRoutes() {
            return publicRoutes
        },
        getInitials() {
            return getInitials(this.user.name)
        }
    },
    methods: {
        ...mapMutations(['setUser']),
        logout() {
            logout();
            this.setUser(null);
            this.$router.push(`${this.publicRoutes.home.path}/@${this.user.id}`);
            this.$toast.info('Logged out!');
        },
        viewProfile() {
            this.$router.push(`/@${this.user.id}`)
        }
    }
};
</script>
<template>
    <v-container fluid>
        <v-row justify="center">
            <v-menu rounded>
                <template v-slot:activator="{ props }">
                    <v-btn icon v-bind="props">
                        <v-avatar color="brown" size="large">
                            <span class="text-h5">{{ getInitials }}</span>
                        </v-avatar>
                    </v-btn>
                </template>
                <v-card class="p-4">
                    <v-card-text>
                        <div class="mx-auto text-center">
                            <v-avatar color="brown" class="mt-1">
                                <span class="text-h5">{{ getInitials }}</span>
                            </v-avatar>
                            <h3 class="mt-1 text-h4">{{ user.name }}</h3>
                            <p class="text-h5 mt-2">
                                {{ user.email }}
                            </p>
                            <v-divider class="my-3"></v-divider>
                            <v-btn rounded variant="text" @click="viewProfile">
                                View Profile
                            </v-btn>
                            <v-divider class="my-3"></v-divider>
                            <v-btn rounded variant="text" @click="logout">
                                Log out
                            </v-btn>
                        </div>
                    </v-card-text>
                </v-card>
            </v-menu>
        </v-row>
    </v-container>
</template>