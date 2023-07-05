<script>
import { VWindow, VWindowItem, VBtn, VCardActions, VSpacer, VCard, VCardTitle, VAvatar } from 'vuetify/components'
import editorConfig from '@/configs/ckeditor';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import CKEditor from '@ckeditor/ckeditor5-vue';
import ExproreTags from '@/components/ExproreTags';
import DetailImage from '@/components/DetailImage';
import { getCurrentDateTime, randomImage } from '@/utils/helpers';
import R, { imagesUploaded } from '@/assets/images'

export default {
    name: 'UploadForm',
    props: {
        currentImage: {
            type: String,
            required: true,
        },

        onEvent: {
            type: Function,
            required: true,
        },
        onUploading: {
            type: Function,
            required: true
        }
    },
    components: {
        ckeditor: CKEditor.component, VWindow, VWindowItem, VBtn, VCardActions, VSpacer, VCard, VCardTitle, VAvatar, ExproreTags, DetailImage
    },
    data() {
        return {
            editor: ClassicEditor,
            content: '',
            step: 1,
            currentTag: 0,
            title: '',
        };
    },
    mounted() {
        this.$refs.titleRef.focus();
    },
    computed: {
        editorConfig() {
            return {
                ...editorConfig
            };
        },
        currentTitle() {
            switch (this.step) {
                case 1:
                    return '😉 Enter a title for your image';
                case 2:
                    return '😃 Description'
                case 3:
                    return '😊 Select tags'
                case 4:
                    return '😎 Ready to upload';
                default:
                    return '🤗 Completed';
            }
        },
        R() {
            return R
        },
        randomImage() {
            return randomImage(imagesUploaded);
        }
    },
    methods: {
        handleTag(event) {
            this.currentTag = event.currentTarget
        },
        handleNext() {
            switch (this.step) {
                case 1:
                    var title = this.$refs.titleRef;
                    if (title.value.trim() === '') {
                        title.focus();
                    } else this.step++;
                    break;
                case 2:
                    if (this.content.trim() !== '') {
                        this.step++;
                    }
                    break;
                case 3:
                    this.step++;
                    break;
                default:
                    this.step++;
                    break;
            }
        },
        handleContinue() {
            this.onEvent(null);
            this.onUploading(true);
        },
        handleUpload() {
            this.step++;
            this.onUploading(false);
        },
        getCurrentDateTime() {
            return getCurrentDateTime()
        },
    }
};
</script>
<template>
    <section class="wrapper mt-10 form">
        <v-card>
            <v-card-title class="text-h5 font-weight-regular justify-space-between pt-3 px-3">
                <span class="pr-2">{{ currentTitle }}</span>
                <v-avatar color="primary" size="36">{{ step }}</v-avatar>
            </v-card-title>
            <v-window class="py-2" v-model="step">
                <v-window-item :value="1" class="px-5">
                    <textarea ref="titleRef" name="title" class="title" type="text" placeholder="Title your image"
                        :onChange="(e) => this.title = e.target.value"></textarea>
                </v-window-item>
                <v-window-item :value="2" class="px-5">
                    <ckeditor :editor="editor" v-model="content" :config="editorConfig"></ckeditor>
                </v-window-item>
                <v-window-item :value="3">
                    <exprore-tags title="Your thinking tags" :onSendTag="handleTag" />
                </v-window-item>
                <v-window-item :value="4" class="px-5">
                    <DetailImage :image="currentImage" :title="title" :description="content" :time="getCurrentDateTime()"
                        tag="Displate - prints on metal" email="abc@example.com" :interactive="false" />
                </v-window-item>
                <v-window-item :value="5" class="text-center">
                    <img :src="randomImage" width="200" alt="Happy you have uploaded an image" />
                    <p class="text-h5 mt-5 text-sm-h4">🤩 Happy you have uploaded an image!!!😘</p>
                </v-window-item>
            </v-window>
            <v-card-actions class="px-5">
                <p v-if="step === 5" class="text-h5">✨ Done!</p>
                <v-btn v-if="step > 1 && step !== 5" class=" text-h5" variant="tonal" @click="step--"> Back </v-btn>
                <v-spacer></v-spacer>
                <v-btn v-if="step < 5 && step !== 4" color="primary" variant="flat" @click="handleNext()">
                    Next
                </v-btn>
                <v-btn v-if="step == 4" class="upload-btn btn" @click="handleUpload()">Upload
                    Image</v-btn>
                <v-btn v-if="step === 5" class="text-h5 btn " variant="elevated" @click="handleContinue()">
                    Continue upload ↪
                </v-btn>
            </v-card-actions>
        </v-card>
    </section>
</template>

  
<style lang="scss" scoped>
.title {
    font-size: 2.6rem;
    line-height: 3rem;
    font-weight: 600;
    text-align: center;
    width: 100%;
    min-height: 50px;
    border-radius: var(--border-radius-1);

    &::placeholder {
        font-size: 2.2rem;
        font-weight: 500;
    }
}

.upload-btn {
    width: 140px;
    border-radius: var(--border-radius-2);
    padding: 10px 0;
    text-transform: capitalize;
    font-size: 1.4rem;
    letter-spacing: 0;
}

.btn {
    max-width: 180px;
}

@media (max-width: 576px) {
    .title {
        font-size: 2rem;
        line-height: 2.4rem;

        &::placeholder {
            font-size: 1.8rem;
        }
    }
}
</style>
  