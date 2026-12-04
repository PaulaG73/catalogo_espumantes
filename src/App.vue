<template>
  <VolverCatalogo variante="fijo" />
  <router-view />
  <SiteFooter />
</template>

<script>
import SiteFooter from "@/components/SiteFooter.vue";
import VolverCatalogo from "@/components/VolverCatalogo.vue";

export default {
  name: "App",
  components: {
    SiteFooter,
    VolverCatalogo,
  },
};
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #f3eee7;
  color: #1a1214;
  font-family: "Outfit", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
</style>
