<template>
  <section class="notas" aria-label="Cómo comprar">
    <ul>
      <li>Compra desde 1 botella</li>
      <li>
        Puedes armar tu caja de 6 botellas, mezclarlas como quieras y se respeta el precio de 6 x
      </li>
      <li>Empaques de regalo sin costo</li>
      <li>Consulta por otros vinos y packs disponibles</li>
      <li>Cotiza valor de despacho a tu comuna</li>
    </ul>
  </section>
</template>

<script>
export default {
  name: "NotasCompra",
};
</script>

<style scoped>
.notas {
  padding: 1.7rem 4vw;
  background: #141012;
}

ul {
  display: grid;
  grid-template-rows: auto auto;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 0.85rem 2.2rem;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

li {
  position: relative;
  margin: 0;
  padding-left: 0.9rem;
  color: #f6f1ea;
  font-size: 0.92rem;
  font-weight: 400;
  line-height: 1.45;
}

li::before {
  content: "";
  position: absolute;
  top: 0.55em;
  left: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #e4d2b0;
}

@media (max-width: 720px) {
  .notas {
    padding: 1.35rem 1.25rem;
  }

  ul {
    grid-template-rows: none;
    grid-auto-flow: row;
    grid-template-columns: 1fr;
    gap: 0.7rem;
  }
}
</style>
