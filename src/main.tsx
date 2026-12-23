import { render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { Cross } from "./ornament";
import { Dictionary, Entry, Home, NotFound } from "./pages";
import { QuizPage } from "./quiz-page";

function currentPath(): string {
	return location.hash.replace(/^#\/?/, "");
}

function Page({ path }: { path: string }) {
	const [section, id] = path.split("/");
	if (path === "") return <Home />;
	if (path === "quiz/name") return <QuizPage />;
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
				: "Apophatic Faith";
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
				</nav>
			</header>
			<Page key={path} path={path} />
		</>
	);
}

render(<App />, document.getElementById("app")!);
