import { expect, test } from "bun:test";
import {
	ALL_NAMES,
	matchNames,
	HERESIES,
	heresyOfTheDay,
	searchHeresies,
} from "../src/heresies";

test("ids, names and statements are unique", () => {
	const ids = HERESIES.map((h) => h.id);
	const statements = HERESIES.flatMap((h) => [
		...h.statements,
		h.reasoned.heresy,
		h.reasoned.orthodox,
	]);
	expect(new Set(ids).size).toBe(ids.length);
	expect(new Set(ALL_NAMES).size).toBe(ALL_NAMES.length);
	expect(new Set(statements).size).toBe(statements.length);
});

test("only the last hint gives the name away", () => {
	for (const h of HERESIES) {
		for (const hint of h.hints.slice(0, 3))
			expect(hint).not.toContain(h.name);
		for (const s of h.statements) expect(s).not.toContain(h.name);
	}
});

test("all seven ecumenical councils are covered", () => {
	const councils = HERESIES.map((h) => h.condemned.by).join();
	for (const n of [
		"First",
		"Second",
		"Third",
		"Fourth",
		"Fifth",
		"Sixth",
		"Seventh",
	]) {
		expect(councils).toContain(`${n} Ecumenical Council`);
	}
});

test("search matches teachings and aliases", () => {
	expect(searchHeresies("icons").map((h) => h.id)).toContain("iconoclasm");
	expect(searchHeresies("  MACEDON ").map((h) => h.id)).toEqual([
		"pneumatomachianism",
	]);
	expect(searchHeresies("papyrus")).toEqual([]);
});

test("the heresy of the day is stable within a day and changes the next", () => {
	const morning = heresyOfTheDay(new Date(2026, 11, 23, 0, 1));
	expect(heresyOfTheDay(new Date(2026, 11, 23, 23, 59))).toBe(morning);
	expect(heresyOfTheDay(new Date(2026, 11, 24))).not.toBe(morning);
});

test("named wrong answers are in the list of names and differ from the heresy itself", () => {
	for (const h of HERESIES) {
		for (const { heresy } of h.distractors) {
			if (heresy === undefined) continue;
			expect(ALL_NAMES).toContain(heresy);
			expect(heresy).not.toBe(h.name);
		}
	}
});

test("every period has entries, and the filter combines with the search", () => {
	const periods = ["early", "ecumenical", "later"] as const;
	const counts = periods.map((period) => searchHeresies("", period).length);
	expect(Math.min(...counts)).toBeGreaterThan(0);
	expect(counts.reduce((a, b) => a + b)).toBe(HERESIES.length);
	expect(searchHeresies("icons", "early")).toEqual([]);
});

test("no quiz answer appears under two heresies", () => {
	const corrections = HERESIES.map((h) => h.correction);
	const wrong = HERESIES.flatMap((h) => [
		...h.statements,
		...h.distractors.map((d) => d.text),
	]);
	expect(new Set(corrections).size).toBe(corrections.length);
	for (const text of corrections) expect(wrong).not.toContain(text);
});

test("names are matched from their beginning, and only once something is typed", () => {
	expect(matchNames("")).toEqual([]);
	expect(matchNames("  ")).toEqual([]);
	expect(matchNames("ism")).toEqual([]);
	expect(matchNames("ari")).toEqual([{ name: "Arianism" }]);
	expect(matchNames("monophys")).toEqual([
		{ name: "Eutychianism", alias: "Monophysitism" },
	]);
	for (const name of ALL_NAMES)
		expect(matchNames(name)).toContainEqual({ name });
});

test("length does not give away whether a reasoned statement is true", () => {
	for (const { reasoned } of HERESIES) {
		const ratio = reasoned.heresy.length / reasoned.orthodox.length;
		expect(ratio).toBeGreaterThan(0.7);
		expect(ratio).toBeLessThan(1.4);
	}
});

test("every quote is different", () => {
	const quotes = HERESIES.map((h) => h.quote.text);
	expect(new Set(quotes).size).toBe(quotes.length);
});
