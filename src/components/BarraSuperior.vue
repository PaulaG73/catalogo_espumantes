<template>
  <header class="barra">
    <button
      class="carrito"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="abierta"
      aria-live="polite"
      :aria-label="`Ver tu pedido, ${cantidad} ${cantidad === 1 ? 'botella' : 'botellas'}`"
      @click="abrir"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M6.2 7h14.3l-1.4 8.2H7.6L5.4 3.8H2.5"
        />
        <circle cx="9.2" cy="19.4" r="1.35" fill="currentColor" stroke="none" />
        <circle cx="17.2" cy="19.4" r="1.35" fill="currentColor" stroke="none" />
      </svg>
      <span class="cuenta" :class="{ activa: cantidad > 0 }">{{ cantidad }}</span>
      <span class="pista" aria-hidden="true">Revisa tu pedido aquí</span>
    </button>
    <a class="catalogo" href="https://catalogovinologa.netlify.app">Ir al catálogo Vinóloga 2026</a>
  </header>

  <Teleport to="body">
    <div v-if="abierta" class="velo" @click.self="cerrar">
      <div
        ref="dialogo"
        class="dialogo"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-caja"
        tabindex="-1"
      >
        <button class="cerrar" type="button" aria-label="Cerrar" @click="cerrar">×</button>
        <h2 id="titulo-caja">Tu pedido</h2>
        <p class="aclaracion">
          Desde 6 botellas, cada una va al precio unitario de la caja de 6. Con menos, va el precio de la botella.
        </p>

        <p v-if="!cantidad" class="vacia">Todavía no hay botellas.</p>

        <ul v-else>
          <li v-for="grupo in grupos" :key="grupo.id">
            <div>
              <p class="nombre">{{ grupo.nombre }}</p>
              <p v-if="detalle(grupo)" class="extra">{{ detalle(grupo) }}</p>
              <p class="calculo">
                {{ grupo.cantidad }} × {{ formatearPrecio(grupo.precio) }} =
                {{ formatearPrecio(grupo.cantidad * grupo.precio) }}
              </p>
            </div>
            <div class="pasos">
              <button type="button" :aria-label="`Quitar un ${grupo.nombre}`" @click="quitar(grupo.id)">
                −
              </button>
              <span>{{ grupo.cantidad }}</span>
              <button type="button" :aria-label="`Agregar otro ${grupo.nombre}`" @click="sumar(grupo)">
                +
              </button>
            </div>
          </li>
        </ul>

        <div v-if="cantidad" class="resumen">
          <p class="total">Total {{ totalFormateado }}</p>
          <p class="aviso">
            {{
              precioDeCaja
                ? "Precio unitario de la caja de 6."
                : faltan === 1
                  ? "Falta 1 botella para acceder al precio de 6 x."
                  : `Faltan ${faltan} botellas para acceder al precio de 6 x.`
            }}
          </p>
          <div class="botones">
            <button class="limpiar" type="button" @click="vaciar">Vaciar</button>
            <PedidoWhatsapp :mensaje="mensajePedido" />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import PedidoWhatsapp from "@/components/PedidoWhatsapp.vue";
import { formatearPrecio } from "@/utils/precio";

export default {
  name: "BarraSuperior",
  components: { PedidoWhatsapp },
  computed: {
    ...mapState("caja", ["abierta"]),
    ...mapGetters("caja", ["cantidad", "grupos", "total", "faltan", "precioDeCaja"]),
    totalFormateado() {
      return formatearPrecio(this.total);
    },
    mensajePedido() {
      const detalle = this.grupos
        .map((grupo) => {
          const extra = this.detalle(grupo);
          const nombre = extra ? `${grupo.nombre} (${extra})` : grupo.nombre;
          return `${grupo.cantidad} × ${nombre} — ${formatearPrecio(grupo.precio)} c/u`;
        })
        .join("\n");
      const cierre = this.precioDeCaja
        ? `Van ${this.cantidad} botellas, al precio unitario de la caja de 6.`
        : `Van ${this.cantidad}. Falta${this.faltan === 1 ? "" : "n"} ${this.faltan} para el precio de 6.`;
      return [
        "Hola Vinóloga, te escribo desde tu catálogo de espumantes, quisiera hacer un pedido.",
        "",
        "Mi pedido:",
        detalle,
        "",
        `Total: ${this.totalFormateado}`,
        cierre,
      ].join("\n");
    },
  },
  watch: {
    abierta(valor) {
      document.body.style.overflow = valor ? "hidden" : "";
      if (valor) {
        window.addEventListener("keydown", this.alTecla);
        this.$nextTick(() => this.$refs.dialogo?.focus());
      } else {
        window.removeEventListener("keydown", this.alTecla);
      }
    },
  },
  beforeUnmount() {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", this.alTecla);
  },
  methods: {
    formatearPrecio,
    detalle(grupo) {
      return [grupo.subnombre, grupo.contenido].filter(Boolean).join(" · ");
    },
    cerrar() {
      this.$store.commit("caja/cerrar");
    },
    abrir() {
      this.$store.commit("caja/abrir");
    },
    quitar(id) {
      this.$store.commit("caja/quitarUna", id);
    },
    sumar(grupo) {
      this.$store.commit("caja/agregar", grupo);
    },
    vaciar() {
      this.$store.commit("caja/vaciar");
    },
    alTecla(evento) {
      if (evento.key === "Escape") this.cerrar();
    },
  },
};
</script>

<style scoped>
.barra {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem 1rem;
  width: 100%;
  padding: 0.65rem 4vw;
  padding-top: max(0.65rem, env(safe-area-inset-top));
  border-bottom: 1px solid rgba(246, 241, 234, 0.14);
  background: #141012;
}

.carrito {
  position: relative;
  display: inline-flex;
  margin: 0 0.35rem 0 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: #e4d2b0;
  font: inherit;
  cursor: pointer;
}

.carrito:hover,
.carrito:focus-visible {
  color: #f6f1ea;
  outline: none;
}

.pista {
  position: absolute;
  top: calc(100% + 0.55rem);
  left: 0;
  z-index: 2;
  padding: 0.38rem 0.7rem;
  border-radius: 999px;
  background: #f6f1ea;
  color: #1a1214;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translateY(-0.2rem);
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.carrito:hover .pista,
.carrito:focus-visible .pista {
  opacity: 1;
  transform: translateY(0);
}

.carrito svg {
  width: 2.85rem;
  height: 2.85rem;
}

.cuenta {
  position: absolute;
  top: -0.35rem;
  right: -0.7rem;
  min-width: 1.4rem;
  height: 1.4rem;
  padding: 0 0.3rem;
  border-radius: 999px;
  background: #2a2422;
  color: #cbbba8;
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.4rem;
  text-align: center;
}

.cuenta.activa {
  background: #6e2433;
  color: #f6f1ea;
}

@media (max-width: 720px) {
  .carrito svg {
    width: 3.4rem;
    height: 3.4rem;
  }

  .cuenta {
    top: -0.22rem;
    right: -0.48rem;
    min-width: 1.55rem;
    height: 1.55rem;
    font-size: 0.95rem;
    line-height: 1.55rem;
  }
}

.catalogo {
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f6f1ea;
  text-decoration: none;
}

.catalogo:hover,
.catalogo:focus-visible {
  color: #e4d2b0;
  outline: none;
}

.velo {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  background: rgba(12, 12, 12, 0.62);
}

.dialogo {
  position: relative;
  width: min(440px, 100%);
  max-height: min(85vh, 720px);
  overflow: auto;
  padding: 1.6rem 1.45rem 1.4rem;
  border-radius: 18px;
  background: #fffdfb;
  box-shadow: 0 24px 60px rgba(12, 12, 12, 0.28);
  text-align: left;
}

.cerrar {
  position: absolute;
  top: 0.7rem;
  right: 0.75rem;
  width: 2rem;
  height: 2rem;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #6d625c;
  font-size: 1.45rem;
  line-height: 1;
  cursor: pointer;
}

.cerrar:hover,
.cerrar:focus-visible {
  background: rgba(110, 36, 51, 0.08);
  color: #6e2433;
  outline: none;
}

h2 {
  margin: 0;
  color: #1a1214;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 2.1rem;
  font-weight: 600;
  line-height: 1;
}

.aclaracion,
.vacia,
.aviso {
  color: #6d625c;
  font-size: 0.88rem;
  line-height: 1.4;
}

.aclaracion {
  margin: 0.55rem 0 0;
}

.vacia {
  margin: 1.2rem 0 0.2rem;
}

ul {
  margin: 1.15rem 0 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.85rem 0;
  border-top: 1px solid rgba(26, 18, 20, 0.08);
}

.nombre {
  margin: 0;
  color: #1a1214;
  font-size: 0.98rem;
}

.extra,
.calculo {
  margin: 0.18rem 0 0;
  color: #8a7b72;
  font-size: 0.82rem;
}

.calculo {
  color: #6e2433;
}

.pasos {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

.pasos button {
  width: 1.8rem;
  height: 1.8rem;
  border: 1px solid rgba(110, 36, 51, 0.35);
  border-radius: 50%;
  background: transparent;
  color: #6e2433;
  font: inherit;
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
}

.pasos button:hover,
.pasos button:focus-visible {
  background: #6e2433;
  color: #f6f1ea;
  outline: none;
}

.pasos button:disabled {
  opacity: 0.35;
  cursor: default;
}

.pasos button:disabled:hover {
  background: transparent;
  color: #6e2433;
}

.pasos span {
  min-width: 1rem;
  color: #1a1214;
  font-size: 0.92rem;
  text-align: center;
}

.resumen {
  margin-top: 0.35rem;
  padding-top: 0.95rem;
  border-top: 1px solid rgba(26, 18, 20, 0.08);
}

.total {
  margin: 0;
  color: #6e2433;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.85rem;
  font-weight: 600;
  line-height: 1;
}

.aviso {
  margin: 0.45rem 0 0;
}

.botones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  margin-top: 1rem;
}

.limpiar {
  padding: 0.68rem 0.2rem;
  border: 0;
  background: transparent;
  color: #6d625c;
  font: inherit;
  font-size: 0.82rem;
  letter-spacing: 0.04em;
  text-decoration: underline;
  text-underline-offset: 0.18em;
  cursor: pointer;
}

.limpiar:hover,
.limpiar:focus-visible {
  color: #6e2433;
  outline: none;
}
</style>
