import { HERESIES, type Heresy } from "./heresies";

export const QUESTIONS = 10;
export const PASS = 7;
export const GUESSES = 5;

export interface Question {
	heresy: Heresy;
	statement: string;
	/** Names guessed so far, in order. */
	guesses: string[];
}

export interface Quiz {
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

export function newQuiz(): Quiz {
	const pool = HERESIES.flatMap((heresy) =>
		heresy.statements.map((statement) => ({
			heresy,
			statement,
			guesses: [],
		})),
	);
	return { questions: shuffle(pool).slice(0, QUESTIONS), current: 0 };
}

export function isCorrect(question: Question): boolean {
	return question.guesses.at(-1) === question.heresy.name;
}

export function isDone(question: Question): boolean {
	return isCorrect(question) || question.guesses.length >= GUESSES;
}

export function guess(quiz: Quiz, name: string): Quiz {
	const question = quiz.questions[quiz.current];
	if (!question || isDone(question) || question.guesses.includes(name))
		return quiz;
	return {
		...quiz,
		questions: quiz.questions.map((q) =>
			q === question ? { ...q, guesses: [...q.guesses, name] } : q,
		),
	};
}

export function score(quiz: Quiz): number {
	return quiz.questions.filter(isCorrect).length;
}
