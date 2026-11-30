<template>
  <article class="carta">
    <div class="foto">
      <img :src="vino.foto" :alt="`Botella de ${vino.nombre}`" />
    </div>
    <div class="datos">
      <p class="vina">{{ vino.vina }}</p>
      <h2>{{ vino.nombre }}</h2>
      <p v-if="vino.subnombre" class="subnombre">{{ vino.subnombre }}</p>
      <p class="precio">
        <span>{{ precioFormateado }}</span>
        <span class="precio-seis">6 x {{ precioSeisFormateado }}</span>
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
      <PedidoWhatsapp class="pedir" />
    </div>
  </article>
</template>

<script>
import PedidoWhatsapp from "@/components/PedidoWhatsapp.vue";

export default {
  name: "WineCard",
  components: { PedidoWhatsapp },
  props: {
    vino: {
      type: Object,
      required: true,
    },
  },
  methods: {
    tieneVarios(texto) {
      return /\se\s|\sy\s|,/.test(texto || "");
    },
    formatearPrecio(valor) {
      const numero = Number(String(valor || "").replace(/\./g, ""));
      if (!numero) return "";
      return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0,
      }).format(numero);
    },
  },
  computed: {
    precioFormateado() {
      return this.formatearPrecio(this.vino.precio);
    },
    precioSeisFormateado() {
      return this.formatearPrecio(this.vino.precioSeis) || "$";
    },
    variosValles() {
      return this.tieneVarios(this.vino.origen);
    },
    variasVariedades() {
      return this.tieneVarios(this.vino.variedades);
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

.precio-seis {
  margin-left: auto;
  color: #8a7b72;
  font-family: "Outfit", "Segoe UI", sans-serif;
  font-size: 0.95rem;
  font-weight: 400;
  white-space: nowrap;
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

.pedir {
  align-self: flex-start;
  margin-top: 1.5rem;
}

@media (max-width: 800px) {
  .carta {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .foto {
    height: 540px;
  }

  .datos {
    padding: 1.5rem 1.25rem 1.7rem;
  }

  dl {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
