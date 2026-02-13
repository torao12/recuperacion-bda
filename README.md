# 📊 DataCorp: SQL Analytics Dashboard

Este proyecto es un **Dashboard de Analítica Avanzada** diseñado para la visualización de métricas de negocio mediante **Vistas Materializadas** en PostgreSQL. La aplicación utiliza una arquitectura moderna basada en **Next.js 14** (App Router) y está completamente contenerizada con **Docker**.

---

## 🎨 Identidad Visual (Paleta de Colores)
El sistema implementa una paleta de colores corporativa para garantizar una interfaz limpia y profesional:

* **Navy (#2F4156)**: Utilizado en el encabezado de las tablas y la barra de navegación.
* **Teal (#567C8D)**: Aplicado en botones de acción y elementos de énfasis.
* **Sky Blue (#C8D9E6)**: Usado para bordes de celdas y separadores visuales.
* **Beige (#F5EFEB)**: Color de fondo principal para mejorar la legibilidad.
* **White (#FFFFFF)**: Fondo de tarjetas y cuerpo de tablas.

---

## 📂 Estructura del Proyecto
La organización de archivos asegura que Docker inicialice la base de datos en el orden lógico requerido:

```text
RECUPERACION-BDA/
├── db/                         # Scripts de Base de Datos
│   ├── 01_schema.sql           # Creación de tablas base
│   ├── 02_seed.sql             # Carga de datos de prueba
│   ├── 03_reports_vw.sql       # Definición de las 5 Vistas SQL
│   ├── 04_indexes.sql          # Optimización de rendimiento
│   └── 05_roles.sql            # Seguridad y roles de usuario
├── web/                        # Aplicación Next.js
│   ├── src/app/api/reports/    # Endpoints de Backend (API)
│   ├── src/app/reports/        # Páginas de Frontend (Vistas)
│   ├── src/app/globals.css     # Estilos CSS Puros (Sin Tailwind)
│   ├── src/lib/db.ts           # Conexión a Postgres (Pool)
│   └── src/lib/validations.ts  # Validaciones con Zod
└── docker-compose.yml          # Orquestación de contenedores

## Pasos para la ejecución del proyecto
1. Clonar el repositorio de github 
2. Crear un archivo .env en donde insertemos las variables de entorno necesarias
3. Levantar el contenedor de Docker con el proyecto con el comando docker compose up --build