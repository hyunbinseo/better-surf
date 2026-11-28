import { globSync } from 'node:fs';
import { resolve } from 'node:path';

// One ruleset per directory, not per file: Firefox silently ignores every
// static ruleset past the 20th (Chrome allows 50). Priority is global, so
// merging files doesn't change which rule wins.
export const dnrRulesets = (['sites', 'blocklists'] as const).map((name) => {
	const cwd = resolve(import.meta.dirname, name);
	return {
		name,
		paths: globSync('*.ts', { cwd, exclude: ['*.test.ts'] }) // relative to cwd
			.sort()
			.map((file) => resolve(cwd, file)), // absolute
	};
});
