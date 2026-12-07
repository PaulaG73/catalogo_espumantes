import { createStore } from "vuex";

const UMBRAL = 6;

function numero(valor) {
  return Number(String(valor ?? "").replace(/\./g, "")) || 0;
}

function precioEfectivo(linea, cantidad) {
  return cantidad >= UMBRAL ? linea.precioSeisUnitario : linea.precioUnitario;
}

function normalizar(vino) {
  if (vino.precioUnitario) {
    return {
      id: vino.id,
      nombre: vino.nombre,
      subnombre: vino.subnombre || "",
      contenido: vino.contenido || "",
      precioUnitario: vino.precioUnitario,
      precioSeisUnitario: vino.precioSeisUnitario || vino.precioUnitario,
    };
  }
  const precioUnitario = numero(vino.precio);
  const precioSeisUnitario = numero(vino.precioBotellaSeis) || precioUnitario;
  if (!precioUnitario) return null;
  return {
    id: vino.id,
    nombre: vino.nombre,
    subnombre: vino.subnombre || "",
    contenido: vino.contenido || "",
    precioUnitario,
    precioSeisUnitario,
  };
}

export default createStore({
  modules: {
    caja: {
      namespaced: true,
      state: () => ({
        lineas: [],
        abierta: false,
      }),
      getters: {
        cantidad: (state) => state.lineas.length,
        faltan: (state) => Math.max(0, UMBRAL - state.lineas.length),
        precioDeCaja: (state) => state.lineas.length >= UMBRAL,
        total: (state) =>
          state.lineas.reduce((suma, linea) => suma + precioEfectivo(linea, state.lineas.length), 0),
        grupos(state) {
          const mapa = new Map();
          const cantidad = state.lineas.length;
          state.lineas.forEach((linea) => {
            const previa = mapa.get(linea.id);
            if (previa) previa.cantidad += 1;
            else {
              mapa.set(linea.id, {
                ...linea,
                cantidad: 1,
                precio: precioEfectivo(linea, cantidad),
              });
            }
          });
          return [...mapa.values()];
        },
      },
      mutations: {
        agregar(state, vino) {
          const linea = normalizar(vino);
          if (!linea) return;
          state.lineas.push(linea);
        },
        quitarUna(state, id) {
          const indice = state.lineas.map((linea) => linea.id).lastIndexOf(id);
          if (indice >= 0) state.lineas.splice(indice, 1);
        },
        vaciar(state) {
          state.lineas = [];
        },
        abrir(state) {
          state.abierta = true;
        },
        cerrar(state) {
          state.abierta = false;
        },
      },
    },
  },
});
