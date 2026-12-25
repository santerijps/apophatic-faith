import { useState } from "preact/hooks";
import { loadTimer, saveTimer, TIMERS, type Timer } from "./settings";

const LABELS: Record<Timer, [title: string, detail: string]> = {
	normal: ["Normal", "20 to 40 seconds, depending on the quiz"],
	extended: ["Extended", "Three times as long"],
	off: ["Off", "Take as long as you need"],
};

export function SettingsPage() {
	const [chosen, setChosen] = useState(loadTimer);
	return (
		<main class="narrow">
			<h1 tabIndex={-1}>Settings</h1>
			<fieldset class="choices">
				<legend>Time limit in Know by heart</legend>
				{TIMERS.map((timer) => (
					<label key={timer}>
						<input
							type="radio"
							name="timer"
							checked={timer === chosen}
							onChange={() => {
								setChosen(timer);
								saveTimer(timer);
							}}
						/>
						<span>
							<b>{LABELS[timer][0]}</b>
							<small>{LABELS[timer][1]}</small>
						</span>
					</label>
				))}
			</fieldset>
			<p class="muted">Saved on this device.</p>
		</main>
	);
}
