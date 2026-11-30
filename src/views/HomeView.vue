<template>
  <main>
    <HeroSection />
    <NotasCompra />
    <WineCarousel />
  </main>
</template>

<script>
import HeroSection from "@/components/HeroSection.vue";
import NotasCompra from "@/components/NotasCompra.vue";
import WineCarousel from "@/components/WineCarousel.vue";

export default {
  name: "HomeView",
  components: {
    HeroSection,
    NotasCompra,
    WineCarousel,
  },
};
</script>
