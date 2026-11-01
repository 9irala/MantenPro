/** Color de Bootstrap según el estado (para los badges de las tablas) */
export function colorEstadoMaquina(estado: string): string {
  switch (estado) {
    case 'Operativa': return 'success';
    case 'En mantenimiento': return 'warning';
    case 'Fuera de servicio': return 'danger';
    default: return 'secondary';
  }
}

export function colorEstadoOrden(estado: string): string {
  switch (estado) {
    case 'Completada': return 'success';
    case 'En proceso': return 'warning';
    case 'Cancelada': return 'danger';
    default: return 'secondary'; // Pendiente
  }
}
