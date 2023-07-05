<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { } from '@fortawesome/free-solid-svg-icons';
import { VAvatar, VBtn, VDivider, VContainer, VMenu, VRow, VCard, VCardText } from 'vuetify/components';
import './User.scss'

library.add();

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'User',
    components: {
        VAvatar, VBtn, VDivider, VContainer, VMenu, VRow, VCard, VCardText
    },
    directives: {

    },
    data: () => ({
        user: {
            initials: 'JD',
            fullName: 'John Doe',
            email: 'john.doe@doe.com',
        },
    }),
    methods: {

    }
};
</script>
<template>
    <v-container fluid >
        <v-row justify="center">
            <v-menu rounded>
                <template v-slot:activator="{ props }">
                    <v-btn icon v-bind="props">
                        <v-avatar color="brown" size="large">
                            <span class="text-h5">{{ user.initials }}</span>
                        </v-avatar>
                    </v-btn>
                </template>
                <v-card class="p-4">
                    <v-card-text>
                        <div class="mx-auto text-center">
                            <v-avatar color="brown" class="mt-1">
                                <span class="text-h5">{{ user.initials }}</span>
                            </v-avatar>
                            <h3 class="mt-1 text-h4">{{ user.fullName }}</h3>
                            <p class="text-h5 mt-2">
                                {{ user.email }}
                            </p>
                            <v-divider class="my-3"></v-divider>
                            <v-btn rounded variant="text">
                                View Profile
                            </v-btn>
                            <v-divider class="my-3"></v-divider>
                            <v-btn rounded variant="text">
                               Log out
                            </v-btn>
                        </div>
                    </v-card-text>
                </v-card>
            </v-menu>
        </v-row>
    </v-container>
</template>