<template>
  <section class="hero" aria-label="Portada">
    <img
      class="fondo"
      src="/hero-copas-riedel.jpg"
      alt="Dos copas de espumante brindando, con burbujas finas a la luz"
    />
    <div class="velo"></div>
    <img class="logo" src="/vinologa_logo.png" alt="Vinóloga" />
    <div class="texto">
      <p class="sobre">Para brindar y compartir</p>
      <h1>Alegría entre burbujas</h1>
      <div class="acciones">
        <a class="bajar" href="#seleccion">Revisa el catálogo</a>
        <PedidoWhatsapp />
      </div>
    </div>
  </section>
</template>

<script>
import PedidoWhatsapp from "@/components/PedidoWhatsapp.vue";

export default {
  name: "HeroSection",
  components: { PedidoWhatsapp },
};
</script>

<style scoped>
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  min-height: 100vh;
  background: #3d121c;
  overflow: hidden;
}

.fondo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
}

.velo {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(8, 8, 8, 0.78) 0%, rgba(8, 8, 8, 0.18) 24%, rgba(8, 8, 8, 0) 42%),
    linear-gradient(90deg, rgba(18, 8, 10, 0.72) 0%, rgba(18, 8, 10, 0.28) 48%, rgba(18, 8, 10, 0.12) 100%),
    linear-gradient(180deg, rgba(12, 12, 12, 0.05) 40%, rgba(12, 12, 12, 0.4) 100%);
}

.logo {
  position: relative;
  z-index: 1;
  width: 260px;
  height: 92px;
  margin: 3.4rem 4vw 0;
  object-fit: cover;
  object-position: center 37%;
  mix-blend-mode: lighten;
}

.texto {
  position: relative;
  z-index: 1;
  max-width: 38rem;
  padding: 0 4vw 4.5rem;
  color: #f6f1ea;
  text-align: left;
}

.sobre {
  margin: 0 0 0.6rem;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #e4d2b0;
}

h1 {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(3.2rem, 7vw, 5.6rem);
  font-weight: 600;
  line-height: 0.92;
  letter-spacing: -0.02em;
}

.acciones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.6rem;
}

.bajar {
  display: inline-block;
  padding: 0.7rem 1.15rem;
  border: 1px solid rgba(246, 241, 234, 0.55);
  border-radius: 999px;
  color: #f6f1ea;
  font-size: 0.82rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
}

.bajar:hover,
.bajar:focus-visible {
  background: #f6f1ea;
  color: #3d121c;
  outline: none;
}

@media (max-width: 640px) {
  .hero {
    min-height: 100vh;
  }

  .logo {
    width: 190px;
    height: 68px;
    margin: 2.6rem 1.25rem 0;
  }

  .texto {
    padding: 0 1.25rem 2.4rem;
  }
}
</style>
