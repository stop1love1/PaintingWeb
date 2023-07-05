<script>
import { VOverlay, VCard } from 'vuetify/components'
import { library } from '@fortawesome/fontawesome-svg-core';
import { faExpand, } from '@fortawesome/free-solid-svg-icons';

library.add(faExpand)

export default {
    name: 'ImageZoom',
    props: {
        src: {
            type: String,
            required: true
        },
        id: {
            type: String,
            required: true
        },
        alt: {
            type: String,
        },
    },
    components: {
        VOverlay, VCard
    },
    methods: {
        handleZoomImage() {
            this.currentImage = document.getElementById(this.id).src
        },
    }
}
</script>
<template>
    <article class="image-zoom">
        <img :src="src" :id="id" :alt="alt" draggable="false" />
        <button type="button" class="zoom-btn" @click="handleZoomImage()"><font-awesome-icon :icon="['fas', 'expand']" />
            <v-overlay activator="parent" location="top center" origin="top center" location-strategy="connected"
                scroll-strategy="reposition"> <v-card class="pa-2">
                    <img :src="src" :alt="alt" style="width: 100%;height: auto;" draggable="false" />
                </v-card>
            </v-overlay>
        </button>
    </article>
</template>

<style lang="scss" scoped>
.image-zoom {
    position: relative;
    border-radius: inherit;
    display: inherit;
    transition: var(--transition-linear);

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-top-left-radius: var(--border-radius-3);
        border-bottom-left-radius: var(--border-radius-3);
        transition: inherit;
    }

    .zoom-btn {
        position: absolute;
        bottom: 5%;
        right: 5%;
        font-size: 1.6rem;
        width: 30px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--black);
        background-color: #dddddd;
        border-radius: 50%;
        transition: var(--transition-ease);

        &:hover {
            background-color: var(--white);
        }
    }

}

@media (max-width: 769px) {
    .image-zoom {
        img {
            border-top-left-radius: var(--border-radius-3);
            border-top-right-radius: var(--border-radius-3);
            border-bottom-left-radius: 0;
        }
    }
}
</style>
      