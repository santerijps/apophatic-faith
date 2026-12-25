import { expect, test } from "bun:test";
import { ALL_NAMES, HERESIES } from "../src/heresies";
import {
	guess,
	hintsFor,
	isCorrect,
	isDone,
	KINDS,
	MODES,
	newQuiz,
	QUESTIONS,
	score,
	timeOut,
	type Quiz,
} from "../src/quiz";
import { timeLimit } from "../src/settings";

function first(quiz: Quiz) {
	return quiz.questions[0]!;
}

function wrongChoices(quiz: Quiz): string[] {
	const { options, answer } = first(quiz);
	return (options.length > 0 ? options : ALL_NAMES).filter(
		(choice) => choice !== answer,
	);
}

test("every quiz has ten different questions that can be answered", () => {
	for (const kind of KINDS) {
		for (const mode of MODES) {
			for (let run = 0; run < 50; run++) {
				const { questions } = newQuiz(kind, mode);
				expect(new Set(questions.map((q) => q.statement)).size).toBe(
					QUESTIONS,
				);
				for (const q of questions) {
					expect(
						q.options.length > 0 ? q.options : ALL_NAMES,
					).toContain(q.answer);
					expect(new Set(q.options).size).toBe(q.options.length);
				}
			}
		}
	}
});

test("orthodox or heresy is evenly split and labelled correctly", () => {
	const orthodox = HERESIES.map((h) => h.reasoned.orthodox);
	const heretical = HERESIES.map((h) => h.reasoned.heresy);
	const { questions } = newQuiz("either", "hints");
	expect(questions.filter((q) => q.answer === "Orthodox")).toHaveLength(
		QUESTIONS / 2,
	);
	for (const q of questions) {
		expect(q.answer === "Orthodox" ? orthodox : heretical).toContain(
			q.statement,
		);
	}
});

test("a correct guess ends the question and scores a point", () => {
	let quiz = newQuiz("name", "hints");
	quiz = guess(quiz, wrongChoices(quiz)[0]!);
	expect(isDone(quiz, first(quiz))).toBe(false);
	quiz = guess(quiz, first(quiz).answer);
	expect(isCorrect(first(quiz))).toBe(true);
	expect(score(quiz)).toBe(1);
});

test("guesses run out as the spec says", () => {
	const allowed = { name: 5, flaw: 3, either: 1 };
	for (const kind of KINDS) {
		for (const mode of MODES) {
			let quiz = newQuiz(kind, mode);
			const wrong = wrongChoices(quiz);
			let used = 0;
			while (!isDone(quiz, first(quiz)))
				quiz = guess(quiz, wrong[used++]!);
			expect(used).toBe(mode === "heart" ? 1 : allowed[kind]);
			expect(guess(quiz, first(quiz).answer)).toBe(quiz);
			expect(score(quiz)).toBe(0);
		}
	}
});

test("each miss reveals one more hint", () => {
	for (const kind of ["name", "flaw"] as const) {
		let quiz = newQuiz(kind, "hints");
		const wrong = wrongChoices(quiz);
		expect(hintsFor(kind, first(quiz))).toHaveLength(0);
		quiz = guess(quiz, wrong[0]!);
		expect(hintsFor(kind, first(quiz))).toHaveLength(1);
		quiz = guess(quiz, wrong[1]!);
		expect(hintsFor(kind, first(quiz))).toHaveLength(2);
	}
});

test("repeating a wrong guess costs nothing", () => {
	const quiz = newQuiz("name", "hints");
	const once = guess(quiz, wrongChoices(quiz)[0]!);
	expect(guess(once, wrongChoices(quiz)[0]!)).toBe(once);
});

test("running out of time counts as wrong", () => {
	const quiz = timeOut(newQuiz("flaw", "heart"));
	expect(isDone(quiz, first(quiz))).toBe(true);
	expect(guess(quiz, first(quiz).answer)).toBe(quiz);
	expect(score(quiz)).toBe(0);
});

test("the timer setting changes the limit", () => {
	expect(timeLimit(20, "normal")).toBe(20);
	expect(timeLimit(20, "extended")).toBe(60);
	expect(timeLimit(20, "off")).toBeNull();
});
