# nexo
PWA en Next.js para nutrición inteligente (despensa y fotos con IA) y entrenamiento en casa con temporizadores HUD, música y métricas.

Aplicación en español para registrar comidas, entrenar en casa y consultar el progreso. Usa Next.js App Router, React, TypeScript y Tailwind CSS.

## Desarrollo local

Usa Node.js 22 y Bun para instalar las versiones de `bun.lock`.

```sh
bun install --frozen-lockfile
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Ejecuta `npm test` para comprobar el dominio y las pantallas. Para probar la versión de producción con Webpack, ejecuta `npm run build` y después `npm start`.

Consulta la [guía del repositorio](AGENTS.md) para conocer la arquitectura y las convenciones del proyecto.
