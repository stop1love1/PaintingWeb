<script setup>
import { RouterView } from 'vue-router'
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import Loading from './components/Loading';
import '@/styles/global.scss'
</script>

<template>
  <Suspense>
    <template #default>
      <div>
        <Header />
        <RouterView />
        <Footer />
      </div>
    </template>
    <template #fallback>
      <Loading />
    </template>
  </Suspense>
</template>
