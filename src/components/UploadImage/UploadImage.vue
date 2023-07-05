<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faUpload } from '@fortawesome/free-solid-svg-icons';
import R from '@/assets/images';
import { isValidImageUrl, isValidImageFile } from '@/utils/helpers'
import ImageZoom from '@/components/ImageZoom';
import './UploadImage.scss'
library.add(faUpload);

export default {
    name: 'UploadImage',
    props: {
        onEvent: {
            type: Function,
            required: true
        },
        currentImage: {
            type: String,
        },
    },
    data() {
        return {
            showFileInput: false,
            selectedImage: null,
            invalidFormat: false
        }
    },

    components: {
        ImageZoom
    },
    computed: {
        R() {
            return R
        }
    },
    watch: {
        currentImage(newImage) {
            this.selectedImage = newImage;

        },
    },
    methods: {
        openFileExplorer() {
            this.$nextTick(() => {
                this.$refs.fileInput.click();
            });
        },
        handleOpenFile() {
            this.showFileInput = true;
            this.openFileExplorer();
        },
        handleImageFile(file) {
            if (isValidImageFile(file)) {
                const reader = new FileReader();

                reader.onload = () => {
                    this.selectedImage = reader.result;
                    this.onEvent(reader.result);
                };

                reader.readAsDataURL(file);
                this.invalidFormat = false
            } else {
                this.invalidFormat = true;
                this.selectedImage = null;
                this.onEvent(null);
            }
        },
        handleFileUpload(event) {
            let file;
            if (event.type === 'change') {
                file = event.target.files[0];
            } else if (event.type === 'drop') {
                event.preventDefault();
                file = event.dataTransfer.files[0];
            }
            this.handleImageFile(file);
            this.showFileInput = false;
        },
        async handlePaste(event) {
            document.getElementById('upload-image').click();
            const items = (event.clipboardData || event.originalEvent.clipboardData).items;
            let imageFile = null;
            let imageURL = null;

            for (let i = 0; i < items.length; i++) {
                const item = items[i];
                if (item.type.indexOf('image') === 0) {
                    imageFile = item.getAsFile();
                    break;
                } else if (item.type === 'text/plain') {
                    imageURL = await new Promise((resolve) => {
                        item.getAsString((url) => resolve(url));
                    });
                    break;
                }
            }

            if (isValidImageFile(imageFile)) {
                this.handleImageFile(imageFile);
            } else if (isValidImageUrl(imageURL)) {
                this.selectedImage = imageURL;
                this.onEvent(imageURL);
                this.invalidFormat = false;
            } else {
                this.onEvent(null);
                this.invalidFormat = true;
            }
        }
    }
}
</script>
<template>
    <section id="upload-image" class="upload-image" @dragover.prevent @drop="handleFileUpload" @paste="handlePaste">
        <div class="card">
            <div class="card-body" id="card-body">
                <span class="upload-icon"><font-awesome-icon :icon="['fas', 'upload']" /></span>
                <label class="upload-btn" @click="handleOpenFile()">
                    <font-awesome-icon :icon="['fas', 'upload']" />
                    Upload Image
                </label>
                <p>or drop a file</p>
                <input v-if="showFileInput" type="file" ref="fileInput" accept=".jpg,.jpeg,.png,.gif,.svg, .ico"
                    @change="handleFileUpload" />
            </div>
            <div class="card-footer">
                <p>Paste image or URL <span class="keyboard">ctrl</span> + <span class="keyboard">v</span></p>
            </div>
            <div v-if="invalidFormat" class="error-message">
                Invalid file format. Please upload an image in JPG, JPEG, PNG, SVG, ICO, or GIF format.
            </div>
        </div>
        <ImageZoom v-if="selectedImage" :src="selectedImage" id="image-shown" alt="" />
    </section>
</template>
