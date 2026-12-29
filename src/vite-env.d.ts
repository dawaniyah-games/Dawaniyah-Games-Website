/// <reference types="vite/client" />

/// <reference path="./types/assets.d.ts" />

declare module '*.png' {
	const src: string;
	export default src;
}

declare module '*.jpg' {
	const src: string;
	export default src;
}

declare module '*.jpeg' {
	const src: string;
	export default src;
}

declare module '*.webp' {
	const src: string;
	export default src;
}

/** Set in vite.config.ts: the game wikis that are part of this build. */
declare const __WIKI_PAGES__: string[];
