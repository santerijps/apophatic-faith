import { useEffect, useRef, useState } from "preact/hooks";
import { matchNames } from "./heresies";
import { Judgement, preloadJudgement } from "./judgement";
import { Divider, Headpiece, Sign } from "./ornament";
import {
	guess,
	guessesAllowed,
	hintsFor,
	isCorrect,
	isDone,
	MODE_TITLES,
	newQuiz,
	PASS,
	QUESTIONS,
	RULES,
	score,
	timeOut,
	type Kind,
	type Mode,
	type Question,
	type Quiz,
} from "./quiz";
import { Quotation } from "./quotation";
import { loadTimer, timeLimit } from "./settings";

const ORDINALS = ["first", "second", "third", "fourth", "fifth"];

export function QuizPage({ kind, mode }: { kind: Kind; mode: Mode }) {
	const [quiz, setQuiz] = useState(() => newQuiz(kind, mode));
	const main = useRef<HTMLElement>(null);

	useEffect(() => {
		if (mode === "heart") preloadJudgement();
	}, [mode]);

	const question = quiz.questions[quiz.current];
	const done = question !== undefined && isDone(quiz, question);

	// Each question, answer and result replaces the page, so move focus and scroll to its heading.
	useEffect(() => {
		main.current?.querySelector("h1")?.focus({ preventScroll: true });
		scrollTo(0, 0);
	}, [quiz.current, done]);

	if (!question)
		return (
			<Results
				quiz={quiz}
				onRestart={() => setQuiz(newQuiz(kind, mode))}
			/>
		);

	const wide = kind === "name" && !done;
	return (
		<main ref={main} class={wide ? "medium" : "narrow"}>
			<Progress quiz={quiz} />
			{done ? (
				<Answer
					kind={kind}
					question={question}
					last={quiz.current === QUESTIONS - 1}
					onNext={() =>
						setQuiz({ ...quiz, current: quiz.current + 1 })
					}
				/>
			) : (
				<Ask
					key={quiz.current}
					quiz={quiz}
					question={question}
					onGuess={(choice) => setQuiz((q) => guess(q, choice))}
					onTimeOut={() => setQuiz(timeOut)}
				/>
			)}
		</main>
	);
}

function Progress({ quiz }: { quiz: Quiz }) {
	const mark = (q: Question, i: number) => {
		if (isDone(quiz, q)) return isCorrect(q) ? "right" : "wrong";
		return i === quiz.current ? "now" : "";
	};
	return (
		<div class="progress">
			<span>
				Question {quiz.current + 1} of {QUESTIONS}
			</span>
			<ol aria-hidden="true">
				{quiz.questions.map((q, i) => (
					<li key={q.statement} class={mark(q, i)} />
				))}
			</ol>
			<a href="#/">Quit</a>
		</div>
	);
}

function Countdown({
	seconds,
	onTimeOut,
}: {
	seconds: number;
	onTimeOut: () => void;
}) {
	const [left, setLeft] = useState(seconds);

	useEffect(() => {
		// Measured against the clock, because background tabs throttle timers.
		const end = Date.now() + seconds * 1000;
		const interval = setInterval(() => {
			const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
			setLeft(remaining);
			if (remaining === 0) {
				clearInterval(interval);
				onTimeOut();
			}
		}, 200);
		return () => clearInterval(interval);
	}, []);

	return (
		<div class="countdown">
			<span role="timer">
				{left} {left === 1 ? "second" : "seconds"} left
			</span>
			<div aria-hidden="true">
				<i style={{ width: `${(left / seconds) * 100}%` }} />
			</div>
			<span class="visually-hidden" role="status">
				{left <= 5 && "5 seconds left"}
			</span>
		</div>
	);
}

interface AskProps {
	quiz: Quiz;
	question: Question;
	onGuess: (choice: string) => void;
	onTimeOut: () => void;
}

function Ask({ quiz, question, onGuess, onTimeOut }: AskProps) {
	const { kind, mode } = quiz;
	const [limit] = useState(() =>
		mode === "heart" ? timeLimit(RULES[kind].seconds, loadTimer()) : null,
	);
	return (
		<>
			{limit !== null && (
				<Countdown seconds={limit} onTimeOut={onTimeOut} />
			)}
			<h1 tabIndex={-1}>{RULES[kind].prompt}</h1>
			<blockquote>{question.statement}</blockquote>
			<Hints quiz={quiz} question={question} />
			{kind === "name" ? (
				<Names guesses={question.guesses} onGuess={onGuess} />
			) : (
				<ul class={kind === "either" ? "options duo" : "options"}>
					{question.options.map((option) => (
						<li key={option}>
							<button
								type="button"
								disabled={question.guesses.includes(option)}
								onClick={() => onGuess(option)}
							>
								{option}
							</button>
						</li>
					))}
				</ul>
			)}
			{kind === "either" && mode === "hints" && (
				<Clue text={question.heresy.clue} />
			)}
		</>
	);
}

/** The heresy a wrong "Find the flaw" answer belongs to, if it has a name. */
function heresyBehind(question: Question, option: string): string | undefined {
	return question.heresy.distractors.find((d) => d.text === option)?.heresy;
}

function Hints({ quiz, question }: { quiz: Quiz; question: Question }) {
	const section = useRef<HTMLElement>(null);
	const misses = question.guesses.length;
	const lastGuess = question.guesses.at(-1);
	const left = guessesAllowed(quiz) - misses;

	// The new hint is above the choices, so bring it into view after a miss.
	useEffect(() => {
		if (misses > 0) section.current?.focus();
	}, [misses]);

	if (lastGuess === undefined) return null;
	const mistake =
		quiz.kind === "name" ? lastGuess : heresyBehind(question, lastGuess);
	const verdict =
		quiz.kind === "name"
			? `Not ${lastGuess}.`
			: mistake
				? `That is ${mistake}.`
				: "Not that one.";
	return (
		<section
			class="hints"
			ref={section}
			tabIndex={-1}
			aria-labelledby="miss"
		>
			<h2 id="miss">
				{verdict} {left} {left === 1 ? "guess" : "guesses"} left
			</h2>
			<ol>
				{hintsFor(quiz.kind, question).map((hint) => (
					<li key={hint}>{hint}</li>
				))}
			</ol>
		</section>
	);
}

function Clue({ text }: { text: string }) {
	const [shown, setShown] = useState(false);
	return (
		<div class="clue" role="status">
			{shown ? (
				<p>{text}</p>
			) : (
				<button type="button" onClick={() => setShown(true)}>
					Show a hint
				</button>
			)}
		</div>
	);
}

function Names({
	guesses,
	onGuess,
}: {
	guesses: string[];
	onGuess: (name: string) => void;
}) {
	const [query, setQuery] = useState("");
	const names = matchNames(query);
	const choose = (name: string) => {
		setQuery("");
		onGuess(name);
	};
	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				const [only, ...others] = names;
				if (only && others.length === 0 && !guesses.includes(only.name))
					choose(only.name);
			}}
		>
			<label for="heresy">Type the name of the heresy</label>
			<input
				id="heresy"
				type="search"
				autocomplete="off"
				autocapitalize="off"
				spellcheck={false}
				value={query}
				onInput={(e) => setQuery(e.currentTarget.value)}
			/>
			<p
				class={names.length > 0 ? "visually-hidden" : "muted"}
				role="status"
			>
				{query.trim() === ""
					? "Matching names appear as you type."
					: names.length > 0
						? `${names.length} matching`
						: `No heresy begins with “${query}”.`}
			</p>
			<ul class="names">
				{names.map(({ name, alias }) => (
					<li key={name}>
						<button
							type="button"
							disabled={guesses.includes(name)}
							onClick={() => choose(name)}
						>
							{name}
							{alias && ` (${alias})`}
						</button>
					</li>
				))}
			</ul>
			{guesses.length > 0 && (
				<p class="tried">Already guessed: {guesses.join(", ")}</p>
			)}
		</form>
	);
}

function verdictTitle(question: Question): string {
	if (question.timedOut) return "Time is up";
	return isCorrect(question) ? "Correct" : "Not quite";
}

function Explanation({ kind, question }: { kind: Kind; question: Question }) {
	const { heresy, guesses, answer } = question;
	const lastGuess = guesses.at(-1);
	if (kind === "either" && answer === "Orthodox") {
		return (
			<p>
				This is Orthodox teaching. It rules out <b>{heresy.name}</b>.
			</p>
		);
	}
	if (kind === "flaw" && lastGuess && !isCorrect(question)) {
		const mistake = heresyBehind(question, lastGuess);
		return (
			<p>
				You chose “{lastGuess}”{" "}
				{mistake ? (
					<>
						That is another heresy, <b>{mistake}</b>.
					</>
				) : (
					"The Church does not teach that either."
				)}
			</p>
		);
	}
	const tries =
		guesses.length > 1 && isCorrect(question)
			? ` You found it on your ${ORDINALS[guesses.length - 1]} guess.`
			: "";
	return (
		<p>
			This is <b>{heresy.name}</b>.{tries}
		</p>
	);
}

interface AnswerProps {
	kind: Kind;
	question: Question;
	last: boolean;
	onNext: () => void;
}

function Answer({ kind, question, last, onNext }: AnswerProps) {
	const { heresy, statement, answer } = question;
	const { by, where, year } = heresy.condemned;
	return (
		<>
			<div class="verdict">
				<Sign kind={isCorrect(question) ? "yes" : "no"} />
				<h1 tabIndex={-1}>{verdictTitle(question)}</h1>
			</div>
			{kind === "either" && <blockquote>{statement}</blockquote>}
			<Explanation kind={kind} question={question} />
			{answer === "Heresy" && (
				<>
					<h2 class="rubric">Where the reasoning slips</h2>
					<p>{heresy.reasoned.slip}</p>
				</>
			)}
			<div class="pair">
				<section class="bad">
					<h2 class="rubric">What {heresy.name} taught</h2>
					<p>{kind === "either" ? heresy.claim : statement}</p>
					<h2 class="rubric">What it leads to</h2>
					<p>{heresy.consequence}</p>
				</section>
				<section>
					<h2 class="rubric">What the Church teaches</h2>
					<p>{heresy.orthodox}</p>
				</section>
			</div>
			<Quotation quote={heresy.quote} />
			<p class="muted">
				{by}, {where}, {year}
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
	const [judged, setJudged] = useState(quiz.mode === "heart" && !passed);

	useEffect(() => {
		document.querySelector("h1")?.focus({ preventScroll: true });
		scrollTo(0, 0);
	}, [judged]);

	if (judged)
		return <Judgement points={points} onReturn={() => setJudged(false)} />;

	const missed = new Set(
		quiz.questions.filter((q) => !isCorrect(q)).map((q) => q.heresy),
	);
	const summary = (
		<>
			<p class="kicker">
				{RULES[quiz.kind].title}, {MODE_TITLES[quiz.mode].toLowerCase()}
			</p>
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
		<main class="narrow">
			{passed ? <Headpiece>{summary}</Headpiece> : summary}
			{missed.size > 0 && (
				<>
					<Divider />
					<h2>To look at again</h2>
					<ul class="list">
						{[...missed].map((h) => (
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
					Choose another quiz
				</a>
			</div>
		</main>
	);
}
