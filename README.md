# 🛒 E-Commerce Full-Stack (React + Firebase)

Aplicación web de comercio electrónico, arquitectura modular y servicios en la nube.

🔗 **Portfolio:** [sofia-alcaraz.vercel.app](https://sofia-alcaraz.vercel.app)

---

## ✨ Funcionalidades Principales

- **Autenticación de Usuarios:** Registro, inicio de sesión y gestión de sesiones del administrador.
- **Rutas Protegidas:** Control de acceso a vistas administrativas y de usuario mediante React Router.
- **CRUD Completo de Productos:** Creación, lectura, actualización y eliminación de artículos en tiempo real.
- **Carga de Imágenes en la Nube:** Subida y alojamiento de imágenes de productos integrada con la API de **ImgBB**.
- **Catálogo Dinámico y Navegación:** Filtrado, vista de detalle por ruta dinámica y carrito de compras con estado global.
- **Diseño Responsivo (Mobile-First):** Interfaz adaptada a dispositivos móviles, tablets y escritorio.

---

## 🛠️ Stack Tecnológico

### Front-End
- **React** (JSX, Hooks personalizados y nativos, Context API)
- **React Router** (rutas estáticas, dinámicas y protegidas)
- **Material UI (MUI)** *(migración e iteración sobre la base inicial en Styled Components y Bootstrap para lograr una UI más robusta y completa)*

### Back-End, Base de Datos y Servicios
- **Firebase Authentication** (gestión de usuarios)
- **Cloud Firestore** (base de datos NoSQL en tiempo real)
- **ImgBB API** (almacenamiento externo de imágenes)

### Herramientas y Despliegue
- **Git & GitHub** (control de versiones)
- **Vercel** (despliegue continuo)

---

## 🏗️ Arquitectura y Buenas Prácticas

El proyecto está estructurado siguiendo principios de separación de responsabilidades y reutilización:

- **Patrón Contenedor / Presentacional:** Separación clara entre la lógica de negocio/estado y los componentes visuales.
- **Estado Global con Context API:** Manejo centralizado de la sesión del usuario y del carrito de compras sin *prop drilling*.
- **Componentes Reutilizables:** Tarjetas de producto, formularios, modales y controles de navegación desacoplados.
- **Consumo de APIs Asíncrono:** Manejo de estados de carga (*loading*), errores y respuestas desde Firestore e ImgBB.

---

## 🚀 Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <NOMBRE_DEL_PROYECTO>
Luego: 
- npm install
- npm run dev
