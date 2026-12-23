import { expect, test } from "bun:test";
import { ALL_NAMES } from "../src/heresies";
import {
	guess,
	GUESSES,
	isCorrect,
	isDone,
	newQuiz,
	QUESTIONS,
	score,
} from "../src/quiz";

function wrongNames(answer: string): string[] {
	return ALL_NAMES.filter((name) => name !== answer);
}

test("a new quiz has ten different questions", () => {
	const statements = newQuiz().questions.map((q) => q.statement);
	expect(statements).toHaveLength(QUESTIONS);
	expect(new Set(statements).size).toBe(QUESTIONS);
});

test("a correct guess ends the question and scores a point", () => {
	let quiz = newQuiz();
	const answer = quiz.questions[0]!.heresy.name;
	quiz = guess(quiz, wrongNames(answer)[0]!);
	expect(isDone(quiz.questions[0]!)).toBe(false);
	quiz = guess(quiz, answer);
	expect(isCorrect(quiz.questions[0]!)).toBe(true);
	expect(score(quiz)).toBe(1);
});

test("five wrong guesses end the question without a point", () => {
	let quiz = newQuiz();
	const answer = quiz.questions[0]!.heresy.name;
	for (const name of wrongNames(answer).slice(0, GUESSES))
		quiz = guess(quiz, name);
	expect(isDone(quiz.questions[0]!)).toBe(true);
	expect(guess(quiz, answer)).toBe(quiz);
	expect(score(quiz)).toBe(0);
});

test("repeating a wrong guess costs nothing", () => {
	const quiz = newQuiz();
	const name = wrongNames(quiz.questions[0]!.heresy.name)[0]!;
	const once = guess(quiz, name);
	expect(guess(once, name)).toBe(once);
});
