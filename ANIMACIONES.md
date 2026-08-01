# 🎬 Documentación de Animaciones y Micro-interacciones (CSS Puro)

Documentación oficial de las animaciones sutiles y micro-interacciones implementadas en el portafolio utilizando **CSS Puro** (sin dependencias adicionales).

---

## 🚀 Resumen Técnico

Todas las animaciones están centralizadas en [src/index.css](file:///c:/Users/juand/Desktop/react/myportafolio/myportafolio/src/index.css) y aprovechan la aceleración por hardware con la propiedad CSS `transform` y la función de tiempo `cubic-bezier(0.16, 1, 0.3, 1)` para lograr movimiento natural y fluido a 60fps.

---

## 🎨 Clases de Utilidad Disponibles

### 1. Animaciones de Carga y Entrada (Fade In Up)
Permiten que los componentes o secciones aparezcan suavemente desde abajo hacia arriba al cargar la página.

| Clase CSS | Descripción | Retraso (Delay) |
|---|---|---|
| `.animate-fade-in-up` | Activa el efecto de elevación y opacidad (0.6s). | 0s |
| `.animate-delay-1` | Aplica un retardo de 0.15 segundos. | 0.15s |
| `.animate-delay-2` | Aplica un retardo de 0.30 segundos. | 0.30s |
| `.animate-delay-3` | Aplica un retardo de 0.45 segundos. | 0.45s |

**Ejemplo de uso:**
```tsx
<div className="row animate-fade-in-up animate-delay-1">
  {/* Contenido */}
</div>
```

---

### 2. Micro-interacciones en Hover (Mouse encima)

| Clase CSS | Elemento sugerido | Efecto al pasar el cursor |
|---|---|---|
| `.hover-lift` | Tarjetas de proyectos, tarjetas de skills, bloques informativos | La tarjeta se eleva 5px (`translateY(-5px)`) y su sombra aumenta. |
| `.img-zoom-container` | Contenedores de imágenes de proyectos | Al pasar el cursor sobre la tarjeta, la imagen realiza un zoom suave del 6% (`scale(1.06)`). |
| `.icon-bounce` | Iconos de cabecera y títulos | El icono realiza una rotación leve (6°) y crece un 20% (`scale(1.2)`). |
| `.social-icon-btn` | Iconos sociales (GitHub, LinkedIn, Email) y botones de proyectos | Se eleva 3px (`translateY(-3px)`), escala levemente y proyecta un brillo azul (`box-shadow`). |
| `.avatar-hover` | Foto de perfil del Header | Escala 4% (`scale(1.04)`) y muestra un resplandor azul ambiental (`box-shadow`). |
| `.badge-interactive` | Badges de tecnologías y niveles | Pequeño desplazamiento hacia arriba (`translateY(-2px)`). |

---

## 🛠️ Componentes donde se aplicaron

1. **[HeaderTop.tsx](file:///c:/Users/juand/Desktop/react/myportafolio/myportafolio/src/components/HeaderTop.tsx)**:
   - Entrada `.animate-fade-in-up` al cargar.
   - Foto con `.avatar-hover` (brillo y leve zoom).
   - Iconos sociales con `.social-icon-btn` (elevación y brillo al pasar el cursor).

2. **[SummaryPage.tsx](file:///c:/Users/juand/Desktop/react/myportafolio/myportafolio/src/pages/SummaryPage.tsx)**:
   - Entrada con retraso `.animate-delay-1`.
   - Tarjeta principal y bloques de pilares con `.hover-lift`.
   - Iconos de desarrollo e infraestructura con `.icon-bounce`.

3. **[AddicionalSkillsPage.tsx](file:///c:/Users/juand/Desktop/react/myportafolio/myportafolio/src/pages/AddicionalSkillsPage.tsx)**:
   - Entrada con retraso `.animate-delay-2`.
   - Tarjetas de tecnologías con `.hover-lift`.
   - Iconos de lenguaje/herramienta con `.icon-bounce`.
   - Badges de nivel con `.badge-interactive`.

4. **[ProjectsPage.tsx](file:///c:/Users/juand/Desktop/react/myportafolio/myportafolio/src/pages/ProjectsPage.tsx)**:
   - Entrada con retraso `.animate-delay-3`.
   - Tarjetas con `.hover-lift`.
   - Imágenes con `.img-zoom-container` para el zoom suave.
   - Botones de GitHub y Demo con `.social-icon-btn`.

---

## ⚙️ Cómo agregar animaciones a componentes futuros

Para aplicar animaciones en nuevos componentes que agregues más adelante:

```tsx
// Ejemplo para una nueva tarjeta
<div className="card hover-lift shadow-lg">
  <div className="img-zoom-container">
    <img src="..." alt="..." />
  </div>
  <div className="card-body">
    <i className="bi bi-star icon-bounce me-2"></i>
    <span className="badge badge-interactive bg-primary">Nuevo</span>
  </div>
</div>
```
