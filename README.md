# 🏠 DrivePoint API - Sistema de Gestión de Propiedades (Real Estate)

¡Bienvenido a **NexusProp API**! Una solución backend robusta, escalable y segura para la administración, venta y arrendamiento de bienes raíces. Este proyecto ha sido construido utilizando una arquitectura por capas en **Node.js** con **Express**, persistencia en **PostgreSQL** mediante el ORM **Prisma**, y validaciones estrictas con **Zod**.

---

## 👥 Integrantes y Colaboración
* **Integrante 1:** [Tu Nombre / @tu_usuario_github]
* **Integrante 2:** [Nombre de tu Pareja / @su_usuario_github]

*Nota: El trabajo colaborativo y la división de tareas se encuentra respaldado por el historial de commits en este repositorio.*

---

## 🛠️ Stack Tecnológico & Decisiones Técnicas

* **Entorno de Ejecución:** Node.js (v18+)
* **Framework Web:** Express.js
* **Base de Datos:** PostgreSQL (alojado en Supabase / Local)
* **ORM:** Prisma (elegido por su excelente tipado automático y facilidad para realizar migraciones estructuradas).
* **Autenticación:** JSON Web Tokens (JWT) mediante `jsonwebtoken`.
* **Validación de Datos:** Zod (implementado como middleware interceptor para asegurar la integridad del Body, Params y Query Params antes de tocar la base de datos).

---

## 🏗️ Arquitectura del Proyecto

El proyecto sigue una **Arquitectura de Capas (Layered Architecture)** para separar estrictamente las responsabilidades:

```text
src/
├── config/             # Configuración del cliente de Prisma y entorno
├── controllers/        # Controladores HTTP (reciben req, delegan lógica, envían res)
├── services/           # Lógica de negocio y queries hacia la base de datos
├── routes/             # Enrutamiento de la API con prefijo /api/v1
├── middlewares/        # Guardianes de seguridad (JWT) y validadores (Zod)
├── utils/              # Esquemas de validación de datos
└── app.js              # Configuración y arranque de Express