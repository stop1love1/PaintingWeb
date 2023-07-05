<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faUpload } from '@fortawesome/free-solid-svg-icons';
import UploadImage from '@/components/UploadImage';
import UploadForm from './Form.vue'

library.add(faUpload);

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'Upload',
    data() {
        return {
            currentImage: null,
            isUploading: true,
        }
    },
    components: {
        UploadImage, UploadForm
    },
    methods: {
        setCurrentImage(image) {
            this.currentImage = image
        },
        setIsUploading(status) {
            this.isUploading = status
        }
    },
}
</script>
<template>
    <main class="upload">
        <div class="container">
            <UploadImage v-if="isUploading" :onEvent="setCurrentImage" :currentImage="currentImage" />
            <UploadForm v-if="currentImage" :currentImage="currentImage" :onUploading="setIsUploading"
                :onEvent="setCurrentImage" />
        </div>
    </main>
</template>
      
<style lang="scss" scoped>
.upload {
    padding: 40px 0;
}
</style>