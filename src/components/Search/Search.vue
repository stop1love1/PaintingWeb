<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import classNames from 'classnames/bind';
import styles from './Search.module.scss';

library.add(faMagnifyingGlass)

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'Search',
    props: {
        action: {
            type: String,
            required: true
        },
        placeholder: {
            type: String,
        },
        id: {
            type: String,
            required: true
        },
    },
    computed: {
        cx() {
            return classNames.bind(styles);
        }
    },
    methods: {
        handleClearSearch() {
            var search = document.getElementById(this.id);
            search.value = '';
            search.focus();
        },
        handleChangeSearch(e) {
            let searchValue = e.target.value;
            if (searchValue.startsWith(' ')) {
                e.target.value = '';
            }
        }
    }
};
</script>
<template>
    <form :action="action" :class="cx('search-form')">
        <div :class="cx('search-input-wrapper')">
            <input type="text" :id="id" :name="id" @input="handleChangeSearch" :placeholder="placeholder" />
            <button type="button" :class="cx('clear-btn')" @click="handleClearSearch()">
                <!-- &#8280; -->
                &times;
            </button>
        </div>
        <button type="submit" :class="cx('submit-btn')">
            <font-awesome-icon :icon="['fas', 'magnifying-glass']" />
        </button>
    </form>
</template>
  

