import { EARLY } from "./entries/early";
import { ECUMENICAL } from "./entries/ecumenical";
import { LATER } from "./entries/later";

/** When a heresy was rejected, relative to the seven ecumenical councils. */
export type Period = "early" | "ecumenical" | "later";

/** A wrong answer in "Find the flaw". */
export interface Distractor {
	text: string;
	/** The heresy this answer belongs to, if it has a name. */
	heresy?: string;
}

/** Copied word for word from a published translation. "…" marks words left out. */
export interface Quote {
	text: string;
	author: string;
	work: string;
	/** Volume the translation was taken from. */
	volume: string;
}

/** The pair of statements for "Orthodox or heresy?". Both give reasons, so that reasoning alone does not reveal the answer. */
export interface Reasoned {
	/** The false teaching, argued persuasively. */
	heresy: string;
	/** A true statement of similar length, from a similar starting point. */
	orthodox: string;
	/** Where the reasoning of the false one goes wrong. */
	slip: string;
}

export interface Heresy {
	id: string;
	name: string;
	aliases: string[];
	/** One-line form of the teaching, stated as its followers would have put it. */
	claim: string;
	/** Short refutation for the front page. */
	flaw: string;
	taught: string;
	rejected: string;
	/** The false conclusions the teaching leads to if it is followed through. */
	consequence: string;
	orthodox: string;
	/** A Father or council whose words answer the teaching. */
	quote: Quote;
	condemned: { year: string; where: string; by: string; period: Period };
	taughtBy: string;
	opposedBy: string;
	sources: string[];
	/** Statements for "Name the heresy" and "Find the flaw". Each must point to this heresy and no other in the list of names. */
	statements: string[];
	/** Orthodox answer to every statement above. Must also stand alone as a true statement. */
	correction: string;
	reasoned: Reasoned;
	distractors: [Distractor, Distractor, Distractor];
	/** Points the way without revealing whether a statement is Orthodox. */
	clue: string;
	/** Shown one per wrong guess, from vague to nearly giving it away. */
	hints: [string, string, string, string];
	/** Set to true only once the project owner has checked the entry. */
	reviewed: boolean;
}

export const HERESIES: Heresy[] = [...EARLY, ...ECUMENICAL, ...LATER].sort(
	(a, b) => a.name.localeCompare(b.name),
);

export const ALL_NAMES = HERESIES.map((h) => h.name);

/** Heresies from a period, or from any, whose name, alias, claim or teaching contains the query. */
export function searchHeresies(query: string, period?: Period): Heresy[] {
	const q = query.trim().toLowerCase();
	return HERESIES.filter(
		(h) =>
			(period === undefined || h.condemned.period === period) &&
			[h.name, ...h.aliases, h.claim, h.taught].some((text) =>
				text.toLowerCase().includes(q),
			),
	);
}

export interface NameMatch {
	name: string;
	/** The other name that matched, when the main one did not. */
	alias?: string;
}

/** Names that begin with the query, by name or alias. Nothing until something is typed. */
export function matchNames(query: string): NameMatch[] {
	const q = query.trim().toLowerCase();
	if (q === "") return [];
	const matches = (text: string) => text.toLowerCase().startsWith(q);
	return HERESIES.flatMap(({ name, aliases }) => {
		if (matches(name)) return [{ name }];
		const alias = aliases.find(matches);
		return alias ? [{ name, alias }] : [];
	});
}

/** Everyone sees the same heresy on the same local calendar date. */
export function heresyOfTheDay(date: Date): Heresy {
	const day =
		Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) /
		86_400_000;
	return HERESIES[day % HERESIES.length]!;
}
