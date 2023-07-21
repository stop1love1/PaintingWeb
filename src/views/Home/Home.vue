<script>
import { RouterLink } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation, Scrollbar } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/scrollbar';
import { getImages } from '@/api/functions/images';
import { publicRoutes, } from '@/configs/routes'
import R from '@/assets/images'
import Image from '@/components/Image'
import videos from '@/assets/videos'
import './Home.scss'

export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Home',
  data() {
    return {
      images: [],
    }
  },
  async created() {
    const images = await getImages();
    this.images = images.results;
  },
  setup() {
    return {
      modules: [Navigation, Scrollbar],
    }
  },
  components: {
    // eslint-disable-next-line vue/no-reserved-component-names
    Swiper, SwiperSlide, RouterLink, Image
  },
  computed: {
    R() {
      return R
    },
    publicRoutes() {
      return publicRoutes
    },
    videos() {
      return videos;
    }
  },

}
</script>
<template>
  <main class="home">
    <section class="slideshow">
      <Swiper class="swiper" :scrollbar="{
        hide: true
      }" :navigation="true" :loop="true" :modules="modules">
        <SwiperSlide>
          <div class="slide">
            <video loop autoplay muted>
              <source :src="videos.introduce" type="video/mp4" />

            </video>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="slide">
            <img :src="R.slider" alt="">
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="slide">
            <img :src="R.image1" alt="">
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div class="slide">
            <img :src="R.slider" alt="">
          </div>
        </SwiperSlide>
      </Swiper>

    </section>
    <h2>Recently updated pictures</h2>
    <section class="images-list">
      <Image v-for="image in images" :key="image.id" :src="image.link" alt="" :email="image.author"
        :to="`/${image.id}`" />
    </section>
    <RouterLink :to="publicRoutes.pictures.path" class="show-more">Show more</RouterLink>
  </main>
</template>
