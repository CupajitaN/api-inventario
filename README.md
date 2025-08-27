# Inventario API (Node.js + Express + Sequelize + PostgreSQL)

API REST para gestión de inventario con **roles (ADMIN / CLIENTE)**, **compras**, **facturas** e **historial**.
Incluye puntos extra: **validaciones**, **logs**, **manejo de errores** y **Swagger UI**.

---

##
- Node.js + Express
- Sequelize ORM
- PostgreSQL
- JWT Auth
- express-validator (validaciones)
- winston + morgan (logs)
- Swagger (documentación)

---

## 
- Node 18+
- PostgreSQL 13+
- Git (opcional)
- DBeaver/pgAdmin (opcional)

---

## 

1. Clonar el repo (o copiar archivos)
2. Instalar dependencias:
   ```bash
   npm i
   ```

3. Crear `.env` en la raíz (o copiar desde `.env.example`):
   ```env
   NODE_ENV=development
   PORT=3000
   JWT_SECRET=secretito-cambia-esto

   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=inventario_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   ```

4. Configurar Sequelize en `src/config/config.js` para leer variables del `.env` 

5. Crear base de datos y migrar:
   ```bash
   npx sequelize-cli db:create
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

6. Levantar el servidor:
   ```bash
   npm run dev
   # API en http://localhost:3000
   # Docs en http://localhost:3000/docs