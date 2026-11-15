import { defineEcConfig } from '@astrojs/starlight/expressive-code';

export default defineEcConfig({
	customizeTheme(theme) {
		if (theme.name !== 'vitesse-dark') return;
		const neutral = (value) => (typeof value === 'string' ? value.replace(/#dbd7ca/gi, '#dedede') : value);
		theme.fg = neutral(theme.fg);
		for (const key in theme.colors) theme.colors[key] = neutral(theme.colors[key]);
		for (const rule of theme.settings) {
			if (rule.settings?.foreground) rule.settings.foreground = neutral(rule.settings.foreground);
		}
	},
});