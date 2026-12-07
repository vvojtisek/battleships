import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['packages/*/test/**/*.test.{ts,tsx}', 'apps/*/test/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: [
        'packages/engine/src/**/*.ts',
        'apps/server/src/**/*.ts',
        'apps/web/src/**/*.{ts,tsx}',
      ],
      exclude: [
        '**/index.ts',
        '**/main.ts',
        'apps/web/src/main.tsx',
        'apps/web/src/game/game.worker.ts',
        'apps/web/src/vite-env.d.ts',
      ],
      thresholds: {
        'packages/engine/src/**': { statements: 95, branches: 95, functions: 95, lines: 99 },
        'apps/server/src/**': { statements: 70, branches: 60, functions: 80, lines: 75 },
        'apps/web/src/**': { statements: 25, branches: 35, functions: 35, lines: 25 },
        'apps/web/src/components/{AppNav,Battle,Board,FleetPlacement,MainMenu,MatchFrame}.tsx': {
          statements: 65,
          branches: 45,
          functions: 20,
          lines: 65,
        },
        'apps/web/src/profile/**': { statements: 65, branches: 65, functions: 90, lines: 65 },
      },
    },
  },
});
