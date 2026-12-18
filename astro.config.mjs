import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import starlightTags from 'starlight-tags';
import starlightImageZoom from 'starlight-image-zoom';
import starlightThemeRapide from 'starlight-theme-rapide';
import starlightMarkdownBlocks from 'starlight-markdown-blocks';
import { asides } from './src/asides.mjs';

export default defineConfig({
	site: 'https://docs.meowtils.dev',
	redirects: {
		'/guides/installation': '/installation',
	},
	markdown: { processor: unified() },
	integrations: [
		starlight({
			title: 'Meowtils Documentation',
			description: 'Official documentation for Meowtils.',
			logo: { src: './src/content/docs/assets/meowtils.png' },
			favicon: '/meowtils.png',
			pagination: false,
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.meowtils.dev/meowtils.png' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
				{ tag: 'meta', attrs: { name: 'author', content: 'tatp' } },
				{
					tag: 'script',
					content: `document.addEventListener('click', (e) => {
	const a = e.target.closest('.sl-anchor-link');
	if (!a || !navigator.clipboard) return;
	e.preventDefault();
	navigator.clipboard.writeText(a.href).then(
		() => history.replaceState(null, '', a.hash),
		() => { location.hash = a.hash; }
	);
});`,
				},
			],
			social: [
				{ icon: 'github', label: 'Meowtils Repository', href: 'https://github.com/femboytatp/meowtils' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/XVrHPaMGGv' },
				{ icon: 'external', label: 'Meowtils Website', href: 'https://meowtils.dev/' },
			],
			customCss: [
				'@fontsource/roboto/400.css',
				'@fontsource/roboto/500.css',
				'@fontsource/roboto/700.css',
				'@fontsource/roboto-mono/400.css',
				'./src/styles/color.css',
				'./src/styles/extra.css',
				'./src/styles/tweaks.css',
			],
			components: {
				PageTitle: './src/components/PageTitle.astro',
				Footer: './src/components/Footer.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				SiteTitle: './src/components/SiteTitle.astro',
			},
			plugins: [
				starlightTags(),
				starlightImageZoom(),
				starlightMarkdownBlocks({ blocks: asides }),
				starlightThemeRapide(),
			],
			sidebar: [
			{ label: 'Introduction', link: '/' },
			{ label: 'Installation', slug: 'installation' },
			{ label: 'Changelog', slug: 'changelog' },
			{
				label: 'Guides',
				collapsed: true,
				items: [
					{ label: 'Basic Usage', slug: 'guides/basic-usage' },
					{ label: 'Server Safety', slug: 'guides/server-safety' },
				],
			},
			{
				label: 'Modules',
				collapsed: true,
				items: [
					{
						label: 'Meowtils',
						collapsed: true,
						items: [
							{ label: 'GUI', slug: 'modules/meowtils/gui' },
							{ label: 'Settings', slug: 'modules/meowtils/settings' },
							{ label: 'Config', slug: 'modules/meowtils/config' },
							{ label: 'Teams', slug: 'modules/meowtils/teams' },
							{ label: 'Icons', slug: 'modules/meowtils/icons' },
						],
					},
					{ label: 'Hypixel', collapsed: true, items: [{ autogenerate: { directory: 'modules/hypixel' } }] },
					{ label: 'Skywars', collapsed: true, items: [{ autogenerate: { directory: 'modules/skywars' } }] },
					{ label: 'Bedwars', collapsed: true, items: [{ autogenerate: { directory: 'modules/bedwars' } }] },
					{ label: 'Render', collapsed: true, items: [{ autogenerate: { directory: 'modules/render' } }] },
					{ label: 'Antisnipe', collapsed: true, items: [{ autogenerate: { directory: 'modules/antisnipe' } }] },
					{ label: 'Utility', collapsed: true, items: [{ autogenerate: { directory: 'modules/utility' } }] },
					{ label: 'Advanced', collapsed: true, items: [{ autogenerate: { directory: 'modules/advanced' } }] },
				],
			},
			{
				label: 'Other Features',
				collapsed: true,
				items: [
					{ label: 'Auto Updates', slug: 'other/auto-updates' },
					{ label: 'Commands', slug: 'other/commands' },
					{
						label: 'Lists',
						collapsed: true,
						items: [
							{ label: 'Blacklist', slug: 'other/lists/blacklist' },
							{ label: 'Safelist', slug: 'other/lists/safelist' },
							{ label: 'Friends', slug: 'other/lists/friends' },
						],
					},
				],
			},
			{
				label: 'Extensions',
				collapsed: true,
				items: [
					{ label: 'Introduction', slug: 'extensions/introduction' },
					{ label: 'How To Setup', slug: 'extensions/setup' },
					{ label: 'Entrypoint', slug: 'extensions/entrypoint' },
					{
						label: 'Events',
						collapsed: true,
						items: [
							{ label: 'Overview', slug: 'extensions/events' },
							{ label: 'Client Tick', slug: 'extensions/events/clienttickevent' },
							{ label: 'Render Tick', slug: 'extensions/events/rendertickevent' },
							{ label: 'Chat Received', slug: 'extensions/events/chatreceivedevent' },
							{ label: 'Key Input', slug: 'extensions/events/keyinputevent' },
							{ label: 'Mouse Input', slug: 'extensions/events/mouseinputevent' },
							{ label: 'Gui Open', slug: 'extensions/events/guiopenevent' },
							{ label: 'Slot Click', slug: 'extensions/events/slotclickevent' },
							{ label: 'World Event', slug: 'extensions/events/worldevent' },
							{ label: 'Player Interact', slug: 'extensions/events/playerinteractevent' },
							{ label: 'Attack Entity', slug: 'extensions/events/attackentityevent' },
							{ label: 'Entity Join World', slug: 'extensions/events/entityjoinworldevent' },
							{ label: 'Receive Packet', slug: 'extensions/events/receivepacketevent' },
							{ label: 'Send Packet', slug: 'extensions/events/sendpacketevent' },
							{ label: 'Render Game Overlay', slug: 'extensions/events/rendergameoverlayevent' },
							{ label: 'Render World Last', slug: 'extensions/events/renderworldlastevent' },
							{ label: 'Render String', slug: 'extensions/events/renderstringevent' },
							{ label: 'Render Player', slug: 'extensions/events/renderplayerevent' },
							{ label: 'Movement Input Update', slug: 'extensions/events/movementinputupdateevent' },
						],
					},
					{
						label: 'Basic',
						collapsed: true,
						items: [
							{ label: 'Send Message', slug: 'extensions/basic/send-message' },
							{ label: 'Notification', slug: 'extensions/basic/notification' },
							{ label: 'Commands', slug: 'extensions/basic/commands' },
							{ label: 'Prefix', slug: 'extensions/basic/prefix' },
						],
					},
					{
						label: 'Render',
						collapsed: true,
						items: [
							{ label: 'HUD Text', slug: 'extensions/render/hud-text' },
							{ label: 'Entity ESP', slug: 'extensions/render/entity-esp' },
							{ label: 'Slot Background', slug: 'extensions/render/slot-background' },
							{ label: 'Name Icons', slug: 'extensions/render/name-icons' },
							{ label: 'Item Icons', slug: 'extensions/render/item-icons' },
						],
					},
					{
						label: 'Module',
						collapsed: true,
						items: [
							{ label: 'Setup', slug: 'extensions/gui/module' },
							{
								label: 'Components',
								collapsed: true,
								items: [
									{ label: 'Toggle', slug: 'extensions/gui/components/togglecomponent' },
									{ label: 'Check', slug: 'extensions/gui/components/checkcomponent' },
									{ label: 'Mode', slug: 'extensions/gui/components/modecomponent' },
									{ label: 'Slider', slug: 'extensions/gui/components/slidercomponent' },
									{ label: 'Text', slug: 'extensions/gui/components/textcomponent' },
									{ label: 'Color', slug: 'extensions/gui/components/colorcomponent' },
									{ label: 'Saturation', slug: 'extensions/gui/components/saturationcomponent' },
									{ label: 'Brightness', slug: 'extensions/gui/components/brightnesscomponent' },
									{ label: 'Opacity', slug: 'extensions/gui/components/opacitycomponent' },
									{ label: 'Bind', slug: 'extensions/gui/components/bindcomponent' },
									{ label: 'Button', slug: 'extensions/gui/components/buttoncomponent' },
									{ label: 'Expand', slug: 'extensions/gui/components/expandcomponent' },
								],
							},
							{
								label: 'Overrides',
								collapsed: true,
								items: [
									{ label: 'Enable', slug: 'extensions/gui/overrides/on-enable' },
									{ label: 'Disable', slug: 'extensions/gui/overrides/on-disable' },
									{ label: 'Reset', slug: 'extensions/gui/overrides/on-reset' },
									{ label: 'Hud Editor', slug: 'extensions/gui/overrides/hud-editor' },
								],
							},
							{ label: 'Extras', slug: 'extensions/gui/extras' },
						],
					},
					{
						label: 'Config',
						collapsed: true,
						items: [
							{ label: 'Saving Values', slug: 'extensions/config/saving-values' },
							{ label: 'Reading Values', slug: 'extensions/config/reading-values' },
							{ label: 'Modifying Values', slug: 'extensions/config/modifying-values' },
						],
					},
					{
						label: 'Util',
						collapsed: true,
						items: [
							{ label: 'Session', slug: 'extensions/util/session' },
							{ label: 'Team', slug: 'extensions/util/team' },
							{ label: 'Color', slug: 'extensions/util/color' },
							{ label: 'Delayed Task', slug: 'extensions/util/delayed-task' },
							{ label: 'Click', slug: 'extensions/util/click' },
							{ label: 'Sound', slug: 'extensions/util/sound' },
							{ label: 'Scoreboard', slug: 'extensions/util/scoreboard' },
							{ label: 'Extra', slug: 'extensions/util/extra' },
						],
					},
				],
			},
			{
				label: 'Support',
				collapsed: true,
				items: [
					{ label: 'Overview', slug: 'support' },
					{ label: 'Safety', slug: 'support/safety' },
					{ label: 'Request Help', slug: 'support/request-help' },
					{ label: 'Report Bug', slug: 'support/report-bug' },
					{ label: 'Suggest Feature', slug: 'support/suggest-feature' },
					{
						label: 'Extra',
						collapsed: true,
						items: [
							{ label: 'License', slug: 'support/extra/license' },
						],
					},
				],
			},
			],
		}),
	],
});
