<template>
  <TopBanner />
  <RouterView />
  <LoginModal />
  <DiscountPackageModal />
  <ChatBot />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import TopBanner from './components/layout/TopBanner.vue';
import LoginModal from './components/auth/LoginModal.vue';
import DiscountPackageModal from './components/auth/DiscountPackageModal.vue';
import ChatBot from './components/chat/ChatBot.vue';
</script>
