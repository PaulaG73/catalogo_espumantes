<template>
  <section id="seleccion" class="seleccion" aria-roledescription="carrusel" aria-label="Espumantes">
    <div class="encabezado">
      <p class="etiqueta">Nuestros espumantes</p>
      <VolverCatalogo />
    </div>

    <div class="controles">
      <div class="fila">
        <button class="flecha" type="button" aria-label="Anterior" @click="ir(-1)">
          <span aria-hidden="true">‹</span>
        </button>
        <p class="contador">
          {{ indice + 1 }} / {{ vinos.length }}
          <span class="nombre-actual">{{ actual.nombre }}</span>
        </p>
        <button class="flecha" type="button" aria-label="Siguiente" @click="ir(1)">
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div class="puntos">
        <button
          v-for="(vino, i) in vinos"
          :key="vino.id"
          class="punto"
          :class="{ activo: i === indice }"
          type="button"
          :aria-label="`${vino.vina} ${vino.nombre}`"
          @click="irA(i)"
        ></button>
      </div>
    </div>

    <div
      class="escenario"
      @touchstart.passive="alToqueInicio"
      @touchend.passive="alToqueFin"
    >
      <button class="flecha anterior" type="button" aria-label="Anterior" @click="ir(-1)">
        <span aria-hidden="true">‹</span>
      </button>

      <div class="marco">
        <Transition :name="direccion">
          <WineCard :key="actual.id" :vino="actual" />
        </Transition>
      </div>

      <button class="flecha siguiente" type="button" aria-label="Siguiente" @click="ir(1)">
        <span aria-hidden="true">›</span>
      </button>
    </div>

    <div class="pie-carrusel">
      <p class="contador" aria-live="polite">
        {{ indice + 1 }} / {{ vinos.length }}
        <span class="nombre-actual">{{ actual.nombre }}</span>
      </p>
      <div class="puntos" role="tablist" aria-label="Elegir espumante">
        <button
          v-for="(vino, i) in vinos"
          :key="vino.id"
          class="punto"
          :class="{ activo: i === indice }"
          type="button"
          role="tab"
          :aria-selected="i === indice"
          :aria-label="`${vino.vina} ${vino.nombre}`"
          @click="irA(i)"
        ></button>
      </div>
    </div>
  </section>
</template>

<script>
import lista from "@/data/espumantes.json";
import VolverCatalogo from "@/components/VolverCatalogo.vue";
import WineCard from "@/components/WineCard.vue";

export default {
  name: "WineCarousel",
  components: { VolverCatalogo, WineCard },
  data() {
    return {
      indice: 0,
      direccion: "siguiente",
      tactoX: 0,
      tactoY: 0,
      tactoEnControl: false,
      tactoListo: true,
    };
  },
  computed: {
    vinos() {
      return lista;
    },
    actual() {
      return this.vinos[this.indice];
    },
  },
  mounted() {
    window.addEventListener("keydown", this.alTeclado);
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this.alTeclado);
    window.clearTimeout(this.tactoTemporizador);
  },
  methods: {
    ir(delta) {
      const total = this.vinos.length;
      this.direccion = delta > 0 ? "siguiente" : "anterior";
      this.indice = (this.indice + delta + total) % total;
    },
    irA(i) {
      if (i === this.indice) return;
      this.direccion = i > this.indice ? "siguiente" : "anterior";
      this.indice = i;
    },
    alTeclado(evento) {
      if (this.$store.state.caja.abierta) return;
      if (evento.key === "ArrowRight") this.ir(1);
      if (evento.key === "ArrowLeft") this.ir(-1);
    },
    alToqueInicio(evento) {
      if (!this.enPantallaChica()) return;
      const toque = evento.changedTouches[0];
      this.tactoX = toque.clientX;
      this.tactoY = toque.clientY;
      this.tactoEnControl = Boolean(
        evento.target.closest("button, a, input, textarea, select")
      );
    },
    alToqueFin(evento) {
      if (!this.enPantallaChica() || !this.tactoListo || this.tactoEnControl) return;
      if (this.$store.state.caja.abierta) return;
      const toque = evento.changedTouches[0];
      const horizontal = toque.clientX - this.tactoX;
      const vertical = toque.clientY - this.tactoY;
      const ancho = evento.currentTarget.clientWidth || 360;
      const minimo = Math.min(200, Math.max(120, ancho * 0.34));
      if (Math.abs(horizontal) < minimo) return;
      if (Math.abs(horizontal) < Math.abs(vertical) * 1.6) return;
      this.tactoListo = false;
      this.tactoTemporizador = window.setTimeout(() => {
        this.tactoListo = true;
      }, 700);
      this.ir(horizontal < 0 ? 1 : -1);
    },
    enPantallaChica() {
      return window.matchMedia("(max-width: 800px)").matches;
    },
  },
};
</script>

<style scoped>
.seleccion {
  padding: 3.2rem 4vw 4.2rem;
  background: #f3eee7;
}

.encabezado {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.65rem 1rem;
  max-width: 1080px;
  margin: 0 auto 0.85rem;
}

.controles {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  max-width: 1080px;
  margin: 0 auto 1.45rem;
}

.fila {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.15rem;
}

.fila .flecha {
  flex-shrink: 0;
}

.fila .contador {
  min-width: 11rem;
  text-align: center;
}

.etiqueta {
  margin: 0;
  color: #1a1214;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.8rem;
  font-weight: 600;
}

.escenario {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-areas: "anterior marco siguiente";
  align-items: center;
  gap: 0.85rem;
  max-width: 1080px;
  margin: 0 auto;
}

.anterior {
  grid-area: anterior;
}

.siguiente {
  grid-area: siguiente;
}

.flecha {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(110, 36, 51, 0.35);
  border-radius: 50%;
  background: transparent;
  color: #6e2433;
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;
}

.flecha:hover,
.flecha:focus-visible {
  background: #6e2433;
  color: #f6f1ea;
  outline: none;
}

.marco {
  position: relative;
  grid-area: marco;
  min-height: 540px;
  overflow: hidden;
}

.pie-carrusel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  margin-top: 1.25rem;
}

.contador {
  margin: 0;
  color: #6d625c;
  font-size: 0.92rem;
}

.nombre-actual {
  margin-left: 0.45rem;
  color: #1a1214;
}

.puntos {
  display: flex;
  gap: 0.45rem;
}

.punto {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(110, 36, 51, 0.28);
  cursor: pointer;
}

.punto.activo {
  background: #6e2433;
  transform: scale(1.15);
}

.punto:focus-visible {
  outline: 2px solid #6e2433;
  outline-offset: 3px;
}

.siguiente-enter-active,
.siguiente-leave-active,
.anterior-enter-active,
.anterior-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.siguiente-enter-from,
.anterior-leave-to {
  opacity: 0;
  transform: translateX(24px);
}

.siguiente-leave-to,
.anterior-enter-from {
  opacity: 0;
  transform: translateX(-24px);
}

.siguiente-leave-active,
.anterior-leave-active {
  position: absolute;
  inset: 0;
  width: 100%;
}

@media (max-width: 800px) {
  .seleccion {
    padding: 2.2rem 1rem 3rem;
  }

  .escenario {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "marco marco"
      "anterior siguiente";
    justify-items: center;
    gap: 0.8rem;
  }

  .marco {
    min-height: 0;
    width: 100%;
  }

  .escenario {
    touch-action: pan-y;
  }

  .siguiente-enter-active,
  .siguiente-leave-active,
  .anterior-enter-active,
  .anterior-leave-active {
    transition-duration: 0.48s;
  }
}

@media (prefers-reduced-motion: reduce) {
  .siguiente-enter-active,
  .siguiente-leave-active,
  .anterior-enter-active,
  .anterior-leave-active {
    transition: none;
  }
}
</style>
