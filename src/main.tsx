import { render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Cross } from "./ornament";
import { Dictionary, Entry, Home, NotFound } from "./pages";
import { KINDS, MODES } from "./quiz";
import { QuizPage } from "./quiz-page";
import { SettingsPage } from "./settings-page";

/** The title in index.html, which search engines show. */
const HOME_TITLE = document.title;

function currentPath(): string {
	return location.hash.replace(/^#\/?/, "");
}

function Page({ path }: { path: string }) {
	const [section, id, option] = path.split("/");
	const kind = KINDS.find((k) => k === id);
	const mode = MODES.find((m) => m === option);
	if (path === "") return <Home />;
	if (path === "settings") return <SettingsPage />;
	if (section === "quiz" && kind && mode)
		return <QuizPage kind={kind} mode={mode} />;
	if (section === "dictionary")
		return id ? <Entry id={id} /> : <Dictionary />;
	return <NotFound />;
}

function App() {
	const [path, setPath] = useState(currentPath);
	const firstRender = useRef(true);

	useEffect(() => {
		const onHashChange = () => setPath(currentPath());
		addEventListener("hashchange", onHashChange);
		return () => removeEventListener("hashchange", onHashChange);
	}, []);

	useEffect(() => {
		const heading = document.querySelector("h1");
		document.title =
			path && heading
				? `${heading.textContent} | Apophatic Faith`
				: HOME_TITLE;
		if (!firstRender.current) {
			heading?.focus({ preventScroll: true });
			scrollTo(0, 0);
		}
		firstRender.current = false;
	}, [path]);

	return (
		<>
			<header class="masthead">
				<a class="name" href="#/">
					<Cross />
					Apophatic Faith
				</a>
				<nav aria-label="Main">
					<a href="#/dictionary">Dictionary</a>
					<a href="#/settings">Settings</a>
				</nav>
			</header>
			<Page key={path} path={path} />
		</>
	);
}

render(<App />, document.getElementById("app")!);
