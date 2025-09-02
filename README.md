# 🦖 Dinosaur API

Este proyecto es una **API REST** construida con **NestJS** y **SQLite3** como base de datos. Fue desarrollado como **ejemplo para un ejercicio de despliegue en Amazon EC2**.

## 🚀 Tecnologías usadas

- [NestJS](https://nestjs.com/) — Framework backend en Node.js
- [SQLite3](https://www.sqlite.org/index.html) — Base de datos embebida
- [TypeScript](https://www.typescriptlang.org/)

## ⚙️ Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/tuusuario/task-boards-api.git
cd task-boards-api
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Levantar el servidor en desarrollo

```bash
pnpm run start:dev
```

La API quedará disponible en:

```
http://localhost:3000
```

## 📖 Endpoints principales

### `GET /dinosaurs`

- Lista todos los dinosaurios.

### `GET /dinosaurs/:id`

- Obtiene un dinosaurio por su `id`.
- **Respuestas:**
  - ✅ 200 → Devuelve el dinosaurio
  - ❌ 404 → Dinosaurio no encontrado

### `POST /dinosaurs`

- Crea un nuevo dinosaurio.
- **Body (JSON):**

  ```json
  {
    "name": "Tyrannosaurus Rex",
    "period": "Cretaceous",
    "height": 4,
    "weight": 8000,
    "carnivore": true
  }
  ```

- **Respuestas:**
  - ✅ 201 → Dinosaurio creado
  - ❌ 400 → Datos inválidos

### `PUT /dinosaurs/:id`

- Actualiza un dinosaurio existente.
- **Body (JSON):**

  ```json
  {
    "name": "Velociraptor",
    "period": "Cretaceous",
    "height": 1.5,
    "weight": 15,
    "carnivore": true
  }
  ```

- **Respuestas:**
  - ✅ 200 → Dinosaurio actualizado
  - ❌ 404 → Dinosaurio no encontrado

### `DELETE /dinosaurs/:id`

- Elimina un dinosaurio.
- **Respuestas:**
  - ✅ 204 → Eliminado correctamente
  - ❌ 404 → Dinosaurio no encontrado
