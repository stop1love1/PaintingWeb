<script>
import { library } from '@fortawesome/fontawesome-svg-core';
import { faClipboard } from '@fortawesome/free-regular-svg-icons';
import './GetCode.scss'

library.add(faClipboard);

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: 'GetCode',
    props: {
        image: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            width: 236,
            height: 454,
            isActive: 'small'
        }
    },
    methods: {
        handleSize(isActive, width, height) {
            this.width = width;
            this.height = height;
            this.isActive = isActive;
            document.getElementById('copy-msg').innerText = 'Copy to clipboard';
        },
        handleCopy() {
            const code = document.getElementById('code');
            const range = document.createRange();
            range.selectNode(code);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            document.execCommand('copy');
            window.getSelection().removeAllRanges();
            document.getElementById('copy-msg').innerText = 'Copied!';
        }
    }
}
</script>
<template>
    <div class="GetCode">
        <h3>Get embed code</h3>
        <div class="tabs">
            <button type="button" :class="{ active: isActive === 'small' }"
                @click="handleSize('small', 236, 454)">Small</button>
            <button type="button" :class="{ active: isActive === 'medium' }"
                @click="handleSize('medium', 345, 618)">Medium</button>
            <button type="button" :class="{ active: isActive === 'large' }"
                @click="handleSize('large', 450, 775)">Large</button>
            <button type="button" :class="{ active: isActive === 'extra' }" @click="handleSize('extra', 600, 1000)">Extra
                Large</button>
        </div>
        <div class="code">
            <code
                id="code">{{ `<iframe src=\"${image}\" height=\"${height}\" width=\"${width}\" frameborder="0" scrolling="no" ></iframe>` }}</code>
        </div>
        <button type="button"  class="copy-btn" @click="handleCopy()"><font-awesome-icon
                :icon="['far', 'clipboard']" /> <span id="copy-msg">Copy to clipboard</span></button>
    </div>
</template>
      