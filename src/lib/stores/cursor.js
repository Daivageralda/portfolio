import { writable } from 'svelte/store';

export const cursorPosition = writable({ x: -100, y: -100 });
export const cursorScale = writable(1);
