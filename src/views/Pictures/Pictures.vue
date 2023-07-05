<script>
import { privateRoutes, } from '@/configs/routes'
import { VPagination } from 'vuetify/components'
import { library } from '@fortawesome/fontawesome-svg-core';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import ExproreTags from '@/components/ExproreTags';
import Image from '@/components/Image'
import Search from '@/components/Search';
import R from '@/assets/images'
import './Pictures.scss'

library.add(faMagnifyingGlass)

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'Pictures',
    data() {
        return {
            page: 1
        }
    },
    components: {
        // eslint-disable-next-line vue/no-reserved-component-names
        Image, VPagination, Search, ExproreTags
    },
    computed: {
        R() {
            return R
        },
        privateRoutes() {
            return privateRoutes
        },
    }
};
</script>
<template>
    <main class="pictures">
        <ExproreTags title="Never be bored again." />
        <section class="filters">
            <div class="suggestion">
                <label for="suggestion">Uploader:</label>
                <Search id="suggestion" action="#" placeholder="Who are you looking for?" />
            </div>
            <div class="sort">
                <label for="sort">Sort by: </label>
                <select name="sort" id="sort">
                    <option value="popular">Popular</option>
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                    <option value="random">Random</option>
                </select>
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
        <div class="text-center mt-6 ">
            <v-pagination v-model="page" :length="4" rounded="circle"></v-pagination>
        </div>
    </main>
</template>
  

