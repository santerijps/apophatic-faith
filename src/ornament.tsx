import type { ComponentChildren } from "preact";

export function Cross() {
	return (
		<svg class="cross" viewBox="0 0 26 32" aria-hidden="true">
			<path d="M13 1v30M8 6h10M3 12h20M8 21l10 5" />
		</svg>
	);
}

/** Ornamental frame, after the headpieces of Byzantine manuscripts. */
export function Headpiece({ children }: { children: ComponentChildren }) {
	return (
		<section class="headpiece">
			<svg class="finial" viewBox="0 0 150 49" aria-hidden="true">
				<path d="M75 2v46M67 9h16M61 18h28M67 30l16 6M75 47C62 47 58 32 46 32s-12 14-2 14 8-9 2-8M75 47c13 0 17-15 29-15s12 14 2 14-8-9-2-8M40 46C28 46 24 38 8 47M110 46c12 0 16-8 32 1" />
			</svg>
			{children}
		</section>
	);
}

export function Divider() {
	return (
		<svg class="divider" viewBox="0 0 300 18" aria-hidden="true">
			<path d="M0 9h118M182 9h118M124 9q13-14 26 0t26 0M124 9q13 14 26 0t26 0" />
			<path class="gem" d="M150 4l5 5-5 5-5-5z" />
		</svg>
	);
}

const SIGNS = {
	name: "M12 14h20M12 22h20M12 30h12",
	flaw: "M19 27a8 8 0 1 1 1 0M25 26l8 8",
	either: "M22 11v22M12 17h20M12 17v8M32 17v8",
	yes: "M12 23l7 7 13-16",
	no: "M14 14l16 16M30 14L14 30",
} as const;

export function Sign({ kind }: { kind: keyof typeof SIGNS }) {
	return (
		<svg class="sign" viewBox="0 0 44 44" aria-hidden="true">
			<circle cx="22" cy="22" r="20" />
			<path d={SIGNS[kind]} />
		</svg>
	);
}
