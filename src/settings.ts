export const TIMERS = ["normal", "extended", "off"] as const;
export type Timer = (typeof TIMERS)[number];

const TIMER_KEY = "apophatic-faith:timer";

export function loadTimer(): Timer {
	try {
		const stored = localStorage.getItem(TIMER_KEY);
		return TIMERS.find((timer) => timer === stored) ?? "normal";
	} catch {
		return "normal"; // Storage can be blocked by the browser.
	}
}

export function saveTimer(timer: Timer): void {
	try {
		localStorage.setItem(TIMER_KEY, timer);
	} catch {
		// The choice then lasts only until the page is left.
	}
}

/** Seconds allowed for a question, or null for no limit. */
export function timeLimit(seconds: number, timer: Timer): number | null {
	if (timer === "off") return null;
	return timer === "extended" ? seconds * 3 : seconds;
}
