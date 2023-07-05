<script>
import { RouterLink } from 'vue-router'
import { library } from '@fortawesome/fontawesome-svg-core';
import { faDownload, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
// import R from '@/assets/images'

library.add(faDownload, faHeart, faHeartRegular);

export default {
    // eslint-disable-next-line vue/multi-word-component-names, vue/no-reserved-component-names
    name: 'Image',
    props: {
        src: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        to: {
            type: String,
            required: true
        },
        alt: {
            type: String,
        }
    },
    components: {
        RouterLink
    },
    methods: {
        handleDowload() {
            const link = document.createElement('a');
            link.href = this.src;
            const urlParts = this.src.split('/');
            link.download = urlParts[urlParts.length - 1];
            link.target = '_blank';
            link.click();
        },
    }
}
</script>
<template>
    <RouterLink :to="to" class="item">
        <img :src="src" :alt="alt" />
        <div class="overlay">
            <button type="button" class="save-btn">Save</button>
            <div class="info">
                <h3 class="email" :title="email">{{ email }}</h3>
                <div class="controls">
                    <button type="button" class="dowload-btn" @click="handleDowload()"><font-awesome-icon
                            :icon="['fas', 'download']" /></button>
                    <button type="button" class="heart-btn"><font-awesome-icon :icon="['far', 'heart']" /></button>
                </div>
            </div>
        </div>
    </RouterLink>
</template>
      