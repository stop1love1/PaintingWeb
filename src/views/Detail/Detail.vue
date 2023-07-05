<script>
import Image from '@/components/Image'
import DetailImage from '@/components/DetailImage';
import R from '@/assets/images'

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'Detail',
    components: {
        // eslint-disable-next-line vue/no-reserved-component-names
        Image, DetailImage
    },
    computed: {
        R() {
            return R;
        }
    },
}
</script>
<template>
    <main class="detail">
        <div class="container">
            <DetailImage :image="R.image1" title="Metal Poster Dinosaur Astronaut Space"
                description="Dinosaur Astronaut In Space. Displate is a one-of-a-kind metal poster designed to capture your unique passions. Sturdy, magnet mounted, and durable – not to mention easy on the eyes! Dinosaur Astronaut In Space. Displate is a one-of-a-kind metal poster designed to your unique passions. Sturdy, magnet mounted, and durable – not to mention easy on the eyes!o mention easy on the eyes!"
                time="2023-06-30" tag="Displate - prints on metal" email="abc@example.com" to="/" />
        </div>
        <h3 class="other-similar">Other similar pins</h3>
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
.detail {
    padding: 40px 0;
}

.other-similar {
    display: block;
    text-align: center;
    font-size: 2.6rem;
    font-weight: 600;
    text-transform: capitalize;
    padding: 30px 0;
}

@media (max-width: 769px) {
    .other-similar {
        font-size: 2.2rem;
    }
}
</style>