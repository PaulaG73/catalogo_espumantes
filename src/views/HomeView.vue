<template>
  <main>
    <HeroSection />
    <WineCarousel />
  </main>
</template>

<script>
import HeroSection from "@/components/HeroSection.vue";
import WineCarousel from "@/components/WineCarousel.vue";

export default {
  name: "HomeView",
  components: {
    HeroSection,
    WineCarousel,
  },
};
</script>
