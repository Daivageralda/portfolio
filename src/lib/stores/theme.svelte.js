import { browser } from '$app/environment';

function createThemeStore() {
	let currentTheme = $state(
		browser ? (localStorage.getItem('theme') || 'light') : 'light'
	);

	return {
		get current() {
			return currentTheme;
		},
		toggle: () => {
			currentTheme = currentTheme === 'light' ? 'dark' : 'light';
			if (browser) {
				localStorage.setItem('theme', currentTheme);
			}
		},
		set: (theme) => {
			currentTheme = theme;
			if (browser) {
				localStorage.setItem('theme', theme);
			}
		}
	};
}

export const theme = createThemeStore();
