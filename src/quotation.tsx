import type { Quote } from "./heresies";

export function Quotation({ quote }: { quote: Quote }) {
	return (
		<figure class="quotation">
			<blockquote>“{quote.text}”</blockquote>
			<figcaption>
				{quote.author}, <cite>{quote.work}</cite>
			</figcaption>
		</figure>
	);
}
