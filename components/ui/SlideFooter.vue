<script setup lang="ts">
import {useNav} from '@slidev/client'
const {currentPage,total}=useNav()
</script>
<template><footer class="slide-footer"><span>PYTHON <span class="footer-divider">/</span> FROM ZERO TO CODE</span><span>{{String(currentPage).padStart(2,'0')}} <span class="footer-divider">/</span> {{total}}</span></footer></template>
