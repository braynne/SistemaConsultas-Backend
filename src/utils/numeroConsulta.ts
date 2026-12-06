export function generarNumeroConsulta(ultimoId: number): string {
  const siguienteConsecutivo = ultimoId + 1;
  const anio = new Date().getFullYear();
  return `SC-${anio}-${siguienteConsecutivo.toString().padStart(6, '0')}`;
}
