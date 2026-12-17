/**
 * Вход `dmg-core graph` (`bun run graph`): документ графа приложения
 * `.dmg/graph.json`. Поставщиков графа сверх домена добавляй в `providers`.
 */
import type { GraphApp } from 'dmg-core/graph';
import { PizzeriaAppDef } from '../src/platform/domain/pizzeria.app';

export default { def: PizzeriaAppDef } satisfies GraphApp;
