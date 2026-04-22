<script setup="ts">

import {useFetch} from '@vueuse/core'
import {ref, computed, watch} from 'vue'

</script>

<template>
    <div class="landing-page">
        <h1>Welcome to VM Beauty</h1>
        <p>Your one-stop solution for all your beauty needs.</p>
        <button @click="$router.push('/products')">Explore Products</button>
    </div>

    


</template>

<style>
.landing-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    text-align: center;
}

.landing-page h1 {
    font-size: 3em;
    margin-bottom: 0.5em;
}

.landing-page p {
    font-size: 1.5em;
    margin-bottom: 1em;
}

.landing-page button {
    padding: 0.75em 1.5em;
    font-size: 1.2em;
    color: #fff;
    background-color: #ff4081;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}
</style>