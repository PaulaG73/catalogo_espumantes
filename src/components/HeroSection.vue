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
        <a class="hablar" :href="enlace" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.39 1.02-.39.12 0 .23 0 .33.01.3.01.45-.05.7.54.26.62.88 2.14.96 2.3.08.16.13.34.03.54-.1.21-.16.33-.31.51-.16.18-.33.4-.47.54-.16.15-.32.32-.14.62.18.3.81 1.33 1.73 2.16 1.19 1.06 2.19 1.39 2.5 1.55.31.15.49.13.67-.08.18-.21.78-.9.99-1.21.21-.31.42-.26.7-.15.28.1 1.79.84 2.1.99.3.16.5.23.58.36.07.13.07.76-.17 1.44z"
            />
          </svg>
          Habla conmigo
        </a>
      </div>
    </div>
  </section>
</template>

<script>
const mensaje =
  "Hola Vinóloga, te estoy escribiendo desde tu catálogo de espumantes.";

export default {
  name: "HeroSection",
  computed: {
    enlace() {
      return `https://wa.me/56996450950?text=${encodeURIComponent(mensaje)}`;
    },
  },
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

.hablar {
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

.hablar svg {
  width: 1.05rem;
  height: 1.05rem;
  flex-shrink: 0;
}

.hablar:hover,
.hablar:focus-visible {
  background: #178a48;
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
