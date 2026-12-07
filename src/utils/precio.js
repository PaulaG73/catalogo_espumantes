export function numeroPrecio(valor) {
  const numero = Number(String(valor ?? "").replace(/\./g, ""));
  return Number.isFinite(numero) ? numero : 0;
}

export function formatearPrecio(valor) {
  const numero = numeroPrecio(valor);
  if (!numero) return "";
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(numero);
}
