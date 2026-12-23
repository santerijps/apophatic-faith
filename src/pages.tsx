import { useState } from "preact/hooks";
import {
	HERESIES,
	heresyOfTheDay,
	searchHeresies,
	type Heresy,
	type Period,
} from "./heresies";
import { Headpiece, Sign } from "./ornament";
import { KINDS, MODES, MODE_TITLES, RULES, type Kind, type Mode } from "./quiz";
import { Quotation } from "./quotation";

const MODE_DETAILS: Record<Mode, string> = {
	hints: "More guesses, no time limit",
	heart: "One guess, against the clock",
};

const KIND_DETAILS: Record<Kind, string> = {
	name: "Read the teaching, pick its name",
	flaw: "Choose the Orthodox answer",
	either: "Judge one statement at a time",
};

const PERIODS: [value: Period | undefined, label: string][] = [
	[undefined, "All"],
	["early", "Before 325"],
	["ecumenical", "325 to 787"],
	["later", "After 787"],
];

function condemnation({ condemned }: Heresy): string {
	return `${condemned.by}, ${condemned.where}, ${condemned.year}`;
}

function Unreviewed({ heresy }: { heresy: Heresy }) {
	return heresy.reviewed ? null : <span class="flag">Unreviewed draft</span>;
}

function Name({ heresy }: { heresy: Heresy }) {
	return (
		<h1 tabIndex={-1} class={heresy.name.length > 14 ? "long" : ""}>
			{heresy.name}
		</h1>
	);
}

export function Home() {
	const heresy = heresyOfTheDay(new Date());
	const [mode, setMode] = useState<Mode>("hints");
	return (
		<main class="home">
			<Headpiece>
				<p class="kicker">Heresy of the day</p>
				<Unreviewed heresy={heresy} />
				<Name heresy={heresy} />
				<p class="claim">“{heresy.claim}”</p>
				<h2 class="rubric">Why it is wrong</h2>
				<p>{heresy.flaw}</p>
				<h2 class="rubric">When it was condemned</h2>
				<p>{condemnation(heresy)}</p>
				<p>
					<a href={`#/dictionary/${heresy.id}`}>
						Read the full entry
					</a>
				</p>
			</Headpiece>
			<section>
				<h2>Take a quiz</h2>
				<fieldset class="modes">
					<legend>Difficulty</legend>
					{MODES.map((m) => (
						<label key={m}>
							<input
								type="radio"
								name="mode"
								checked={m === mode}
								onChange={() => setMode(m)}
							/>
							{MODE_TITLES[m]}
							<small>{MODE_DETAILS[m]}</small>
						</label>
					))}
				</fieldset>
				<ul class="kinds">
					{KINDS.map((kind) => (
						<li key={kind}>
							<a href={`#/quiz/${kind}/${mode}`}>
								<Sign kind={kind} />
								<span>
									<b>{RULES[kind].title}</b>
									{KIND_DETAILS[kind]}
								</span>
								<strong>Start</strong>
							</a>
						</li>
					))}
				</ul>
				<p>
					<a href="#/dictionary">
						Look up a heresy in the dictionary
					</a>
				</p>
			</section>
		</main>
	);
}

export function Dictionary() {
	const [query, setQuery] = useState("");
	const [period, setPeriod] = useState<Period>();
	const found = searchHeresies(query, period);
	return (
		<main>
			<h1 tabIndex={-1}>Dictionary of heresies</h1>
			<p class="muted">
				What was taught, why the Church rejected it, and when.
			</p>
			<label for="search">Search by name or teaching</label>
			<input
				id="search"
				type="search"
				autocomplete="off"
				value={query}
				onInput={(e) => setQuery(e.currentTarget.value)}
			/>
			<div class="filters" role="group" aria-label="Filter by period">
				{PERIODS.map(([value, label]) => (
					<button
						key={label}
						type="button"
						aria-pressed={value === period}
						onClick={() => setPeriod(value)}
					>
						{label}
					</button>
				))}
			</div>
			<p class="visually-hidden" role="status">
				{(query || period) && `${found.length} found`}
			</p>
			{found.length > 0 ? (
				<ul class="list columns">
					{found.map((h) => (
						<li key={h.id}>
							<a href={`#/dictionary/${h.id}`}>
								<b>{h.name}</b>
								<span>{h.claim}</span>
								<small>{condemnation(h)}</small>
							</a>
						</li>
					))}
				</ul>
			) : (
				<>
					<h2>
						No heresy{period && " from this period"} matches “
						{query}”
					</h2>
					<p>
						Try a shorter word, or search for the teaching instead,
						such as “will” or “icons”.
					</p>
					<button
						type="button"
						onClick={() => {
							setQuery("");
							setPeriod(undefined);
						}}
					>
						Clear search
					</button>
				</>
			)}
		</main>
	);
}

export function Entry({ id }: { id: string }) {
	const heresy = HERESIES.find((h) => h.id === id);
	if (!heresy) return <NotFound />;
	const facts = [
		["Condemned", heresy.condemned.year],
		["Where", heresy.condemned.where],
		["By", heresy.condemned.by],
		["Taught by", heresy.taughtBy],
		["Opposed by", heresy.opposedBy],
		["Also called", heresy.aliases.join(", ")],
	].filter(([, value]) => value);
	return (
		<main>
			<p>
				<a href="#/dictionary">All heresies</a>
			</p>
			<div class="entry">
				<Headpiece>
					<Unreviewed heresy={heresy} />
					<Name heresy={heresy} />
					<p class="claim">“{heresy.claim}”</p>
					<h2 class="rubric">What was taught</h2>
					<p>{heresy.taught}</p>
					<h2 class="rubric">Why it was rejected</h2>
					<p>{heresy.rejected}</p>
					<h2 class="rubric">What it leads to</h2>
					<p>{heresy.consequence}</p>
					<h2 class="rubric">What the Church teaches</h2>
					<p>{heresy.orthodox}</p>
					<Quotation quote={heresy.quote} />
				</Headpiece>
				<dl class="facts">
					{facts.map(([term, value]) => (
						<div key={term}>
							<dt>{term}</dt>
							<dd>{value}</dd>
						</div>
					))}
					<div>
						<dt>Sources</dt>
						{heresy.sources.map((source) => (
							<dd key={source}>{source}</dd>
						))}
						<dd>Quote translated in {heresy.quote.volume}</dd>
					</div>
				</dl>
			</div>
		</main>
	);
}

export function NotFound() {
	return (
		<main class="narrow">
			<h1 tabIndex={-1}>There is no page here</h1>
			<p>The link may be mistyped, or the entry may have been renamed.</p>
			<div class="actions">
				<a class="button primary" href="#/dictionary">
					Open the dictionary
				</a>
				<a class="button" href="#/">
					Home
				</a>
			</div>
		</main>
	);
}
