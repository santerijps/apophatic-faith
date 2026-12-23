/** A wrong answer in "Find the flaw". */
export interface Distractor {
	text: string;
	/** The heresy this answer belongs to, if it has a name. */
	heresy?: string;
}

export interface Heresy {
	id: string;
	name: string;
	aliases: string[];
	/** One-line form of the teaching, stated as its followers would have put it. */
	claim: string;
	/** Short refutation for the front page. */
	flaw: string;
	taught: string;
	rejected: string;
	orthodox: string;
	condemned: { year: string; where: string; by: string };
	taughtBy: string;
	opposedBy: string;
	sources: string[];
	/** Quiz statements. Each must point to this heresy and no other in the list of names. */
	statements: string[];
	/** Orthodox answer to every statement above. Must also stand alone as a true statement. */
	correction: string;
	distractors: [Distractor, Distractor, Distractor];
	/** Points the way without revealing whether a statement is Orthodox. */
	clue: string;
	/** Shown one per wrong guess, from vague to nearly giving it away. */
	hints: [string, string, string, string];
	/** Set to true only once the project owner has checked the entry. */
	reviewed: boolean;
}

export const HERESIES: Heresy[] = [
	{
		id: "apollinarianism",
		name: "Apollinarianism",
		aliases: [],
		claim: "The Word took a human body, but he himself took the place of the human mind.",
		flaw: "A man without a human mind is not a whole man. St Gregory the Theologian answered: “What is not assumed is not healed.”",
		taught: "Apollinaris, bishop of Laodicea, was a firm opponent of Arianism. To protect the unity of Christ, he taught that the Word took human flesh but not a rational human soul. The divine Word did in Christ what the mind does in us.",
		rejected:
			"It makes Christ’s humanity incomplete. The human mind is where sin begins and so most needs healing. If the Word did not take a human mind, he did not heal ours.",
		orthodox:
			"The Word became fully human. He took a body, a soul and a mind like ours in everything except sin, and he remained fully God.",
		condemned: {
			year: "381",
			where: "Constantinople",
			by: "Second Ecumenical Council",
		},
		taughtBy: "Apollinaris of Laodicea",
		opposedBy: "St Gregory the Theologian, St Gregory of Nyssa",
		sources: [
			"Second Ecumenical Council, Canon 1",
			"St Gregory the Theologian, Letter 101, to Cledonius",
			"St Gregory of Nyssa, Against Apollinaris",
		],
		statements: [
			"Christ has a human body but no human mind. In him the Word himself took the mind’s place.",
			"The human mind is changeable and prone to sin, so the Word cannot have taken one. In Christ, the divine mind governs human flesh.",
		],
		correction:
			"The Word took a complete human nature: body, soul and mind.",
		distractors: [
			{
				text: "The Word only appeared to have a human body.",
				heresy: "Docetism",
			},
			{
				text: "A man who was already living was adopted as Son of God.",
				heresy: "Adoptionism",
			},
			{
				text: "The Word’s humanity was absorbed into his divinity.",
				heresy: "Eutychianism",
			},
		],
		clue: "Ask whether anything human has been left out.",
		hints: [
			"Its teacher was a bishop who had fought against Arianism.",
			"It leaves Christ’s human nature incomplete.",
			"St Gregory the Theologian answered it with the words “What is not assumed is not healed.”",
			"The Second Ecumenical Council condemned it in 381. It is named after a bishop of Laodicea.",
		],
		reviewed: false,
	},
	{
		id: "arianism",
		name: "Arianism",
		aliases: [],
		claim: "The Son is the first and greatest creature. There was once when he was not.",
		flaw: "If the Son were a creature, he could not unite us to God. The Creed confesses him “begotten, not made, of one essence with the Father”.",
		taught: "Arius, a priest of Alexandria, taught that only the Father is without beginning. The Father made the Son out of nothing, before the ages, and through him made everything else. The Son is therefore called God, but is not God as the Father is.",
		rejected:
			"The Church worships the Son and is baptised in his name, and it does not worship creatures. Only God can save and deify us, so a created Son could not be our Saviour.",
		orthodox:
			"The Son is begotten of the Father before all ages, not made. He is of one essence (homoousios) with the Father, and equally eternal.",
		condemned: {
			year: "325",
			where: "Nicaea",
			by: "First Ecumenical Council",
		},
		taughtBy: "Arius of Alexandria",
		opposedBy: "St Alexander of Alexandria, St Athanasius the Great",
		sources: [
			"First Ecumenical Council, Creed and anathemas",
			"St Athanasius, Orations Against the Arians",
			"St Athanasius, On the Councils of Ariminum and Seleucia",
		],
		statements: [
			"The Father made the Son out of nothing. There was once when he was not, though he is the first and greatest of creatures.",
			"Only the Father has no beginning. Before anything else he made the Word, and through the Word he made the world.",
		],
		correction:
			"The Son is begotten of the Father before all ages, uncreated, and of one essence with him.",
		distractors: [
			{
				text: "The Father and the Son are one person under two names.",
				heresy: "Sabellianism",
			},
			{
				text: "The Son was a man whom God adopted because of his virtue.",
				heresy: "Adoptionism",
			},
			{
				text: "The Father and the Son are two separate Gods.",
				heresy: "Tritheism",
			},
		],
		clue: "Remember the Creed: “begotten, not made”.",
		hints: [
			"It spread in the fourth century and had the support of several emperors.",
			"It denies that the Son is of one essence with the Father.",
			"St Athanasius the Great was exiled five times for opposing it.",
			"The First Ecumenical Council condemned it in 325. It is named after a priest of Alexandria.",
		],
		reviewed: false,
	},
	{
		id: "eutychianism",
		name: "Eutychianism",
		aliases: ["Monophysitism"],
		claim: "After the union Christ has only one nature, because his humanity was absorbed into his divinity.",
		flaw: "If his humanity was swallowed up, he is no longer one of us. The two natures are united without confusion and without change.",
		taught: "Eutyches, the head of a monastery in Constantinople, confessed that Christ was from two natures before the union, but had one nature after it. He hesitated to say that Christ’s body is of one essence with ours.",
		rejected:
			"It makes Christ’s humanity disappear into his divinity. He would then no longer be truly human, and human nature would be dissolved rather than saved.",
		orthodox:
			"Christ is one person in two natures, united without confusion, without change, without division and without separation. He is of one essence with the Father in his divinity, and of one essence with us in his humanity.",
		condemned: {
			year: "451",
			where: "Chalcedon",
			by: "Fourth Ecumenical Council",
		},
		taughtBy: "Eutyches of Constantinople",
		opposedBy: "St Flavian of Constantinople, St Leo the Great",
		sources: [
			"Fourth Ecumenical Council, Definition of Faith",
			"St Leo the Great, Tome to Flavian (Letter 28)",
		],
		statements: [
			"Christ was from two natures before the union, but after it there is only one, for the human was absorbed by the divine.",
			"Christ’s humanity was lost in his divinity like a drop of honey in the sea. His body is not of the same essence as ours.",
		],
		correction:
			"Christ is one person in two natures, divine and human, united without confusion.",
		distractors: [
			{
				text: "Christ is two persons, one divine and one human, who act together.",
				heresy: "Nestorianism",
			},
			{
				text: "Christ is divine, with a human body but no human mind.",
				heresy: "Apollinarianism",
			},
			{
				text: "Christ is divine, and only seemed to be human.",
				heresy: "Docetism",
			},
		],
		clue: "Ask whether Christ is still one of us after the union.",
		hints: [
			"It arose among people who strongly opposed Nestorius.",
			"It leaves Christ divine but no longer truly human.",
			"St Leo the Great wrote his Tome against it.",
			"The Fourth Ecumenical Council condemned it in 451. It is named after the head of a monastery in Constantinople.",
		],
		reviewed: false,
	},
	{
		id: "iconoclasm",
		name: "Iconoclasm",
		aliases: [],
		claim: "Icons of Christ and the saints must not be made or venerated.",
		flaw: "The Word became flesh and was seen, so he can be depicted. The honour given to an icon passes to the one it shows.",
		taught: "From the 720s several Byzantine emperors had icons removed and destroyed. The iconoclasts argued that veneration of icons was idolatry, and that an icon of Christ either separates his humanity from his divinity or confuses the two.",
		rejected:
			"God forbade images of himself when he had not been seen. In Christ he took a visible body. To refuse his image is to put the reality of the Incarnation in doubt. An icon shows a person, not a nature.",
		orthodox:
			"Icons of Christ, the Mother of God, the angels and the saints are to be made and venerated. This veneration is not the worship that belongs to God alone, and it passes from the image to the one depicted.",
		condemned: {
			year: "787",
			where: "Nicaea",
			by: "Seventh Ecumenical Council",
		},
		taughtBy:
			"Emperors Leo III and Constantine V, and the Council of Hieria (754)",
		opposedBy:
			"St John of Damascus, St Theodore the Studite, the Empress St Theodora",
		sources: [
			"Seventh Ecumenical Council, Definition of Faith",
			"St John of Damascus, Three Treatises on the Divine Images",
			"St Theodore the Studite, On the Holy Icons",
		],
		statements: [
			"God cannot be depicted. Whoever paints Christ either divides him in two or confuses his divinity with his humanity.",
			"To bow before a painted image of Christ or his Mother is idolatry. Such images must be taken down.",
		],
		correction:
			"Christ may be depicted because he became truly human, and the honour shown to his icon passes to him.",
		distractors: [
			{
				text: "Icons may be made to teach the faith, but must never be venerated.",
			},
			{
				text: "Icons are to be given the same worship that is given to God.",
			},
			{ text: "The saints may be depicted, but Christ may not." },
		],
		clue: "Remember that the Word became flesh and was seen.",
		hints: [
			"It was enforced by emperors more than it was taught by theologians.",
			"St John of Damascus wrote against it from outside the empire.",
			"Its final defeat in 843 is celebrated on the first Sunday of Great Lent.",
			"The Seventh Ecumenical Council condemned it in 787. Its name means “breaking of images”.",
		],
		reviewed: false,
	},
	{
		id: "monothelitism",
		name: "Monothelitism",
		aliases: [],
		claim: "Christ has two natures, divine and human, but only one will.",
		flaw: "A human nature without a human will is not a whole human nature. In Gethsemane Christ prays, “not what I will, but what you will” (Mark 14:36).",
		taught: "In the seventh century Patriarch Sergius of Constantinople proposed the formula of one will in Christ, hoping to reconcile those who had rejected the Council of Chalcedon. The emperor Heraclius made it official in the Ekthesis of 638.",
		rejected:
			"Will belongs to nature. If Christ had no human will, his humanity was incomplete and our own will was not healed. St Maximus the Confessor defended this and suffered mutilation and exile for it.",
		orthodox:
			"Christ has two natural wills and two natural energies, divine and human. They are never opposed: his human will freely follows the divine.",
		condemned: {
			year: "680–681",
			where: "Constantinople",
			by: "Sixth Ecumenical Council",
		},
		taughtBy: "Sergius and Pyrrhus of Constantinople",
		opposedBy:
			"St Sophronius of Jerusalem, St Maximus the Confessor, St Martin of Rome",
		sources: [
			"Sixth Ecumenical Council, Definition of Faith",
			"St Maximus the Confessor, Disputation with Pyrrhus",
		],
		statements: [
			"Christ has two complete natures, divine and human, but only one will.",
			"Two wills in Christ would mean conflict within him. We confess both of his natures, but a single will.",
		],
		correction:
			"Christ has two natural wills, and his human will freely follows the divine.",
		distractors: [
			{
				text: "Christ has two wills because he is two persons.",
				heresy: "Nestorianism",
			},
			{
				text: "Christ has only a divine will because he had no human mind.",
				heresy: "Apollinarianism",
			},
			{
				text: "Christ has two wills, and they struggled against each other.",
			},
		],
		clue: "Remember Christ’s prayer in Gethsemane.",
		hints: [
			"It began as a compromise meant to restore unity in the empire.",
			"Its opponents pointed to Christ’s prayer in Gethsemane.",
			"St Maximus the Confessor was mutilated and exiled for opposing it.",
			"The Sixth Ecumenical Council condemned it in 680–681. Its name comes from the Greek for “one” and “will”.",
		],
		reviewed: false,
	},
	{
		id: "nestorianism",
		name: "Nestorianism",
		aliases: [],
		claim: "Mary gave birth to the man Christ, in whom the Word dwelt. She is not Mother of God.",
		flaw: "The one born of Mary is God the Word himself, who took flesh from her. Because he is one person, she is truly Theotokos.",
		taught: "Nestorius, archbishop of Constantinople, objected to calling Mary Theotokos, “she who gave birth to God”, and preferred Christotokos. He spoke of the Word and the man Jesus as joined together, in a way that his opponents understood as two persons.",
		rejected:
			"It divides Christ into two. If the one who was born, suffered and died was only a man joined to God, then God himself did not become man for our salvation.",
		orthodox:
			"Jesus Christ is one person, the Word of God, who took flesh and was born of the Virgin Mary. She is therefore truly Theotokos, Mother of God.",
		condemned: {
			year: "431",
			where: "Ephesus",
			by: "Third Ecumenical Council",
		},
		taughtBy: "Nestorius of Constantinople",
		opposedBy: "St Cyril of Alexandria",
		sources: [
			"Third Ecumenical Council, Acts",
			"St Cyril of Alexandria, Second and Third Letters to Nestorius",
		],
		statements: [
			"Mary gave birth only to the man Christ, in whom the Word of God dwelt as in a temple. She may be called Mother of Christ, but not Mother of God.",
			"The Word and the man Jesus are two persons, joined in honour and will. The man died on the cross, but it cannot be said that God the Word died in the flesh.",
		],
		correction:
			"God the Word himself was born of Mary and died on the cross in the flesh, so she is truly Mother of God.",
		distractors: [
			{
				text: "Mary’s son was an ordinary man until God adopted him at his baptism.",
				heresy: "Adoptionism",
			},
			{
				text: "The Word passed through Mary without taking anything from her.",
				heresy: "Gnosticism",
			},
			{
				text: "Mary gave birth to the Word, who is the highest of God’s creatures.",
				heresy: "Arianism",
			},
		],
		clue: "Ask who was born of Mary: one person, or two?",
		hints: [
			"It was condemned in the fifth century.",
			"Its teacher was archbishop of Constantinople.",
			"St Cyril of Alexandria was its chief opponent.",
			"The Third Ecumenical Council condemned it in 431, and upheld the title Theotokos.",
		],
		reviewed: false,
	},
	{
		id: "origenism",
		name: "Origenism",
		aliases: [],
		claim: "Souls existed before their bodies, and in the end all will return to their first state.",
		flaw: "The body is not a punishment for an earlier fall. God creates each person as soul and body together, and raises the body too.",
		taught: "Origen, a learned and influential teacher of the third century, proposed that souls existed and fell before receiving bodies. Later followers, above all Evagrius and monks in Palestine, developed this into a system that ends with every spirit restored to its first state.",
		rejected:
			"It makes the body a result of sin instead of God’s good creation, and leaves little room for the resurrection of the body. It also treats the final restoration of all, even the demons, as a certainty, against human freedom and Christ’s own warnings.",
		orthodox:
			"Soul and body are created together, and both are good. The dead will be raised in their bodies, and Christ will judge the living and the dead.",
		condemned: {
			year: "553",
			where: "Constantinople",
			by: "Fifth Ecumenical Council",
		},
		taughtBy: "Origen of Alexandria, and later Evagrius of Pontus",
		opposedBy:
			"St Epiphanius of Cyprus, St Sabas the Sanctified, the Emperor St Justinian",
		sources: [
			"Fifth Ecumenical Council, Canon 11, which names Origen",
			"The fifteen anathemas against Origen (553). Historians debate how they relate to the council’s formal sessions",
			"St Justinian, Letter to Menas (543)",
		],
		statements: [
			"Souls existed before their bodies. They grew cold in their love for God, fell, and were given bodies as a result.",
			"In the end every spirit, even the demons, will be restored to its first state, before there were bodies.",
		],
		correction:
			"God creates soul and body together, raises the dead in their bodies, and will judge them.",
		distractors: [
			{
				text: "The body was made by an evil power, and salvation is escape from it.",
				heresy: "Manichaeism",
			},
			{
				text: "Souls pass from one body to another until they are pure.",
			},
			{
				text: "The soul dies with the body and is made anew at the resurrection.",
			},
		],
		clue: "Ask whether the body is a gift or a punishment.",
		hints: [
			"It is named after a man who lived three centuries before the council that condemned him.",
			"It was popular among some monks in Palestine.",
			"Its teacher was among the most learned biblical scholars of the early Church.",
			"The Fifth Ecumenical Council condemned it in 553. Its namesake taught in Alexandria.",
		],
		reviewed: false,
	},
	{
		id: "pneumatomachianism",
		name: "Pneumatomachianism",
		aliases: ["Macedonianism"],
		claim: "The Holy Spirit is not God, but a created servant of the Father and the Son.",
		flaw: "The Spirit gives life and makes us holy, which only God can do. He is worshipped and glorified together with the Father and the Son.",
		taught: "In the fourth century some who accepted, or nearly accepted, the divinity of the Son would not say the same of the Holy Spirit. They called him a servant like the angels, though greater. Their opponents named them Pneumatomachi, “fighters against the Spirit”.",
		rejected:
			"We are baptised in the name of the Father, the Son and the Holy Spirit. If the Spirit were a creature, he could not unite us to God, and the Trinity would not be the Trinity.",
		orthodox:
			"The Holy Spirit is Lord and Giver of life. He proceeds from the Father, and is worshipped and glorified together with the Father and the Son.",
		condemned: {
			year: "381",
			where: "Constantinople",
			by: "Second Ecumenical Council",
		},
		taughtBy:
			"Eustathius of Sebaste. Macedonius of Constantinople is traditionally named too",
		opposedBy:
			"St Athanasius the Great, St Basil the Great, St Gregory the Theologian",
		sources: [
			"Second Ecumenical Council, Creed and Canon 1",
			"St Basil the Great, On the Holy Spirit",
			"St Gregory the Theologian, Oration 31",
		],
		statements: [
			"The Holy Spirit is a servant of God, created before the angels and greater than they are.",
			"The Son may be honoured with the Father, but the Holy Spirit is not God and must not be worshipped with them.",
		],
		correction:
			"The Holy Spirit is Lord and Giver of life, worshipped together with the Father and the Son.",
		distractors: [
			{
				text: "The Holy Spirit is another name for the Father.",
				heresy: "Sabellianism",
			},
			{
				text: "The Holy Spirit is a third God beside the Father and the Son.",
				heresy: "Tritheism",
			},
			{ text: "The Holy Spirit is God’s power, but not a person." },
		],
		clue: "Remember how the Creed speaks of the Holy Spirit.",
		hints: [
			"It troubled the Church in the second half of the fourth century.",
			"It concerns the third person of the Trinity.",
			"St Basil the Great wrote a famous treatise against it.",
			"The Second Ecumenical Council condemned it in 381. Its name means “fighting against the Spirit”.",
		],
		reviewed: false,
	},
];

/** Offered as wrong answers in quizzes. They have no dictionary entries yet. */
const NAMES_WITHOUT_ENTRY = [
	"Adoptionism",
	"Barlaamism",
	"Bogomilism",
	"Docetism",
	"Donatism",
	"Ebionism",
	"Ethnophyletism",
	"Gnosticism",
	"Manichaeism",
	"Marcionism",
	"Messalianism",
	"Montanism",
	"Novatianism",
	"Pelagianism",
	"Sabellianism",
	"Tritheism",
];

export const ALL_NAMES = [
	...HERESIES.map((h) => h.name),
	...NAMES_WITHOUT_ENTRY,
].sort();

/** Heresies whose name, alias, claim or teaching contains the query. */
export function searchHeresies(query: string): Heresy[] {
	const q = query.trim().toLowerCase();
	return HERESIES.filter((h) =>
		[h.name, ...h.aliases, h.claim, h.taught].some((text) =>
			text.toLowerCase().includes(q),
		),
	);
}

/** Names containing the query, also matching aliases, so "mono" finds Eutychianism. */
export function filterNames(query: string): string[] {
	const q = query.trim().toLowerCase();
	return ALL_NAMES.filter((name) => {
		const aliases = HERESIES.find((h) => h.name === name)?.aliases ?? [];
		return [name, ...aliases].some((text) =>
			text.toLowerCase().includes(q),
		);
	});
}

/** Everyone sees the same heresy on the same local calendar date. */
export function heresyOfTheDay(date: Date): Heresy {
	const day =
		Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) /
		86_400_000;
	return HERESIES[day % HERESIES.length]!;
}
