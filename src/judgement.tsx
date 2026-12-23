import pantocrator from "./pantocrator.webp";
import { PASS, QUESTIONS } from "./quiz";

/** Fetches the icon ahead of time, so that it does not appear late. */
export function preloadJudgement(): void {
	new Image().src = pantocrator;
}

/** Shown after a failed "Know by heart" quiz. Covers the page until dismissed. */
export function Judgement({
	points,
	onReturn,
}: {
	points: number;
	onReturn: () => void;
}) {
	return (
		<main class="judgement">
			<div class="bubble">
				<h1 tabIndex={-1}>“I never knew you.”</h1>
				<p>Matthew 7:23</p>
			</div>
			<img
				class="icon"
				src={pantocrator}
				width="740"
				height="1399"
				alt="Icon of Christ Pantocrator"
			/>
			<div class="return">
				<p>
					{points} of {QUESTIONS}. You need {PASS} to pass.
				</p>
				<div class="actions">
					<button type="button" class="primary" onClick={onReturn}>
						Return and learn
					</button>
					<a class="button" href="#/">
						Home
					</a>
				</div>
			</div>
		</main>
	);
}
