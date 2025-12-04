# RBAC Demo (Angular + Spring Boot + Postgres)

Aplicación full-stack de ejemplo con:
- Frontend Angular (páginas de login, usuarios, roles, permisos).
- Backend Spring Boot (controller → service → repository → entidad) con JWT y RBAC.
- Base de datos Postgres.

## Requisitos
- Java 17, Maven.
- Node.js 18+ y (opcional) Angular CLI.
- Docker (opcional) para levantar Postgres rápido.

## Levantar todo con Docker Compose
```bash
docker-compose up --build
```
Servicios:
- `db`: Postgres en `localhost:15432` (`rbac_demo / rbac_user / rbac_password`).
- `backend`: Spring Boot en `http://localhost:8080` (API en `/api`).
- `frontend`: Angular (Nginx sirviendo el build) en `http://localhost:4200`.

Variables de entorno principales (editables en `docker-compose.yml`):
- `SPRING_DATASOURCE_URL/USERNAME/PASSWORD`
- `SECURITY_JWT_SECRET` (cámbiala en producción)
- `APP_ADMIN_EMAIL` / `APP_ADMIN_PASSWORD`

## (Opcional) ejecutar sin Docker
- Back: `cd back && mvn spring-boot:run`
- Front: `cd front && npm install && npm start` (usa el backend en `http://localhost:8080/api`; ajusta `environment.ts` si cambia).

## Semillas iniciales
- Permisos: `users:read/write`, `roles:read/write`, `permissions:read/write`
- Roles: `ADMIN` (todos) y `VIEWER` (solo lectura)
- Usuario admin: `admin@example.com` / `admin123`

## Estructura
- `back/` Maven Spring Boot con entidades JPA, repositorios, servicios, controladores, JWT.
- `front/` Angular standalone (rutas + servicios) con páginas de gestión.
- `docker-compose.yml` orquesta DB + backend + frontend.

## Notas de RBAC
- Las rutas usan `@PreAuthorize` con permisos atómicos (`users:read`, etc.).
- El JWT incluye `roles` y `perms`; el interceptor del front lo envía en cada request.
- Usa el rol `ADMIN` para administrar roles/permisos y crear nuevos usuarios.
