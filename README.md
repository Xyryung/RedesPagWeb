# Gruppe 6, sitio web promocional

Vite + React + TypeScript + Tailwind CSS + Framer Motion + React Router + Recharts.

## Cómo correrlo

```bash
npm install
npm run dev      # desarrollo
npm run build    # compilación de producción (carpeta dist/)
```

## Estructura

- `src/pages/`: Inicio (`/`), Nosotros (`/nosotros`), Servicios (`/servicios`)
- `src/components/interactive/`: explorador del edificio, patch panel, simulador de fallas, calculadora de VLAN, gráficas, matriz de cumplimiento, decodificador de etiquetas y cotizador
- `src/data/`: todos los datos del brief, tipados
- `src/assets/`: logo, topología y láminas

## Cotizador

La sección "Cotizar" está dentro de Servicios (`/servicios#cotizar`). El estimado es referencial: usa el precio del pliego de Brisas del Golf (USD 61,600 / 490 salidas) y 14 puntos por día de instalación. No envía datos a ningún sitio.

## Publicación en Netlify

El sitio se publica desde GitHub. Cada `git push` a la rama `main` vuelve a compilar y publicar.

- `netlify.toml`: comando de compilación (`npm run build`), carpeta publicada (`dist`), versión de Node (22) y cabeceras HTTP.
- `public/_redirects`: regla de SPA. Sin ella, recargar `/nosotros` o `/servicios` da error 404, porque esas rutas solo existen dentro de React.
- El sitio lleva `noindex` (meta y cabecera) para que no aparezca en buscadores; es temporal.

Para darlo de baja: en Netlify, *Project configuration → General → Delete project*.
