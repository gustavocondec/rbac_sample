# RBAC Demo (Angular + Spring Boot + Postgres)

Aplicación full-stack de ejemplo con:
- Frontend Angular con vistas de login y CRUD de usuarios, roles y permisos.
- Backend Spring Boot (controller -> service -> repository -> entidad) con JWT y control de acceso por permisos.
- Base de datos Postgres.

## Cómo funciona el RBAC
- Modelo: `User` <-> `Role` <-> `Permission` (muchos a muchos). Los permisos son atómicos (`users:read`, `roles:write`, etc.) y los roles son agrupadores de permisos.
- Semillas: `DataInitializer` crea los 6 permisos básicos, dos roles (`ADMIN` con todos y `VIEWER` solo lectura) y un usuario admin configurable por variables de entorno.
- Autenticación: `POST /api/auth/login` valida credenciales, arma un JWT con `roles` y `perms` en los claims y devuelve token + metadatos del usuario.
- Autorización: `JwtAuthFilter` extrae el Bearer token, reconstruye authorities a partir de los claims y el `UserDetailsService`, y luego `@PreAuthorize` en los controllers valida permisos:
  - `users:*` para `/api/users` (listar, crear, asignar roles).
  - `roles:*` para `/api/roles` (CRUD y asignar permisos).
  - `permissions:*` para `/api/permissions`.
- Frontend: guarda el token en `localStorage`, lo adjunta vía `AuthInterceptor`, protege rutas con `authGuard` y muestra mensajes 403 cuando faltan permisos.

## Datos iniciales
- Permisos: `users:read`, `users:write`, `roles:read`, `roles:write`, `permissions:read`, `permissions:write`.
- Roles: `ADMIN` (todos los permisos) y `VIEWER` (solo lectura).
- Usuario admin por defecto: `admin@example.com` / `change-me` (cámbialo vía variables).

## Arranque rápido con Docker Compose (recomendado)
1) Requisitos: Docker y Docker Compose; puertos libres 4200 (front), 8080 (API) y 15432 (DB).
2) Copia `.env.example` a `.env` y rellena los valores (secretos/JWT/credenciales DB).
3) Ejecuta en la raíz del repo:
   ```bash
   docker-compose up --build
   ```
4) Comprueba servicios:
   - Frontend: http://localhost:4200
   - API: http://localhost:8080/api (salud en `GET /actuator/health`)
   - Postgres: `localhost:15432` (`rbac_demo / rbac_user / change-me`)
5) Inicia sesión con el admin sembrado y luego crea usuarios/roles/permisos desde la UI.

Variables ajustables en `docker-compose.yml`:
- `SPRING_DATASOURCE_URL/USERNAME/PASSWORD`
- `SECURITY_JWT_SECRET` y `SECURITY_JWT_EXPIRATION_MINUTES`
- `APP_ADMIN_EMAIL` / `APP_ADMIN_PASSWORD`

Archivos de ejemplo de variables:
- Raíz: `.env.example` (usado por Docker Compose; copia a `.env`).
- Backend: `back/.env.example` (referencia si prefieres levantar Spring con variables locales).
- Frontend: `front/.env.example` (referencia para inyectar `API_BASE_URL` en builds; Angular no lee `.env` automáticamente).

## Ejecución manual (sin Docker)
1) Base de datos: crea Postgres local con la BD y credenciales por defecto o lanza un contenedor rápido:
   ```bash
   docker run --name rbac_db -p 15432:5432 -e POSTGRES_DB=rbac_demo -e POSTGRES_USER=rbac_user -e POSTGRES_PASSWORD=change-me -d postgres:15
   ```
2) Backend:
   ```bash
   cd back
   # Opcional: exporta overrides si no usas los valores de application.yml
   # export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:15432/rbac_demo
   # export SPRING_DATASOURCE_USERNAME=rbac_user
   # export SPRING_DATASOURCE_PASSWORD=change-me
   # export SECURITY_JWT_SECRET=un-secreto-largo
   # export APP_ADMIN_EMAIL=admin@example.com
   # export APP_ADMIN_PASSWORD=change-me
   mvn spring-boot:run
   ```
3) Frontend:
   ```bash
   cd front
   npm install
   # Ajusta `src/environments/environment.ts` si tu API no está en http://localhost:8080/api
   npm start
   ```
4) Abre http://localhost:4200, inicia sesión y prueba el CRUD de usuarios, roles y permisos.

## Estructura rápida
- `back/`: Spring Boot + JWT + control de permisos por anotaciones.
- `front/`: Angular standalone con interceptor JWT y guard de rutas.
- `docker-compose.yml`: orquesta Postgres + backend + frontend.
