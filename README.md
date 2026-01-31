# Bebidas React TypeScript

Una aplicación web moderna para buscar y descubrir recetas de bebidas. Creada con React, TypeScript y Vite.

## Descripción

Esta aplicación permite a los usuarios buscar recetas de bebidas por nombre o ingredientes. También cuenta con una sección para guardar tus bebidas favoritas y una función experimental que utiliza IA para generar nuevas ideas de recetas.

## Tecnologías Utilizadas

- **React:** Biblioteca para construir interfaces de usuario.
- **TypeScript:** Superset de JavaScript que añade tipado estático.
- **Vite:** Herramienta de frontend para un desarrollo y build extremadamente rápido.
- **Zustand:** Manejador de estado simple y rápido para React.
- **React Router:** Para la navegación y el enrutamiento en la aplicación.
- **Axios:** Cliente HTTP para realizar peticiones a la API de recetas.
- **Zod:** Librería para validación de esquemas y tipos.
- **Tailwind CSS:** Framework de CSS para un diseño rápido y personalizable.
- **Headless UI:** Componentes de UI completamente accesibles y sin estilos.
- **Heroicons:** Iconos SVG de alta calidad.
- **OpenRouter AI SDK:** Para la integración con modelos de lenguaje de IA.

## Cómo Empezar

Sigue estos pasos para levantar el proyecto en tu máquina local.

### Prerrequisitos

- [Node.js](https://nodejs.org/) (versión 20 o superior)
- [pnpm](https://pnpm.io/installation) (recomendado)

### Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/bebidas-react-typescript.git
   ```
2. Navega al directorio del proyecto:
   ```bash
   cd bebidas-react-typescript
   ```
3. Instala las dependencias:
   ```bash
   pnpm install
   ```

### Ejecutar en Desarrollo

Para iniciar el servidor de desarrollo, ejecuta:

```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Build de Producción

Para crear una versión optimizada para producción, ejecuta:

```bash
pnpm build
```

Los archivos compilados se guardarán en el directorio `dist/`.

## Scripts Disponibles

- `pnpm dev`: Inicia el servidor de desarrollo.
- `pnpm build`: Compila la aplicación para producción.
- `pnpm lint`: Ejecuta el linter para revisar el código.
- `pnpm preview`: Inicia un servidor local para previsualizar el build de producción.