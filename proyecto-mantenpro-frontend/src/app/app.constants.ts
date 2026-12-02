/** URL base de la API REST (backend Spring Boot) */
import { environment } from '../environments/environment';

export const API_URL = environment.apiUrl;

/**
 * Datos del proyecto que se muestran en el footer.
 * Edita aquí los valores marcados con "CAMBIAR" con la información real de tu equipo.
 */
export const INFO_PROYECTO = {
  nombre: 'MantenPro',
  descripcion: 'Sistema web de gestión de mantenimiento industrial',
  version: '4.0.0',
  ods: 'ODS 9 · Industria, Innovación e Infraestructura',
  tecnologias: ['Angular', 'Spring Boot', 'MySQL'],
  contacto: 'contacto@mantenpro.com',    
  curso: 'Soluciones Web',            
  institucion: 'UPN', 
  periodo: '2026 - II',                     
  equipo: ['Piero.C', 'Ana.N', 'Melissa.S', 'Renzo.E'] 
};
