import { defineEcConfig, ExpressiveCodeTheme } from '@astrojs/starlight/expressive-code';

const intellijDark = new ExpressiveCodeTheme({
	name: 'intellij-dark',
	type: 'dark',
	colors: {
		'editor.background': '#121212',
		'editor.foreground': '#bcbec4',
		'tab.activeBackground': '#121212',
		'editorGroupHeader.tabsBackground': '#121212',
	},
	settings: [
		{ settings: { foreground: '#bcbec4' } },
		{
			name: 'Keywords',
			scope: [
				'keyword',
				'storage.modifier',
				'storage.type.primitive',
				'constant.language',
				'variable.language',
			],
			settings: { foreground: '#cf8e6d' },
		},
		{
			name: 'Operators (not keywords in IntelliJ)',
			scope: ['keyword.operator', 'storage.type.function.arrow'],
			settings: { foreground: '#bcbec4' },
		},
		{ name: 'Strings', scope: ['string'], settings: { foreground: '#6aab73' } },
		{ name: 'Numbers', scope: ['constant.numeric'], settings: { foreground: '#2aacb8' } },
		{ name: 'Comments', scope: ['comment'], settings: { foreground: '#7a7e85' } },
		{ name: 'Javadoc', scope: ['comment.block.javadoc'], settings: { foreground: '#5f826b', fontStyle: 'italic' } },
		{
			name: 'Annotations',
			scope: ['storage.type.annotation', 'punctuation.definition.annotation'],
			settings: { foreground: '#b3ae60' },
		},
		{
			name: 'Method declarations',
			scope: ['meta.method.identifier entity.name.function'],
			settings: { foreground: '#56a8f5' },
		},
		{
			name: 'Fields (accessed, and declared in the class body)',
			scope: ['variable.other.object.property', 'meta.class.body variable.other.definition', 'support.type.property-name'],
			settings: { foreground: '#c77dbb' },
		},
		{
			name: 'Local variables (declared inside a method)',
			scope: ['meta.method.body variable.other.definition'],
			settings: { foreground: '#bcbec4' },
		},
	],
});

export default defineEcConfig({
	themes: [intellijDark, 'vitesse-light'],
});