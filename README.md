# BaseIA — Plataforma y Academia de Ingeniería de IA

Estructura modular separando **HTML**, **CSS**, **JavaScript** (datos, estado y módulos por sección) y **Base de Datos** (esquema PostgreSQL + datos semilla JSON).

## Estructura del Proyecto

```text
BaseIA/
├── index.html                  # Punto de entrada principal (SPA)
├── css/
│   └── styles.css              # Estilos personalizados, navegación y reglas de impresión
├── js/
│   ├── store.js                # Persistencia localStorage + Backup Export/Import JSON
│   ├── app.js                  # Orquestador, navegación, cronómetro, plan Free/Pro y RGPD
│   ├── data/
│   │   ├── curriculum.js       # 10 niveles del itinerario y módulos del Nivel 1
│   │   ├── radar.js            # Fuentes técnicas verificables de Radar IA
│   │   └── career.js           # 4 perfiles profesionales de Career Path
│   └── modules/
│       ├── academia.js         # Academia IA, ejercicios y evaluaciones adaptativas (<70%)
│       ├── aprendizaje.js      # Dashboard Mi Aprendizaje, KPIs, apuntes y certificado
│       ├── laboratorio.js      # Laboratorio de proyectos y exportación README.md
│       ├── radar.js            # Filtros y vista de Radar IA
│       ├── career.js           # Selector y progreso real de Career Path
│       └── tutor.js            # Tutor IA (5 modos + contexto dinámico listo para FastAPI)
└── database/
    ├── schema.sql              # Esquema relacional PostgreSQL para futura migración a backend
    └── seed_data.json          # Datos iniciales en JSON
```

## Cómo ejecutar en local o desplegar en Netlify

1. **En local:** Abre `index.html` directamente en tu navegador (o usa Live Server en VS Code). No requiere paso de compilación ni servidores externos para funcionar.
2. **En Netlify:** Sube esta carpeta a tu repositorio privado de GitHub (`samuelmc98/BaseAI`) y conéctalo a Netlify dejando el directorio de publicación en `/` (raíz).
