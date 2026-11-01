# MantenPro – Frontend (Angular)

Interfaz web del sistema de gestión de mantenimiento industrial **MantenPro** (Proyecto Integrador – T2).
Consume la API REST del backend Spring Boot (T1) con autenticación JWT.

## Requisitos
- Node.js `>= 22.22.3` (requerido por Angular CLI 22) y npm
- Backend MantenPro corriendo en `http://localhost:8080` (CORS ya permite `http://localhost:4200`)

## Header y footer
- `components/header`: migas de pan según la ruta, fecha, y menú del usuario (nombre, rol, gestionar usuarios y cerrar sesión). En móvil incluye el botón del menú lateral.
- `components/footer`: datos del sistema, accesos rápidos e información del proyecto. Los textos (curso, institución, equipo, contacto) se editan en `INFO_PROYECTO` dentro de `src/app/app.constants.ts`.

## Pruebas
```bash
npm test
```

## Ejecutar
```bash
npm install
npm start          # = ng serve  →  http://localhost:4200
```
Si el backend corre en otra URL, cambiar `src/app/app.constants.ts`.

## Estructura (`src/app`)
| Carpeta | Contenido |
|---|---|
| `model/` | Interfaces TypeScript de las entidades y de la autenticación |
| `services/` | `CrudService` base + un servicio HttpClient por entidad, `LoginService`, notificaciones y confirmación |
| `interceptors/` | `authInterceptor` (agrega `Authorization: Bearer`) y `errorInterceptor` (mensajes de error globales) |
| `guards/` | `authGuard` (protege la intranet) y `guestGuard` |
| `shared/` | Componentes reutilizables: `DataTable`, `PageHeader`, `FieldError`, `Toasts`, `ConfirmDialog` + clases base `ListaBase` / `FormBase` |
| `components/` | `header` y `footer` (layout de la intranet) y pantallas: login, registro, intranet (layout), dashboard, CRUD de máquinas, tipos de máquina, técnicos, proveedores, repuestos, órdenes y usuarios, y el detalle de orden |

## Rutas
`/login`, `/registro`, `/intranet` (dashboard) y, dentro de la intranet:
`/maquinas`, `/tipos-maquina`, `/tecnicos`, `/proveedores`, `/repuestos`, `/ordenes` y `/usuarios`
(cada una con `/nuevo` y `/:id/editar`).

Además, `/ordenes/:id` muestra el **detalle de la orden**: datos generales, repuestos utilizados (CRUD de `OrdenRepuesto`, con costo total) y bitácora de comentarios (CRUD de `Comentario`).

## Cumplimiento de la evaluación T2
1. Componentes, servicios y modelos → carpetas `components/`, `services/`, `model/`.
2. Routing → `app.routes.ts` (rutas hijas, lazy loading, guards).
3. Framework visual → Bootstrap 5 + Bootstrap Icons.
4. Formularios de registro y edición → `*-form` (Reactive Forms, mismo formulario para crear y editar).
5. HttpClient → `services/*.service.ts` + interceptores.
6. Entidades integradas → 6 (Máquina, TipoMáquina, Técnico, Proveedor, Repuesto, Orden de mantenimiento) + Usuarios, Comentarios y OrdenRepuesto: las 9 entidades del backend tienen pantalla.
7. CRUD completo desde la interfaz (listar, crear, editar, eliminar).
8. Validaciones en el frontend → `Validators` + `FieldError`; además se muestran los errores de validación del backend en cada campo.
9. Mensajes de error y feedback → `Toasts`, alertas en login/registro, diálogo de confirmación al eliminar.
10. Componentes reutilizables → `DataTable`, `PageHeader`, `FieldError`, `Toasts`, `ConfirmDialog`.
11. Git → hacer commits pequeños por funcionalidad entre los integrantes.
