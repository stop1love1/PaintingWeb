<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faPenToSquare } from '@fortawesome/free-regular-svg-icons';
import editorConfig from '@/configs/ckeditor';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import CKEditor from '@ckeditor/ckeditor5-vue';
import { getInitials } from '@/utils/helpers'
import R from '@/assets/images'
import Image from '@/components/Image'

library.add(faPenToSquare);

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'Profile',
    data() {
        return {
            editor: ClassicEditor,
            content: '',
            activeTab: 'posts',
            allowEditName: false,
            allowEditBio: false,
            inittials: '',
            name: 'Long Đỗ',
            bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.',
        }
    },
    created() {
        this.inittials = getInitials(this.name);
        this.content = this.bio;
    },
    components: {
        // eslint-disable-next-line vue/no-reserved-component-names
        Image, ckeditor: CKEditor.component
    },
    computed: {
        R() {
            return R
        },
        editorConfig() {
            return {
                ...editorConfig
            };
        },
    },
    beforeUnmount() {
        this.handleUpdateProfile();
    },
    methods: {
        handleEditName() {
            this.allowEditName = true;
            this.$nextTick(() => {
                const name = this.$refs.name;
                const nameLength = name.innerText.length;
                const selection = window.getSelection();
                selection.removeAllRanges();
                const range = document.createRange();
                range.selectNodeContents(name);
                range.setStart(name.firstChild, nameLength);
                range.setEnd(name.firstChild, nameLength);
                selection.addRange(range);
                name.focus();
            });
        },
        handleBlurName() {
            this.inittials = getInitials(this.$refs.name.innerText);
        },
        handleEditBio() {
            this.allowEditBio = true;
        },
        handleUpdateProfile() {
            const name = this.$refs.name.innerText.trim();
            console.log(`data: name: ${name}, bio: ${this.bio}`);
        },
        handlePosts() {
            this.activeTab = 'posts';
        },
        handleFavourites() {
            this.activeTab = 'favourites';
        }
    }
};
</script>
          
<template>
    <main class="profile pb-10">
        <section class="information py-10">
            <div class="container d-flex align-center flex-wrap z-1 abs">
                <div class="avatar">
                    <p>{{ inittials }}</p>
                </div>
                <div class="ml-6">
                    <h3 class="text-h4" :contenteditable="allowEditName" @blur="handleBlurName()"><span ref="name">{{
                        name
                    }}</span><button type="button" class="edit-btn ml-4"
                            @click="handleEditName()"><font-awesome-icon :icon="['far', 'pen-to-square']" /></button></h3>
                    <div class="d-flex align-center mt-3 flex-wrap text-no-wrap">
                        <p>nlong2002f@gmail.com</p>
                        <p class="mx-4"> ⚔️ </p>
                        <p>0 Posts</p>
                    </div>
                </div>
            </div>
            <div class="tabs mt-10 text-capitalize">
                <button type="button" :class="activeTab === 'posts' && 'active'" @click="handlePosts()">Posts</button>
                <button type="button" :class="activeTab === 'favourites' && 'active'"
                    @click="handleFavourites()">Favourites</button>
            </div>
        </section>
        <section class="container">
            <div class="bio" v-if="!allowEditBio">
                <p class="text-white py-10">
                    <span v-html="bio"></span><button type="button" class="edit-btn ml-4"
                        @click="handleEditBio()"><font-awesome-icon :icon="['far', 'pen-to-square']" /></button>
                </p>
            </div>
            <div class="editor mt-10" v-if="allowEditBio">
                <ckeditor :editor="editor" v-model="content" :config="editorConfig"></ckeditor>
                <div class="controls d-flex align-center justify-space-between">
                    <button type="button" class="btn" @click="() => this.allowEditBio = false">Cancel</button>
                    <button type="button" class="btn"
                        @click="() => { this.allowEditBio = false; this.bio = this.content; }">Save</button>
                </div>
            </div>
        </section>
        <section class="images-list">
            <Image :src="R.image1" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image2" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image3" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image1" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image2" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image3" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image1" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image1" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image2" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image3" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image1" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image1" alt="" email="abc@gmail.com" to="/" />
            <Image :src="R.image2" alt="" email="abc@gmail.com" to="/" />
        </section>
    </main>
</template>

<style lang="scss" scoped>
@import './Profile.scss';
</style>
                  