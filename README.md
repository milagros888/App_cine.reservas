# 🎬 cinePRO · App de Reserva de Entradas de Cine

Aplicación web interactiva que simula la compra y reserva de entradas de cine para funciones en cartelera, con emisión de ticket digital. Proyecto desarrollado como práctica profesional para portfolio en el marco del **Taller de IA — AppDirect × Empujar**.

---

## 🌟 Características Principales y Criterios Cumplidos

### 1. 🎞️ Cartelera de Películas (Historia de Usuario 1 - HU1)
- Visualización de 5 películas con datos completos: póster en alta resolución, título, sinopsis, duración, calificación de edad y puntaje.
- Filtros interactivos por género (*Ciencia Ficción, Animación, Drama, Todas*) y barra de búsqueda en tiempo real.
- Selección interactiva de película con retroalimentación visual inmediata.

### 2. ⏰ Selección de Horario y Formato (Historia de Usuario 2 - HU2)
- Despliegue de funciones y horarios específicos por película (ej. *16:00 hs, 19:15 hs, 22:30 hs*).
- Información de formato de proyección (*2D Doblada, 3D Subtitulada, Sala IMAX, Sala Láser*).
- Posibilidad de cambiar de película o modificar el horario en cualquier momento.

### 3. 🎟️ Control de Entradas y Ticket Digital (Historia de Usuario 3 - HU3)
- Selector de cantidad de entradas con límites controlados (mínimo 1).
- Cálculo automático y en tiempo real del monto total a abonar.
- Confirmación de la reserva y generación de un **Ticket de Cine Digital** coleccionable con código de reserva único, detalles de la función, asignación de butacas y código de barras.
- Opciones para guardar/imprimir el comprobante o iniciar una nueva reserva.

---

## 🛠️ Tecnologías y Buenas Prácticas

- **HTML5 Semántico:** Estructura accesible y optimizada para SEO.
- **Tailwind CSS:** Diseño basado en clases de utilidad estándar de la industria, optimizando el tamaño del CSS propio a menos de 70 líneas de reglas complementarias.
- **Paleta de Diseño:** Modo oscuro cinematográfico con acento violeta institucional (`#873bcc`) y tipografías modernas (*Outfit* y *Montserrat*).
- **JavaScript Nativo (ES6+):** Gestión modular del estado, renderizado dinámico del DOM, validaciones y cálculos sin dependencias pesadas.
- **Despliegue Continuo en Vercel:** Listo para producción desde GitHub sin pasos de build requeridos.

---

## 📁 Estructura del Proyecto

```
App_cine.reservas/
├── index.html          # Estructura principal, cartelera, panel y modal del ticket
├── css/
│   ├── variables.css   # Variables principales y tokens de diseño (#873bcc)
│   └── style.css       # Estilos complementarios mínimos (muescas de ticket y fondos)
├── js/
│   ├── data.js         # Catálogo de películas, formatos y horarios
│   └── app.js          # Lógica interactiva con Tailwind CSS y control de eventos
└── README.md           # Documentación técnica y guía de presentación
```

---

## 🎤 Guía para la Presentación Final (Demo de 6 Minutos)

| Minuto | Tema a exponer | Puntos clave a mencionar |
| :--- | :--- | :--- |
| **Min 1** | **El problema y el usuario** | Explicar la necesidad de reservar entradas de cine de forma ágil e intuitiva sin fricción ni pantallas confusas en **cinePRO**. |
| **Min 1** | **MVP e Historias de Usuario** | Mencionar el cumplimiento de HU1 (cartelera), HU2 (horarios y formatos) y HU3 (cantidad y ticket digital). |
| **Min 2** | **Demo en Vivo** | Mostrar la app funcionando desde la URL pública de Vercel: filtrar películas, seleccionar una, cambiar cantidad de entradas y confirmar para ver el ticket digital. |
| **Min 1** | **Metodología y buenas prácticas** | Explicar el uso de **Tailwind CSS** para un código limpio y mantenible, y la iteración ordenada mediante prompts de IA. |
| **Min 1** | **Preguntas y conclusiones** | Espacio para feedback del mentor y próximos pasos (ej. añadir selección visual de butacas). |

---

*Desarrollado para el Taller de IA — AppDirect × Empujar 2026.*
