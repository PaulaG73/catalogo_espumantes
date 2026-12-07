<template>
  <article class="carta">
    <div class="foto">
      <img :src="vino.foto" :alt="`Botella de ${vino.nombre}`" />
      <div class="sumar-foto">
        <p class="sumar-leyenda">Agregar al carro</p>
        <div class="unidades">
          <button
            class="paso"
            type="button"
            :disabled="!enCaja"
            :aria-label="`Quitar un ${vino.nombre} del carro`"
            @click="restar"
          >
            −
          </button>
          <span class="numero">{{ enCaja }}</span>
          <button
            class="paso"
            type="button"
            :disabled="!puedeAgregar"
            :aria-label="`Agregar un ${vino.nombre} al carro`"
            @click="sumar"
          >
            +
          </button>
        </div>
      </div>
    </div>
    <div class="datos">
      <p class="vina">{{ vino.vina }}</p>
      <h2>{{ vino.nombre }}</h2>
      <p v-if="vino.subnombre" class="subnombre">{{ vino.subnombre }}</p>
      <p class="precio">
        <span>{{ precioFormateado }}</span>
        <span class="caja">
          <span class="precio-seis">6 x {{ precioSeisFormateado }}</span>
          <span v-if="precioBotellaSeisFormateado" class="precio-botella">{{ precioBotellaSeisFormateado }} c/u</span>
        </span>
      </p>
      <dl>
        <div>
          <dt>Método</dt>
          <dd>{{ vino.metodo }}</dd>
        </div>
        <div>
          <dt>Categoría</dt>
          <dd>{{ vino.categoria }}</dd>
        </div>
        <div :class="{ ancho: variasVariedades }">
          <dt>Variedades</dt>
          <dd :class="{ 'una-linea': variasVariedades }">{{ vino.variedades }}</dd>
        </div>
        <div :class="{ ancho: variosValles }">
          <dt>Origen</dt>
          <dd :class="{ 'una-linea': variosValles }">{{ vino.origen }}</dd>
        </div>
        <div class="ancho">
          <div class="pie">
            <div>
              <dt>Vintage</dt>
              <dd>{{ vino.vintage }}</dd>
            </div>
            <div v-if="vino.contenido">
              <dt>Contenido</dt>
              <dd>{{ vino.contenido }}</dd>
            </div>
          </div>
          <p v-if="vino.nota" class="nota">{{ vino.nota }}</p>
        </div>
      </dl>
      <div class="acciones">
        <div class="unidades">
          <button
            class="paso"
            type="button"
            :disabled="!enCaja"
            :aria-label="`Quitar un ${vino.nombre}`"
            @click="restar"
          >
            −
          </button>
          <span class="numero">{{ enCaja }}</span>
          <button
            class="paso"
            type="button"
            :disabled="!puedeAgregar"
            :aria-label="`Agregar un ${vino.nombre}`"
            @click="sumar"
          >
            +
          </button>
        </div>
        <p class="en-caja">{{ avisoCaja }}</p>
        <PideCaja class="pedir" />
      </div>
    </div>
  </article>
</template>

<script>
import { mapState } from "vuex";
import PideCaja from "@/components/PideCaja.vue";
import { formatearPrecio } from "@/utils/precio";

export default {
  name: "WineCard",
  components: { PideCaja },
  props: {
    vino: {
      type: Object,
      required: true,
    },
  },
  computed: {
    ...mapState("caja", ["lineas"]),
    enCaja() {
      return this.lineas.filter((linea) => linea.id === this.vino.id).length;
    },
    puedeAgregar() {
      return Number(String(this.vino.precio || "").replace(/\./g, ""));
    },
    avisoCaja() {
      const total = this.lineas.length;
      if (!total) return "El carro está vacío";
      return total === 1 ? "Lleva 1 botella" : `Lleva ${total} botellas`;
    },
    precioFormateado() {
      return this.formatearPrecio(this.vino.precio);
    },
    precioSeisFormateado() {
      return this.formatearPrecio(this.vino.precioSeis) || "$";
    },
    precioBotellaSeisFormateado() {
      return this.formatearPrecio(this.vino.precioBotellaSeis);
    },
    variosValles() {
      return this.tieneVarios(this.vino.origen);
    },
    variasVariedades() {
      return this.tieneVarios(this.vino.variedades);
    },
  },
  methods: {
    tieneVarios(texto) {
      return /\se\s|\sy\s|,/.test(texto || "");
    },
    formatearPrecio,
    sumar() {
      this.$store.commit("caja/agregar", this.vino);
    },
    restar() {
      this.$store.commit("caja/quitarUna", this.vino.id);
    },
  },
};
</script>

<style scoped>
.carta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 540px;
  background: #f7f2eb;
  border: 1px solid rgba(26, 18, 20, 0.08);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 18px 40px rgba(61, 18, 28, 0.08);
}

.foto {
  position: relative;
  min-height: 100%;
  background: #f7f2eb;
}

.foto img {
  position: absolute;
  top: 16px;
  bottom: 16px;
  left: 50%;
  height: calc(100% - 32px);
  width: auto;
  max-width: 88%;
  transform: translateX(-50%);
  object-fit: contain;
  object-position: center;
}

.sumar-foto {
  display: none;
}

.datos {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.4rem 2.5rem;
  background: #fffdfb;
  border-radius: 18px;
  text-align: left;
}

.vina {
  margin: 0;
  color: #8a6458;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

h2 {
  margin: 0.35rem 0 0;
  color: #1a1214;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(2.1rem, 3vw, 3rem);
  font-weight: 600;
  line-height: 1.02;
}

.subnombre {
  margin: 0.4rem 0 0;
  color: #6d625c;
  font-size: 1.05rem;
  font-weight: 400;
  line-height: 1.35;
}

.precio {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.35rem 0.85rem;
  margin: 0.85rem 0 1.4rem;
  color: #6e2433;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 2rem;
  font-weight: 600;
  line-height: 1;
}

.caja {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.2rem;
  margin-left: auto;
}

.precio-seis,
.precio-botella {
  color: #8a7b72;
  font-family: "Outfit", "Segoe UI", sans-serif;
  font-weight: 400;
  white-space: nowrap;
}

.precio-seis {
  font-size: 0.95rem;
}

.precio-botella {
  font-size: 0.82rem;
}

dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 1.4rem;
  margin: 0;
}

.ancho {
  grid-column: 1 / -1;
}

.pie {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 1.4rem;
}

dt {
  color: #8a7b72;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

dd {
  margin: 0.22rem 0 0;
  color: #2a2220;
  font-size: 1.02rem;
  line-height: 1.35;
}

.una-linea {
  white-space: nowrap;
}

.nota {
  margin: 0.65rem 0 0;
  color: #2a2220;
  font-size: 0.98rem;
  font-style: italic;
  line-height: 1.45;
}

.acciones {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  margin-top: 1.5rem;
}

.unidades {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.paso {
  width: 2rem;
  height: 2rem;
  border: 1px solid #6e2433;
  border-radius: 50%;
  background: transparent;
  color: #6e2433;
  font: inherit;
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
}

.paso:hover,
.paso:focus-visible {
  background: #6e2433;
  color: #f6f1ea;
  outline: none;
}

.paso:disabled {
  border-color: rgba(110, 36, 51, 0.35);
  color: rgba(110, 36, 51, 0.45);
  cursor: default;
}

.paso:disabled:hover {
  background: transparent;
  color: rgba(110, 36, 51, 0.45);
}

.numero {
  min-width: 1rem;
  color: #1a1214;
  font-size: 1.05rem;
  text-align: center;
}

.en-caja {
  margin: 0;
  color: #8a7b72;
  font-size: 0.78rem;
}

.pedir {
  margin-top: 0.25rem;
}

@media (max-width: 800px) {
  .carta {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .foto {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 520px;
    padding: 1.35rem 0.85rem 1.35rem 0.4rem;
  }

  .foto img {
    position: static;
    top: auto;
    right: auto;
    bottom: auto;
    left: auto;
    height: 100%;
    width: auto;
    max-width: 62%;
    transform: none;
  }

  .sumar-foto {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    width: 6.6rem;
    flex-shrink: 0;
  }

  .sumar-leyenda {
    margin: 0;
    color: #6e2433;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    line-height: 1.25;
    text-align: center;
    text-transform: uppercase;
  }

  .sumar-foto .paso {
    width: 2.45rem;
    height: 2.45rem;
    background: #fffdfb;
    font-size: 1.25rem;
  }

  .datos {
    padding: 1.5rem 1.25rem 1.7rem;
  }

  dl {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
