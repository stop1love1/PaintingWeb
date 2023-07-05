<script>
import { VParallax } from 'vuetify/components'
import R from '@/assets/images'
import './About.scss'
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'About',
  component: {
    VParallax
  },
  data() {
    return {

    }
  },
  computed: {
    R() {
      return R
    }
  }
}
</script>
<template>
  <main class="about">
    <section class="magic">
      <h1>The Magic of <br /> the internet</h1>
    </section>
    <section class="community">
      <div class="container wrapper">
        <article class="left">
          <h2>Community <br /> powered</h2>
          <p>Painting is the easiest way to discover and enjoy the magic of the Internet. It’s where you’ll find the
            funniest, most informative and inspiring images, memes, GIFs, and visual stories served up in an endless
            stream of
            bite-sized fun. Powered by a passionate community of people from all around the world, anyone can join to
            share
            cool stuff and vote the best to the top.
          </p>
          <p> You’ll always find something on Imgur to make you smile and brighten your day.</p>
        </article>
        <article class="right"><img :src="R.pastedImage" alt=""></article>
      </div>
    </section>
    <section class="net-position">
      <div class="container">
        <img :src="R.netPositionGif" alt="" />
        <p>In the age of fake news and humble brags, wouldn’t it be great if online platforms left you
          feeling better than
          before you arrived? We partnered with Ypulse, a youth culture research firm, to better understand the changing
          social media and entertainment landscape.</p>
      </div>
    </section>

  </main>
</template>
    