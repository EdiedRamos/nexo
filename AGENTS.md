# nexo

nexo es una aplicación en español para registrar comidas, entrenar en casa y seguir el progreso. Usa React, TypeScript y Next.js App Router. El alias `@/` apunta a `src/`.

## Dónde hacer cada cambio

| Ubicación | Responsabilidad |
| --- | --- |
| `src/types/index.ts` | Contratos compartidos para alimentos, ejercicios, sesiones y métricas. |
| `src/domain/` | Funciones puras para el balance calórico, las transiciones de entrenamiento y el filtrado del historial. Sus pruebas viven junto a la implementación. |
| `src/mocks/` | Datos de ejemplo en español para el panel de hoy, la despensa, el entrenamiento y el progreso. |
| `src/services/` | Repositorios y servicios que hoy devuelven datos de ejemplo. Las integraciones con Supabase, Gemini y Strava están pendientes. |
| `src/app/` | Pantallas, navegación y coordinación entre el estado, los servicios y la interfaz. |
| `src/components/` | Componentes de presentación agrupados por funcionalidad. Los controles reutilizables están en `ui/` y la estructura común en `layout/`. |
| `src/styles.css` | Tokens de color y estilos globales de Tailwind CSS. Mantén el tema oscuro Dark Bento OLED y usa sus tokens al añadir componentes. |

Al añadir funcionalidad, coloca los cálculos en el dominio y el acceso a datos en servicios. Algunas pantallas aún importan ejemplos directamente desde `src/mocks/`. Para compartir registros de comidas y sesiones entre pantallas, usa `useDiary` de `src/services/diary.tsx`. El diario se mantiene en memoria y se reinicia al recargar la página.

## Rutas y estado compartido

Hoy vive en `src/app/page.tsx`. Despensa, Entrenar, Sesión, Progreso y Perfil tienen su propio directorio con un `page.tsx`. Exporta los metadatos desde la página de servidor y usa componentes de cliente para el estado interactivo. La ruta `/sesion` lee el parámetro `ids` para iniciar los ejercicios seleccionados en el catálogo.

`src/app/layout.tsx` monta el diario y `AppShell` para compartirlos al navegar con `next/link` o `useRouter`. El diario conserva los registros mientras se cambia de página.

## Desarrollo y comprobaciones

| Comando | Uso |
| --- | --- |
| `bun run dev` | Inicia el servidor de desarrollo con Next.js. |
| `bun run test` | Ejecuta las pruebas de dominio y de pantallas con Vitest. |
| `bun run test:watch` | Vuelve a ejecutar las pruebas al editar archivos. |
| `bun run lint` | Comprueba el código con ESLint. |
| `bun run build` | Genera la compilación de producción. |

Usa `bun install --frozen-lockfile` para instalar las dependencias. Si añades una pantalla, comprueba su renderizado en `src/test/app-routing.test.tsx` y abre la URL directamente en el servidor local.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
