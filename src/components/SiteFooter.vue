<template>
  <footer class="pie">
    <VolverCatalogo />
    <p>© PWebDev 2026 · Todos los derechos reservados</p>
  </footer>
</template>

<script>
import VolverCatalogo from "@/components/VolverCatalogo.vue";

export default {
  name: "SiteFooter",
  components: { VolverCatalogo },
};
</script>

<style scoped>
.pie {
  padding: 1.35rem 4vw;
  background: #0c0c0c;
  color: #f6f1ea;
  text-align: center;
}

.pie :deep(.volver) {
  margin-bottom: 0.75rem;
  color: #f6f1ea;
}

.pie :deep(.volver:hover),
.pie :deep(.volver:focus-visible) {
  color: #e4d2b0;
}

.pie p {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 400;
  letter-spacing: 0.08em;
}
</style>
