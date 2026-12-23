import { useEffect, useRef, useState } from "preact/hooks";
import { filterNames } from "./heresies";
import { Divider, Headpiece, Sign } from "./ornament";
import {
	GUESSES,
	PASS,
	QUESTIONS,
	guess,
	isCorrect,
	isDone,
	newQuiz,
	score,
	type Question,
	type Quiz,
} from "./quiz";

const ORDINALS = ["first", "second", "third", "fourth", "fifth"];

export function QuizPage() {
	const [quiz, setQuiz] = useState(newQuiz);
	const main = useRef<HTMLElement>(null);
	const question = quiz.questions[quiz.current];
	const done = question !== undefined && isDone(question);

	// Each question, answer and result replaces the page, so move focus and scroll to its heading.
	useEffect(() => {
		main.current?.querySelector("h1")?.focus({ preventScroll: true });
		scrollTo(0, 0);
	}, [quiz.current, done]);

	return (
		<main ref={main} class={question && !done ? "medium" : "narrow"}>
			{question && <Progress quiz={quiz} />}
			{!question ? (
				<Results quiz={quiz} onRestart={() => setQuiz(newQuiz())} />
			) : done ? (
				<Answer
					question={question}
					last={quiz.current === QUESTIONS - 1}
					onNext={() =>
						setQuiz({ ...quiz, current: quiz.current + 1 })
					}
				/>
			) : (
				<Ask
					key={quiz.current}
					question={question}
					onGuess={(name) => setQuiz(guess(quiz, name))}
				/>
			)}
		</main>
	);
}

function Progress({ quiz }: { quiz: Quiz }) {
	return (
		<div class="progress">
			<span>
				Question {quiz.current + 1} of {QUESTIONS}
			</span>
			<ol aria-hidden="true">
				{quiz.questions.map((q, i) => (
					<li
						key={q.statement}
						class={
							isDone(q)
								? isCorrect(q)
									? "right"
									: "wrong"
								: i === quiz.current
									? "now"
									: ""
						}
					/>
				))}
			</ol>
			<a href="#/">Quit</a>
		</div>
	);
}

function Ask({
	question,
	onGuess,
}: {
	question: Question;
	onGuess: (name: string) => void;
}) {
	const [query, setQuery] = useState("");
	const names = filterNames(query);
	const misses = question.guesses.length;
	const left = GUESSES - misses;
	const hints = useRef<HTMLElement>(null);

	// The new hint is above the list, so bring it into view after a miss.
	useEffect(() => {
		if (misses > 0) hints.current?.focus();
	}, [misses]);

	return (
		<>
			<h1 tabIndex={-1}>Which heresy is this?</h1>
			<blockquote>{question.statement}</blockquote>
			{misses > 0 && (
				<section
					class="hints"
					ref={hints}
					tabIndex={-1}
					aria-labelledby="miss"
				>
					<h2 id="miss">
						Not {question.guesses.at(-1)}. {left}{" "}
						{left === 1 ? "guess" : "guesses"} left
					</h2>
					<ol>
						{question.heresy.hints.slice(0, misses).map((hint) => (
							<li key={hint}>{hint}</li>
						))}
					</ol>
				</section>
			)}
			<label for="filter">Filter the list</label>
			<input
				id="filter"
				type="search"
				autocomplete="off"
				value={query}
				onInput={(e) => setQuery(e.currentTarget.value)}
			/>
			{names.length === 0 && (
				<p role="status">No name in the list matches “{query}”.</p>
			)}
			<ul class="names">
				{names.map((name) => (
					<li key={name}>
						<button
							type="button"
							disabled={question.guesses.includes(name)}
							onClick={() => {
								setQuery("");
								onGuess(name);
							}}
						>
							{name}
						</button>
					</li>
				))}
			</ul>
		</>
	);
}

interface AnswerProps {
	question: Question;
	last: boolean;
	onNext: () => void;
}

function Answer({ question, last, onNext }: AnswerProps) {
	const { heresy, guesses, statement } = question;
	const correct = isCorrect(question);
	return (
		<>
			<div class="verdict">
				<Sign kind={correct ? "yes" : "no"} />
				<h1 tabIndex={-1}>{correct ? "Correct" : "Out of guesses"}</h1>
			</div>
			<p>
				This is <b>{heresy.name}</b>.
				{correct &&
					` You found it on your ${ORDINALS[guesses.length - 1]} guess.`}
			</p>
			<div class="pair">
				<section class="bad">
					<h2 class="rubric">What was taught</h2>
					<p>{statement}</p>
				</section>
				<section>
					<h2 class="rubric">What the Church teaches</h2>
					<p>{heresy.orthodox}</p>
				</section>
			</div>
			<p class="muted">
				Condemned at the {heresy.condemned.by}, {heresy.condemned.where}
				, {heresy.condemned.year}.
			</p>
			<div class="actions">
				<button type="button" class="primary" onClick={onNext}>
					{last ? "See your result" : "Next question"}
				</button>
			</div>
		</>
	);
}

function Results({ quiz, onRestart }: { quiz: Quiz; onRestart: () => void }) {
	const points = score(quiz);
	const passed = points >= PASS;
	const missed = [
		...new Set(
			quiz.questions.filter((q) => !isCorrect(q)).map((q) => q.heresy),
		),
	];
	const summary = (
		<>
			<p class="kicker">Name the heresy, with hints</p>
			<p class="score">
				{points} of {QUESTIONS}
			</p>
			<h1 tabIndex={-1}>{passed ? "Well discerned" : "Not yet"}</h1>
			<p>
				{passed
					? "You passed."
					: `You need ${PASS} to pass. Read these entries, then try again.`}
			</p>
		</>
	);
	return (
		<>
			{passed ? <Headpiece>{summary}</Headpiece> : summary}
			{missed.length > 0 && (
				<>
					<Divider />
					<h2>To look at again</h2>
					<ul class="list">
						{missed.map((h) => (
							<li key={h.id}>
								<a href={`#/dictionary/${h.id}`}>
									<b>{h.name}</b>
									<span>{h.claim}</span>
								</a>
							</li>
						))}
					</ul>
				</>
			)}
			<div class="actions">
				<button type="button" class="primary" onClick={onRestart}>
					{passed ? "Play again" : "Try again"}
				</button>
				<a class="button" href="#/">
					Home
				</a>
			</div>
		</>
	);
}
