<template>
  <button
    class="pide"
    type="button"
    aria-haspopup="dialog"
    :aria-expanded="abierta"
    @click="abrir"
  >
    Calcula el valor de tu pedido
  </button>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "PideCaja",
  computed: {
    ...mapState("caja", ["abierta"]),
  },
  methods: {
    abrir() {
      this.$store.commit("caja/abrir");
    },
  },
};
</script>

<style scoped>
.pide {
  display: inline-flex;
  align-items: center;
  padding: 0.55rem 0.9rem;
  border: 1px solid rgba(228, 210, 176, 0.45);
  border-radius: 999px;
  background: #141012;
  color: #e4d2b0;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.pide:hover,
.pide:focus-visible {
  border-color: #e4d2b0;
  outline: none;
}
</style>
