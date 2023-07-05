<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faLocationDot, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faTwitter, faGithub } from '@fortawesome/free-brands-svg-icons';
import R from '@/assets/images'
import './Footer.scss';

library.add(faLocationDot, faEnvelope, faPhone, faFacebook, faInstagram, faTwitter, faGithub);

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'FooterComponent',
    data() {
        return {

        }
    },
    computed: {
        R() {
            return R
        },
    }
}
</script>
<template>
    <footer class="footer">
        <section class="container footer__wrapper">
            <article class="footer__content">
                <h3 class="footer__logo"><img :src="R.logo" alt="" width="30" height="30"> Painting Web</h3>
                <p>OurStudio is a digital agency UI / UX Design and Website Development located in Ohio, United States of
                    America</p>
            </article>
            <article class="footer__content">
                <h3>Get in touch</h3>
                <ul>
                    <li><span><font-awesome-icon :icon="['fas', 'location-dot']" /> 254 Hoang Quoc Viet, Co Nhue 1, Bac Tu
                            Liem, Ha
                            Noi</span></li>
                    <li><span><font-awesome-icon :icon="['fas', 'envelope']" /></span> + 256 879 123</li>
                    <li><span><font-awesome-icon :icon="['fas', 'phone']" /></span> supportpaiting@gmail.com</li>
                </ul>
            </article>
            <article class="footer__content">
                <h3>Socials</h3>
                <ul class="socials">
                    <li><a href="#"><font-awesome-icon :icon="['fab', 'github']" /></a></li>
                    <li><a href="#"><font-awesome-icon :icon="['fab', 'facebook']" /></a></li>
                    <li><a href="#"><font-awesome-icon :icon="['fab', 'instagram']" /></a></li>
                    <li><a href="#"><font-awesome-icon :icon="['fab', 'twitter']" /></a></li>
                </ul>
                <p> With the criterion of giving customers absolute satisfaction, we are constantly innovating, updating the
                    latest design and technology trends, helping customers have great experiences.</p>
            </article>
            <article class="footer__content">
                <h3>Join a Newsletter</h3>
                <form action="#" class="newsletter">
                    <label for="email">Your email</label>
                    <input type="email" id="email" name="email" placeholder="Enter your email" />
                    <button type="submit" class="btn">Subscribe</button>
                </form>
            </article>
        </section>
        <div class="footer__copyright">
            <p> Copyright &copy; 2023 All rights reserved</p>
        </div>
    </footer>
</template>
      
