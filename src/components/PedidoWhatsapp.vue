<template>
  <a class="pedido" :href="enlace" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.39 1.02-.39.12 0 .23 0 .33.01.3.01.45-.05.7.54.26.62.88 2.14.96 2.3.08.16.13.34.03.54-.1.21-.16.33-.31.51-.16.18-.33.4-.47.54-.16.15-.32.32-.14.62.18.3.81 1.33 1.73 2.16 1.19 1.06 2.19 1.39 2.5 1.55.31.15.49.13.67-.08.18-.21.78-.9.99-1.21.21-.31.42-.26.7-.15.28.1 1.79.84 2.1.99.3.16.5.23.58.36.07.13.07.76-.17 1.44z"
      />
    </svg>
    Haz tu pedido aquí
  </a>
</template>

<script>
const mensaje =
  "Hola Vinóloga, te escribo desde tu catálogo de espumantes, quisiera hacer un pedido.";

export default {
  name: "PedidoWhatsapp",
  computed: {
    enlace() {
      return `https://wa.me/56996450950?text=${encodeURIComponent(mensaje)}`;
    },
  },
};
</script>

<style scoped>
.pedido {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.72rem 1.15rem;
  border-radius: 999px;
  background: #1faa59;
  color: #fff;
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-decoration: none;
}

.pedido svg {
  width: 1.05rem;
  height: 1.05rem;
  flex-shrink: 0;
}

.pedido:hover,
.pedido:focus-visible {
  background: #178a48;
  outline: none;
}
</style>
