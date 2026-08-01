<div align="center">

  # 🚀 Portafolio Web Personal — Juan Diego Rincón Urdaneta

  **Ingeniero de Sistemas | Full-Stack Developer & DevOps Specialist**

  [![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-~6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
  [![CSS3](https://img.shields.io/badge/CSS3-Animaciones-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./ANIMACIONES.md)

  *Portafolio profesional con diseño dark theme, glass-morphism, animaciones CSS puras, paginación de proyectos y filtrado por etiquetas.*

</div>

---

## 📌 Acerca del Proyecto

Este repositorio contiene la arquitectura web de mi portafolio profesional. El objetivo principal de la aplicación es transmitir mi perfil técnico integral como **Ingeniero de Sistemas**, combinando dos grandes pilares:

1. **Desarrollo Full-Stack**: Construcción de software robusto con Laravel, React, PHP, JavaScript y ERP Odoo.
2. **Infraestructura & Servidores**: Gestión y despliegue en entornos seguros con Proxmox VE, firewalls pfSense, servidores Linux y optimización SQL.

---

## ✨ Características Principales

- ⚡ **Alto Rendimiento**: Desarrollado sobre Vite + React 19 para tiempos de carga instantáneos.
- 🎨 **Animaciones y Micro-interacciones (CSS Puro)**: Efectos de elevación (`hover-lift`), zoom en imágenes, transiciones suaves y animaciones escalonadas de entrada sin dependencias pesadas (ver [ANIMACIONES.md](./ANIMACIONES.md)).
- 📱 **Diseño Responsive & Fluid**: Adaptación adaptable a escritorios, tablets y dispositivos móviles usando Grid de Bootstrap 5.
- 📂 **Arquitectura Modular basada en Datos (JSON Data-driven)**: Habilidades y proyectos gestionados mediante archivos JSON estructurados, permitiendo actualizaciones rápidas sin tocar el código fuente.
- 🔍 **Paginación y Filtrado**: Proyectos organizados 5 por página con filtro por etiquetas, contador de resultados y navegación entre páginas.
- 🌀 **Estados de Carga y Vacíos**: Skeleton loading en proyectos, empty states con iconos en todas las secciones para una experiencia fluida.
- 🪟 **Glass-morphism**: Tarjetas con fondos oscuros semitransparentes, barras de acento con gradiente y sombras suaves.
- 🔗 **Footer Mejorado**: Barra decorativa con gradiente, iconos de redes sociales (GitHub, LinkedIn, Email, CV) y año dinámico.

---

## 🛠️ Tecnologías Utilizadas

| Categoría | Tecnologías / Herramientas |
|---|---|
| **Core Frontend** | React 19.2, TypeScript ~6.0, HTML5, CSS3 |
| **Estilos & UI** | Bootstrap 5.3, Bootstrap Icons |
| **Empaquetador & Dev** | Vite 8.1, ESLint, Node.js |
| **Estilo & Animación** | CSS Keyframes, CSS Transitions, Custom Properties |

---

## 📂 Estructura del Proyecto

```text
myportafolio/
├── src/
│   ├── assets/              # Recursos estáticos e imágenes
│   ├── components/          # Componentes UI reutilizables
│   │   ├── HeaderTop.tsx    # Cabecera principal y tarjeta de contacto
│   │   └── Footer.tsx       # Pie de página con iconos sociales
│   ├── data/                # Fuentes de datos JSON
│   │   ├── skills.json      # Catálogo de tecnologías y habilidades
│   │   └── projects.json    # Registro de proyectos
│   ├── layout/              # Estructuras de disposición de página
│   │   └── MainLayout.tsx   # Layout envolvente principal
│   ├── pages/               # Secciones y vistas principales
│   │   ├── SummaryPage.tsx          # Resumen profesional y pilares
│   │   ├── AddicionalSkillsPage.tsx # Tarjetas de tecnologías
│   │   └── ProjectsPage.tsx         # Catálogo de proyectos (paginación + filtros)
│   ├── App.tsx              # Componente raíz
│   ├── main.tsx             # Punto de entrada de la app
│   └── index.css            # Estilos globales y sistema de animaciones CSS
├── ANIMACIONES.md           # Documentación técnica de animaciones CSS
├── package.json             # Dependencias y scripts del proyecto
└── README.md                # Documentación principal del repositorio
```

---

## 🚀 Instalación y Despliegue Local

Sigue estos pasos para ejecutar el proyecto localmente en tu entorno de desarrollo:

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/myportafolio.git
cd myportafolio
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar servidor de desarrollo
```bash
npm run dev
```
Accede en tu navegador a la URL indicada (por defecto: `http://localhost:5173/`).

### 4. Compilar para producción
```bash
npm run build
```

---

## ⚙️ Gestión de Datos (JSON)

El contenido de las habilidades y los proyectos se desacopla de los componentes mediante la carpeta `src/data/`:

- **Habilidades (`src/data/skills.json`)**: Define cada tecnología con su nivel e icono correspondiente.
- **Proyectos (`src/data/projects.json`)**: Almacena los proyectos a mostrar. Soporta paginación automática (5 por página) y filtrado por etiquetas. Las imágenes pueden ser URLs externas; si se dejan vacías o falla la carga, se muestra un placeholder decorativo con gradiente.

---

## 📖 Documentación Adicional

- 🎬 [ANIMACIONES.md](./ANIMACIONES.md): Guía y referencia técnica de las clases de utilidad y keyframes CSS desarrollados para el portafolio.

---

<div align="center">
  <sub>Desarrollado con ❤️ por <strong>Juan Diego Rincón Urdaneta</strong></sub>
</div>
