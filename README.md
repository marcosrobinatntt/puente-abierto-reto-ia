# Sistema de Gestión Integral – Asociación Cultural Puente Abierto

## Descripción del Proyecto

Sistema académico modular para la gestión de actividades, usuarios, cursos, inscripciones y administración de la Asociación Cultural Puente Abierto. Implementa autenticación JWT, control de acceso RBAC, seguridad HTTP, seed automático de datos y pruebas automatizadas, siguiendo mejores prácticas de desarrollo para proyectos universitarios.

---

## Tecnologías Utilizadas

- **Backend:** Node.js, Express
- **Base de datos:** PostgreSQL
- **Frontend:** React, Vite
- **Testing:** Jest, Supertest
- **Seguridad:** JWT, RBAC, Helmet, Express-rate-limit
- **Arquitectura:** Modular y escalable, seeds y middlewares reutilizables

---

## Arquitectura General

- **Backend:** Estructura modular con separación de dominios (auth, cursos, inscripciones, dashboard, pagos)
- **Frontend:** SPA profesional con rutas protegidas, guardias, hooks y flujos de usuario diferenciados
- **Comunicación:** API RESTful protegida por JWT y RBAC
- **Testing:** Cobertura básica de funcionalidades clave con conexión real a base de datos de desarrollo

---

## Instalación – Backend

1. Clona el repositorio y navega a la carpeta del backend:

   ```bash
   cd puente-abierto-api
   ```

2. Copia el archivo de entorno y configúralo:

   ```bash
   cp .env.example .env
   # Rellena tus valores reales de conexión PostgreSQL y JWT_SECRET
   ```

3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Configura y prepara la base de datos (estructura compatible con seed incluido).

5. Inicia el backend en desarrollo:

   ```bash
   npm run dev
   ```

   El seed automático carga usuarios y cursos de prueba.

---

## Instalación – Frontend

1. Navega a la carpeta del frontend:

   ```bash
   cd puente-abierto-frontend
   ```

2. Instala dependencias y ejecuta el frontend:

   ```bash
   npm install
   npm run dev
   ```

---

## Variables de Entorno

En `.env.example` encontrarás:

```
PORT=3000
DATABASE_URL=postgres://user:password@localhost:5432/puente_abierto
JWT_SECRET=your_super_secret_key
```

Configura los valores reales en `.env` antes de arrancar el backend.

---

## Usuarios de Prueba (Seed)

- **Admin:** admin@puente.com / admin123 (rol: admin)
- **Alumno:** user1@puente.com / 123456
- **Alumno:** user2@puente.com / 123456
- **Alumno:** user3@puente.com / 123456

---

## Seguridad Implementada

- **JWT** autenticación robusta para todas las operaciones sensibles
- **RBAC** control de acceso por roles en rutas protegidas
- **Helmet** y **Rate Limit** en todos los endpoints
- **Validación y manejo global de errores**
- **Logger propio para auditoría básica**

---

## Cómo ejecutar tests

Desde la raíz del backend:

```bash
npm test
```

Los tests usan Jest y Supertest, cubren login, acceso a cursos, inscripciones y dashboard administrativo.
Las conexiones y recursos se cierran correctamente tras la ejecución.

---

## Estructura de Carpetas

```
puente-abierto-api/
  src/
    app.js
    server.js
    config/
    modules/
    middlewares/
    database/
  .env
  .env.example
  package.json
  README.md
  tests/
    auth.test.js
    courses.test.js
    enrollments.test.js
    dashboard.test.js

puente-abierto-frontend/
  src/
    ...
```

---

## Fases Académicas Completadas

- Análisis funcional y de requisitos ✔
- Diseño técnico y arquitectura modular ✔
- Implementación backend y frontend modular ✔
- Gestión de autenticación, roles y seeds ✔
- Seguridad HTTP y límites de acceso ✔
- Testing automático de API✔
- Documentación técnica y conclusiones ✔

---

## Capturas de Pantalla

![home](capturas/home.png)
![login](capturas/login.png)
![inscripcion](capturas/inscripcion.png)
![miscursos](capturas/miscursos.png)
![admin](capturas/admin.png)


---

## Notas y soporte

- Este software es solo para uso académico/didáctico.
- No apto para producción sin auditar y adaptar.
- Para restaurar datos de prueba, elimina registros y ejecuta `npm run dev`.
- Código preparado para exposiciones, exámenes y defensa académica.

---
