import { defineConfig } from 'vite-plus';

export default defineConfig({
	staged: {
		'*': 'vp check --fix',
	},
	fmt: {
		printWidth: 100,
		quoteProps: 'consistent',
		singleQuote: true,
		sortImports: { newlinesBetween: false },
		sortPackageJson: true,
		sortTailwindcss: { stylesheet: './src/entrypoints/popup/app.css' },
		trailingComma: 'all',
		useTabs: true,
	},
	lint: {
		options: {
			typeAware: true,
			typeCheck: true,
		},
		rules: {
			'vite-plus/prefer-vite-plus-imports': 'error',
			'vite-plus/vitest-matcher-types': 'error',
		},
		jsPlugins: [
			{
				name: 'vite-plus',
				specifier: 'vite-plus/oxlint-plugin',
			},
		],
	},
});
