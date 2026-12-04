<template>
  <a class="volver" :class="variante" href="https://catalogovinologa.netlify.app">
    Ir al catálogo Vinóloga 2026
  </a>
</template>

<script>
export default {
  name: "VolverCatalogo",
  props: {
    variante: {
      type: String,
      default: "texto",
    },
  },
};
</script>

<style scoped>
.volver {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #f6f1ea;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
}

.volver:hover,
.volver:focus-visible {
  color: #e4d2b0;
  outline: none;
}

.fijo {
  position: sticky;
  top: 0;
  z-index: 40;
  justify-content: flex-end;
  width: 100%;
  padding: 0.7rem 4vw;
  padding-top: max(0.7rem, env(safe-area-inset-top));
  border-bottom: 1px solid rgba(246, 241, 234, 0.14);
  background: #141012;
}

.fijo:hover,
.fijo:focus-visible {
  background: #1c1618;
  color: #e4d2b0;
}

.texto {
  color: #6e2433;
}

.texto:hover,
.texto:focus-visible {
  color: #3d121c;
}

</style>
