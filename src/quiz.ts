import { HERESIES, type Heresy } from "./heresies";

export const QUESTIONS = 10;
export const PASS = 7;

export const KINDS = ["name", "flaw", "either"] as const;
export type Kind = (typeof KINDS)[number];

export const MODES = ["hints", "heart"] as const;
export type Mode = (typeof MODES)[number];

interface Rules {
	title: string;
	prompt: string;
	/** Guesses allowed in "With hints". "Know by heart" always allows one. */
	guesses: number;
	/** Time limit in "Know by heart". */
	seconds: number;
}

export const RULES: Record<Kind, Rules> = {
	name: {
		title: "Name the heresy",
		prompt: "Which heresy is this?",
		guesses: 5,
		seconds: 40,
	},
	flaw: {
		title: "Find the flaw",
		prompt: "What is the Orthodox answer?",
		guesses: 3,
		seconds: 20,
	},
	either: {
		title: "Orthodox or heresy?",
		prompt: "Orthodox or heresy?",
		guesses: 1,
		seconds: 20,
	},
};

export const MODE_TITLES: Record<Mode, string> = {
	hints: "With hints",
	heart: "Know by heart",
};

export interface Question {
	heresy: Heresy;
	statement: string;
	answer: string;
	/** Fixed choices. Empty for "name", which offers the full list. */
	options: string[];
	/** Wrong or right guesses so far, in order. */
	guesses: string[];
	timedOut: boolean;
}

export interface Quiz {
	kind: Kind;
	mode: Mode;
	questions: Question[];
	current: number;
}

function shuffle<T>(items: T[]): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j]!, result[i]!];
	}
	return result;
}

/** Ten statements, using every heresy once before repeating any. */
function pickStatements(): { heresy: Heresy; statement: string }[] {
	const rounds: { heresy: Heresy; statement: string }[][] = [];
	for (const heresy of shuffle(HERESIES)) {
		shuffle(heresy.statements).forEach((statement, round) => {
			(rounds[round] ??= []).push({ heresy, statement });
		});
	}
	return shuffle(rounds.flat().slice(0, QUESTIONS));
}

function pickQuestions(kind: Kind): Question[] {
	const fresh = { guesses: [], timedOut: false };
	const picked = pickStatements();
	if (kind === "name") {
		return picked.map((p) => ({
			...p,
			...fresh,
			answer: p.heresy.name,
			options: [],
		}));
	}
	if (kind === "flaw") {
		return picked.map((p) => ({
			...p,
			...fresh,
			answer: p.heresy.correction,
			options: shuffle([
				p.heresy.correction,
				...p.heresy.distractors.map((d) => d.text),
			]),
		}));
	}
	// Half the statements are Orthodox. Each correction may appear only once in a quiz.
	const used = new Set<Heresy>();
	const questions = picked.map((p) => {
		const orthodox = used.size < QUESTIONS / 2 && !used.has(p.heresy);
		if (orthodox) used.add(p.heresy);
		return {
			...p,
			...fresh,
			statement: orthodox ? p.heresy.correction : p.statement,
			answer: orthodox ? "Orthodox" : "Heresy",
			options: ["Orthodox", "Heresy"],
		};
	});
	return shuffle(questions);
}

export function newQuiz(kind: Kind, mode: Mode): Quiz {
	return { kind, mode, questions: pickQuestions(kind), current: 0 };
}

export function guessesAllowed({ kind, mode }: Quiz): number {
	return mode === "heart" ? 1 : RULES[kind].guesses;
}

export function isCorrect(question: Question): boolean {
	return question.guesses.at(-1) === question.answer;
}

export function isDone(quiz: Quiz, question: Question): boolean {
	return (
		question.timedOut ||
		isCorrect(question) ||
		question.guesses.length >= guessesAllowed(quiz)
	);
}

function updateCurrent(
	quiz: Quiz,
	change: (question: Question) => Partial<Question>,
): Quiz {
	const question = quiz.questions[quiz.current];
	if (!question || isDone(quiz, question)) return quiz;
	const updated = { ...question, ...change(question) };
	return { ...quiz, questions: quiz.questions.with(quiz.current, updated) };
}

export function guess(quiz: Quiz, choice: string): Quiz {
	if (quiz.questions[quiz.current]?.guesses.includes(choice)) return quiz;
	return updateCurrent(quiz, (q) => ({ guesses: [...q.guesses, choice] }));
}

export function timeOut(quiz: Quiz): Quiz {
	return updateCurrent(quiz, () => ({ timedOut: true }));
}

/** Hints earned by the misses so far, in "With hints". */
export function hintsFor(kind: Kind, question: Question): string[] {
	const { heresy, guesses } = question;
	const hints = kind === "name" ? heresy.hints : [heresy.clue, heresy.flaw];
	return hints.slice(0, guesses.length);
}

export function score(quiz: Quiz): number {
	return quiz.questions.filter(isCorrect).length;
}
