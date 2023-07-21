<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import { getTags } from '@/api/functions/images';
import R from '@/assets/images';

export default {
    name: 'ExproreTags',
    data() {
        return {
            currentImage: R.image3,
            isActiveTag: 0,
            tags: [],
        };
    },
    props: {
        title: {
            type: String,
            required: true
        },
        onSendTag: {
            type: Function,
        }
    },
    components: {
        Swiper,
        SwiperSlide
    },
    async created() {
        const tags = await getTags();
        this.tags = tags;
    },
    computed: {
        R() {
            return R;
        }
    },
    methods: {
        handleSetBackgroundImage(event) {
            const imgElement = event.currentTarget.querySelector('img');
            this.currentImage = imgElement.src;
            let index = parseInt(imgElement.getAttribute('data-index'));
            this.isActiveTag = index;
            this.onSendTag(event);
        }
    }
};
</script>

<template>
    <section class="exprore-tags" :style="{ backgroundImage: `url(${currentImage})` }">
        <h2>{{ title }}</h2>
        <h3>Explore Tags</h3>
        <Swiper class="tags" :slidesPerView="'auto'" :spaceBetween="30">
            <SwiperSlide
                v-for="(image, index) in [R.image1, R.image2, R.image3, R.image1, R.image2, R.image3, R.image1, R.image2, R.image3]"
                :key="index">
                <div class="tag" :class="{ active: isActiveTag === index }" @click="handleSetBackgroundImage">
                    <img :data-index="index" :src="image" alt="" />
                    <div class="content" :style="{ backgroundColor: `rgb(99, 56, 117)` }">
                        <h4 class="tag-name">Funny</h4>
                        <p class="total-posts">2.618.457 Posts</p>
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>
    </section>
</template>

<style lang="scss" scoped>
@import './ExproreTags.scss';
</style>