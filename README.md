# MantenPro

Sistema web para la gestión de mantenimiento industrial.

**Curso:** Soluciones Web y Aplicaciones Distribuidas
**Docente:** Jhon Paul Anampa García
**Grupo 04 · 2026-II · UPN (Lima - Breña)**

## Integrantes

- Piero Chipana Montoya
- Melissa Stephanie Alejandra Guillen Olivera
- Ana Nicole Cabanillas Retuerto
- Renzo Eduardo Medina Rodríguez

## Descripción

MantenPro digitaliza el registro y seguimiento del mantenimiento de la maquinaria de una fábrica. Reemplaza el cuaderno físico y la memoria del personal por un sistema donde se registran máquinas, técnicos, proveedores y repuestos, y se crean órdenes de mantenimiento con su bitácora de comentarios y los repuestos utilizados.

Contribuye al **ODS 9: Industria, Innovación e Infraestructura**, al llevar tecnología digital a un proceso industrial que suele gestionarse de forma manual.

## Estructura del repositorio

```
MantenPro/
├── proyecto-mantenpro-backend/    API REST (Spring Boot)
├── proyecto-mantenpro-frontend/   Aplicación web (Angular)
└── README.md
```

## Tecnologías

| Capa | Tecnologías |
|---|---|
| Backend | Java 25, Spring Boot, Spring Data JPA + Hibernate, Spring Security + JWT (jjwt), Maven |
| Base de datos | MySQL |
| Frontend | Angular 22, TypeScript, Bootstrap 5, Bootstrap Icons |
| Pruebas | Postman |
| Control de versiones | Git y GitHub |

## Arquitectura

Arquitectura cliente-servidor de tres niveles, comunicada por una API REST en formato JSON:

- **Cliente:** SPA en Angular que consume la API con `HttpClient`. Usa interceptores (autenticación y errores), guards para proteger rutas y un servicio CRUD genérico.
- **Servidor:** API REST en capas (Controller, Service, Repository, Entity), con un filtro JWT que valida cada petición y un manejador global de excepciones.
- **Datos:** MySQL, accedida con Spring Data JPA.

## Funcionalidades principales

- Inicio de sesión y registro con autenticación JWT.
- Dashboard con indicadores: máquinas operativas, órdenes abiertas, repuestos con stock bajo y técnicos.
- CRUD de tipos de máquina, máquinas, técnicos, proveedores, repuestos y usuarios.
- Órdenes de mantenimiento (preventivo/correctivo) con estado, técnico asignado, repuestos utilizados y bitácora de comentarios.

## Cómo ejecutarlo

### Requisitos previos

- JDK 25
- MySQL en `localhost:3306`
- Node.js y npm (versión compatible con Angular 22)
- Angular CLI (`npm install -g @angular/cli`)

### 1. Backend

1. Abre `proyecto-mantenpro-backend/src/main/resources/application.properties` y configura tu usuario y contraseña de MySQL (`spring.datasource.username` y `spring.datasource.password`). La base de datos `bd_proyecto` se crea automáticamente si no existe.
2. Desde la carpeta del backend, ejecuta:

```bash
cd proyecto-mantenpro-backend
./mvnw spring-boot:run
```

En Windows (CMD o PowerShell) usa `mvnw.cmd spring-boot:run`.

La API queda disponible en `http://localhost:8080/api`.

### 2. Frontend

En otra terminal:

```bash
cd proyecto-mantenpro-frontend
npm install
ng serve
```

La aplicación queda disponible en `http://localhost:4200`. El backend ya tiene CORS configurado para ese origen.

## Endpoints principales

| Recurso | Ruta base |
|---|---|
| Autenticación (login) | `/api/auth/login` |
| Usuarios | `/api/usuarios` |
| Tipos de máquina | `/api/tipos-maquina` |
| Máquinas | `/api/maquinas` |
| Técnicos | `/api/tecnicos` |
| Proveedores | `/api/proveedores` |
| Repuestos | `/api/repuestos` |
| Órdenes de mantenimiento | `/api/ordenes` |
| Comentarios | `/api/comentarios` |
| Repuestos por orden | `/api/orden-repuestos` |

Todos los recursos (excepto el login y la creación de usuarios) requieren el encabezado `Authorization: Bearer <token>`.
