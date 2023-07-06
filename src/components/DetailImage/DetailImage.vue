<script>
import { RouterLink } from 'vue-router';
import { VOverlay, VCard } from 'vuetify/components'
import { library } from '@fortawesome/fontawesome-svg-core';
import { faDownload, faHeart, faCopy, faCode, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular, faClock } from '@fortawesome/free-regular-svg-icons';
import ImageZoom from '@/components/ImageZoom/';
import GetCode from './GetCode'
import R from '@/assets/images'

library.add(faDownload, faHeart, faHeartRegular, faCheck, faCopy, faCode, faClock)

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'Detail',
    props: {
        image: String,
        title: String,
        description: String,
        time: String,
        tag: String,
        email: String,
        to: String,
        favourites: {
            type: Number,
            default: 0
        },
        isLiked: {
            type: Boolean,
            default: false
        },
        interactive: {
            type: Boolean,
            default: true
        }
    },
    components: {
        // eslint-disable-next-line vue/no-reserved-component-names
        RouterLink, ImageZoom, VOverlay, VCard, GetCode
    },
    computed: {
        R() {
            return R;
        }
    },
    methods: {
        handleDowload() {
            const link = document.createElement('a');
            const src = document.getElementById('image-detail').src
            link.href = src;
            const urlParts = src.split('/');
            link.download = urlParts[urlParts.length - 1];
            link.target = '_blank';
            link.click();
        },
        handleCopyImage() {
            const src = document.getElementById('image-detail').src;
            navigator.clipboard.writeText(src);
        }
    }
}
</script>
<template>
    <section id="detailImage" class="wrapper" :class="!interactive && 'disable'">
        <ImageZoom id="image-detail" :src="image" alt="" />
        <article class="content">
            <div class="head">
                <div class="left">
                    <button type="button"><font-awesome-icon :icon="['fas', 'code']" />
                        <v-overlay v-if="interactive" activator="parent" location="bottom center"
                            location-strategy="connected" scroll-strategy="block"> <v-card class="pa-2">
                                <GetCode :image="image" />
                            </v-card></v-overlay>
                    </button>
                    <button type="button" @click="handleDowload()" :disabled="!interactive"><font-awesome-icon
                            :icon="['fas', 'download']" /></button>
                    <button type="button" @click="handleCopyImage()" :disabled="!interactive"><font-awesome-icon
                            :icon="['fas', 'copy']" /></button>
                </div>
                <div class="right">
                    <button type="button" class="save-btn">Save</button>
                </div>
            </div>
            <div class="body">
                <h2 class="title">{{ title }}</h2>
                <p class="time"><font-awesome-icon :icon="['far', 'clock']" /> Updated at {{ time }}</p>
                <p class="category"><span>{{ tag }}</span> <font-awesome-icon :icon="['fas', 'check']" /></p>
                <div class="desc">
                    <h4>Description</h4>
                    <p v-html="description"></p>
                </div>
            </div>
            <div class="foot">
                <RouterLink :to="interactive ? to : '#'" class="email" :title="email">{{ email }}</RouterLink>
                <div class="favourites">
                    <span>{{ favourites }}</span>
                    <button type="button" class="heart-btn" v-if="interactive"> <font-awesome-icon
                            :icon="[isLiked ? 'fas' : 'far', 'heart']" /></button>
                    <button type="button" class="heart-btn" v-if="!interactive"> <font-awesome-icon
                            :icon="['far', 'heart']" /></button>
                </div>
            </div>
        </article>
    </section>
</template>

<style lang="scss" scoped>
.wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background-color: var(--white);
    border-radius: var(--border-radius-3);
    box-shadow: 1px 1px 5px #ddd;

    .disable {
        -ms-user-select: none;
        -webkit-user-select: none;
        user-select: none;
        pointer-events: none;
    }

    .content {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 20px;
        position: relative;

        .head {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .left,
            .right {
                display: flex;
                align-items: center;
                gap: 20px;
            }

            .left {
                button {
                    width: 32px;
                    height: 32px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 50%;
                    background-color: var(--white);
                    transition: var(--transition-linear);

                    &:hover {
                        background-color: var(--black);
                        color: var(--white);
                    }
                }
            }

            .right {
                .save-btn {
                    color: var(--white);
                    background-color: rgb(202, 5, 5);
                    padding: 10px;
                    border-radius: var(--border-radius-3);
                    font-size: 1.4rem;
                    opacity: 0.9;
                    transition: var(--transition-linear);

                    &:hover {
                        opacity: 1;
                    }
                }
            }
        }

        .body {
            display: flex;
            flex-direction: column;
            gap: 15px;
            flex: 1;

            .title {
                font-size: 2.4rem;
                line-height: 3rem;
                text-transform: capitalize;
                font-weight: 600;
            }

            .time {
                color: #858181;
                font-size: 1.4rem;
            }

            .category {
                display: flex;
                gap: 10px;
                align-items: center;

                svg {
                    background-color: #0074e8;
                    color: var(--white);
                    border-radius: 50%;
                    width: 10px;
                    height: 10px;
                    padding: 4px;
                }
            }

            .desc {
                flex: 1;

                h4 {
                    font-weight: 500;
                    padding: 10px 0;
                }

                p {
                    font-size: 1.4rem;
                    line-height: 2.2rem;
                }
            }
        }

        .foot {
            display: flex;
            align-items: center;
            justify-content: space-between;

            .favourites {
                display: flex;
                align-items: center;
                gap: 10px;

                span {
                    padding-top: 3px;
                }
            }

            button {
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #ddd;
                width: 30px;
                height: 30px;
                border-radius: 50%;
                transition: var(--transition-linear);

                &:hover {
                    background-color: var(--white);
                }
            }

            &:hover {
                background-color: var(--white);
            }

            .email {
                background-color: #ddd;
                border-radius: var(--border-radius-2);
                padding: 5px 10px;
                font-size: 1.2rem;
                text-overflow: ellipsis;
                overflow: hidden;

                &:hover {
                    background-color: var(--white);
                }
            }

            .heart-btn:hover {
                color: red;
            }

        }
    }
}

@media (max-width: 769px) {
    .wrapper {
        grid-template-columns: 1fr;
    }
}

@media (max-width:400px) {
    .wrapper {
        .content {
            .foot {
                .email {
                    max-width: 180px;
                }
            }
        }
    }
}
</style>