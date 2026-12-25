import type { Heresy } from "../heresies";

/** Rejected in the time of the seven ecumenical councils (325–787). */
export const ECUMENICAL: Heresy[] = [
	{
		id: "apollinarianism",
		name: "Apollinarianism",
		aliases: [],
		claim: "The Word took a human body, but he himself took the place of the human mind.",
		flaw: "A man without a human mind is not a whole man. St Gregory the Theologian answered: “What is not assumed is not healed.”",
		taught: "Apollinaris, bishop of Laodicea, was a firm opponent of Arianism. To protect the unity of Christ, he taught that the Word took human flesh but not a rational human soul. The divine Word did in Christ what the mind does in us.",
		rejected:
			"It makes Christ’s humanity incomplete. The human mind is where sin begins and so most needs healing. If the Word did not take a human mind, he did not heal ours.",
		consequence:
			"If Christ had no human mind, then he never thought, learned or chose as a man, and his obedience was not human obedience. Our minds stay unhealed, and salvation reaches only the flesh.",
		orthodox:
			"The Word became fully human. He took a body, a soul and a mind like ours in everything except sin, and he remained fully God.",
		quote: {
			text: "For that which He has not assumed He has not healed; but that which is united to His Godhead is also saved.",
			author: "St Gregory the Theologian",
			work: "Letter 101, to Cledonius",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "381",
			where: "Constantinople",
			by: "Second Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "Two complete things cannot become one. If Christ had a human mind beside the divine Word, there would be two persons in him. The Word therefore took our flesh, and is himself its mind.",
			orthodox:
				"Sin begins in the mind, so our mind needed healing even more than our body did. The Word therefore took a human mind as well as human flesh when he became man.",
			slip: "A mind belongs to human nature. It is not a second person. “What is not assumed is not healed.”",
		},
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
		consequence:
			"If the Son is a creature, then Christians worship a creature, which is idolatry. God himself has not come to us, and the one who claims to unite us with God stands on our side of the gulf.",
		orthodox:
			"The Son is begotten of the Father before all ages, not made. He is of one essence (homoousios) with the Father, and equally eternal.",
		quote: {
			text: "For He was made man that we might be made God …",
			author: "St Athanasius the Great",
			work: "On the Incarnation 54",
			volume: "Nicene and Post-Nicene Fathers 2.4",
		},
		condemned: {
			year: "325",
			where: "Nicaea",
			by: "First Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "A father always exists before his son, and Christ himself says, “The Father is greater than I” (John 14:28). The Son was made before all the ages and stands above everything else, yet he had a beginning.",
			orthodox:
				"The Father is the source of the Son, and so Christ can say, “The Father is greater than I” (John 14:28). Yet the Son never had a beginning, and is God as fully as the Father is.",
			slip: "Only birth in time has a before and an after. The Father was never without his Son.",
		},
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
		consequence:
			"If the human is absorbed by the divine, then union with God destroys what we are. Our own salvation would mean ceasing to be human, and no one of our nature would sit at the right hand of the Father.",
		orthodox:
			"Christ is one person in two natures, united without confusion, without change, without division and without separation. He is of one essence with the Father in his divinity, and of one essence with us in his humanity.",
		quote: {
			text: "For as God is not changed by the showing of pity, so man is not swallowed up by the dignity.",
			author: "St Leo the Great",
			work: "Tome to Flavian (Letter 28)",
			volume: "Nicene and Post-Nicene Fathers 2.12",
		},
		condemned: {
			year: "451",
			where: "Chalcedon",
			by: "Fourth Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "The divine nature is infinite, and ours is very small. When the two were united in Christ, the human was taken up into the divine like a drop of honey in the sea. Since then he has had one nature.",
			orthodox:
				"The divine nature is infinite, and ours is very small. Even so, the human was not swallowed up when the two were united in Christ. He remains complete in both natures, and is one person.",
			slip: "If his humanity had been swallowed up, he would no longer be man, and we would not be united to God in him.",
		},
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
		consequence:
			"If Christ cannot be depicted, then it seems he was not truly seen and touched, and the Incarnation becomes an idea. Matter could not carry holiness, which also puts relics, the cross and the sacraments in doubt.",
		orthodox:
			"Icons of Christ, the Mother of God, the angels and the saints are to be made and venerated. This veneration is not the worship that belongs to God alone, and it passes from the image to the one depicted.",
		quote: {
			text: "For the honour which is paid to the image passes on to that which the image represents, and he who reveres the image reveres in it the subject represented.",
			author: "Seventh Ecumenical Council",
			work: "Decree (787)",
			volume: "Nicene and Post-Nicene Fathers 2.14",
		},
		condemned: {
			year: "787",
			where: "Nicaea",
			by: "Seventh Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "Christ is God, and God cannot be painted. An icon shows his body but not his divinity, and so it cuts him in two. We honour him better by prayer and a holy life than by painted wood.",
			orthodox:
				"No one can paint the divine nature. But God the Word was seen and touched as a man, so we may paint him, and when we bow before his icon the honour passes to him.",
			slip: "An icon shows a person, not a nature. The person who was seen is God the Word.",
		},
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
		consequence:
			"If Christ had no human will, then “not my will, but yours, be done” was only a show. No human being has then ever fully obeyed God, and our will, where sin begins, is left unhealed.",
		orthodox:
			"Christ has two natural wills and two natural energies, divine and human. They are never opposed: his human will freely follows the divine.",
		quote: {
			text: "And these two natural wills are not contrary the one to the other (God forbid!) … but his human will follows and that not as resisting and reluctant, but rather as subject to his divine and omnipotent will.",
			author: "Sixth Ecumenical Council",
			work: "Definition of Faith (681)",
			volume: "Nicene and Post-Nicene Fathers 2.14",
		},
		condemned: {
			year: "680–681",
			where: "Constantinople",
			by: "Sixth Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "Christ was never divided within himself, as we are when we want two things at once. He has two complete natures, but it would be wrong to give him two wills. In him there is only the will of God.",
			orthodox:
				"In Gethsemane Christ prayed, “Not my will, but yours, be done” (Luke 22:42). He therefore has a human will as well as the divine will, though the two are never opposed.",
			slip: "Two wills do not have to conflict. If he had no human will, ours would not be healed.",
		},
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
		consequence:
			"If the Word and Jesus are two, then only a man died for us, and the death of a man cannot save the world. In the Eucharist we would receive the flesh of a man, and not the life-giving flesh of God.",
		orthodox:
			"Jesus Christ is one person, the Word of God, who took flesh and was born of the Virgin Mary. She is therefore truly Theotokos, Mother of God.",
		quote: {
			text: "If anyone will not confess that the Emmanuel is very God, and that therefore the Holy Virgin is the Mother of God (Theotokos), inasmuch as in the flesh she bore the Word of God made flesh … let him be anathema.",
			author: "St Cyril of Alexandria",
			work: "First of the Twelve Anathemas",
			volume: "Nicene and Post-Nicene Fathers 2.14",
		},
		condemned: {
			year: "431",
			where: "Ephesus",
			by: "Third Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "God has no beginning, so no woman can be his mother. Mary gave birth to the man in whom God dwelt. It is more careful, and more reverent, to call her Mother of Christ and not Mother of God.",
			orthodox:
				"Christ did not receive his divinity from Mary, for it has no beginning. She is called Mother of God because the child she bore is God the Word himself, and not a man in whom God dwelt.",
			slip: "A mother gives birth to a person, not to a nature, and the person born of Mary is God.",
		},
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
		consequence:
			"If bodies are the result of a fall, then the body is a prison to escape and its resurrection makes no sense. If everyone must be restored, then our choices do not finally matter, and a restored soul might even fall again.",
		orthodox:
			"Soul and body are created together, and both are good. The dead will be raised in their bodies, and Christ will judge the living and the dead.",
		quote: {
			text: "Further, body and soul were formed at one and the same time, not first the one and then the other, as Origen so senselessly supposes.",
			author: "St John of Damascus",
			work: "Exact Exposition of the Orthodox Faith 2.12",
			volume: "Nicene and Post-Nicene Fathers 2.9",
		},
		condemned: {
			year: "553",
			where: "Constantinople",
			by: "Fifth Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "God is just, yet one child is born healthy and another blind. This cannot be chance. Their souls lived before their bodies did, and each has received the life that it earned.",
			orthodox:
				"God is just, yet one child is born healthy and another blind. This is not a payment for an earlier life. God creates the soul together with the body, and neither exists before the other.",
			slip: "Christ said of the man born blind, “Neither this man nor his parents sinned” (John 9:3).",
		},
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
		consequence:
			"If the Spirit is a creature, then baptism joins us to a creature, and what lives in us is not God. The holiness and deification that the Church promises would be impossible.",
		orthodox:
			"The Holy Spirit is Lord and Giver of life. He proceeds from the Father, and is worshipped and glorified together with the Father and the Son.",
		quote: {
			text: "Is the Spirit God? Most certainly. Well then, is He Consubstantial? Yes, if He is God.",
			author: "St Gregory the Theologian",
			work: "Oration 31.10",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "381",
			where: "Constantinople",
			by: "Second Ecumenical Council",
			period: "ecumenical",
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
		reasoned: {
			heresy: "The Holy Spirit is sent, and whoever is sent serves the one who sends him. He is greater than all the angels and deserves our honour, but we should keep our worship for the Father and the Son.",
			orthodox:
				"The Holy Spirit is sent to us, but this does not make him a servant or place him among the angels. The Son was sent as well, and we worship the Spirit together with him and the Father.",
			slip: "The Son was sent too, and is not a creature. To lie to the Spirit is to lie to God (Acts 5:3–4).",
		},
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
	{
		id: "aphthartodocetism",
		name: "Aphthartodocetism",
		aliases: ["Julianism"],
		claim: "Christ’s body was free from all weakness from the moment of his conception.",
		flaw: "Christ truly hungered, tired and died, as we do. He freely accepted these weaknesses, though not sin, and his body became incorruptible in the Resurrection.",
		taught: "Julian of Halicarnassus taught that the body of Christ was incorruptible from the first moment of its union with the Word. Hunger, weariness and pain were not natural to it, and he felt them only because he allowed it each time, as if by a miracle.",
		rejected:
			"It makes the humanity of Christ different from ours. If hunger and death did not truly belong to the nature he took, he did not heal our mortal nature from within.",
		consequence:
			"If hunger, pain and death were foreign to Christ’s body, then his Passion was close to a performance. He would not have shared our condition, and could not be a comfort or an example to those who suffer.",
		orthodox:
			"Christ took our nature with its blameless weaknesses, such as hunger, tiredness and death. He bore them freely, and after the Resurrection his body is incorruptible.",
		quote: {
			text: "For if it were incorruptible it was not really, but only apparently, of the same essence as ours, and what the Gospel tells us happened, viz. the hunger, the thirst, the nails, the wound in His side, the death, did not actually occur.",
			author: "St John of Damascus",
			work: "Exact Exposition of the Orthodox Faith 3.28",
			volume: "Nicene and Post-Nicene Fathers 2.9",
		},
		condemned: {
			year: "6th century",
			where: "Constantinople and the East",
			by: "Rejected by the Fathers",
			period: "ecumenical",
		},
		taughtBy: "Julian of Halicarnassus",
		opposedBy: "St Eutychius of Constantinople, St John of Damascus",
		sources: [
			"St John of Damascus, Exact Exposition of the Orthodox Faith 3.28",
		],
		statements: [
			"From his conception Christ’s body was incorruptible. He hungered and tired only when he chose to, by a kind of miracle.",
			"Christ’s flesh was real, but was by nature unable to suffer or decay even before the Resurrection.",
		],
		correction:
			"Christ freely took a mortal body like ours, and it became incorruptible when he rose.",
		reasoned: {
			heresy: "Decay and death came into the world through sin, but Christ was without sin. His body was therefore incorruptible from his conception, and he felt hunger and pain only when he chose to allow it.",
			orthodox:
				"Christ was without sin, and death had no claim on him. He still took a body that by nature could hunger, tire and die, as ours can. It became incorruptible when he rose.",
			slip: "He did not owe death anything, but he freely took our mortal condition and really lived in it.",
		},
		distractors: [
			{
				text: "Christ had no real body, so he could not suffer.",
				heresy: "Docetism",
			},
			{ text: "Christ was bound to hunger and die against his will." },
			{ text: "Christ’s body decayed in the tomb like any other." },
		],
		clue: "Ask what changed in Christ’s body when he rose.",
		hints: [
			"It arose among people who rejected the Council of Chalcedon.",
			"It concerns the hunger, tiredness and pain of Christ.",
			"The emperor Justinian favoured it at the end of his life.",
			"Julian of Halicarnassus taught it. Its name joins the Greek words for “incorruptible” and “to seem”.",
		],
		reviewed: false,
	},
	{
		id: "eunomianism",
		name: "Eunomianism",
		aliases: ["Anomoeanism"],
		claim: "God’s essence can be fully known, and the Son is unlike the Father in essence.",
		flaw: "We know God from his works and his energies, but his essence is beyond every created mind.",
		taught: "Aetius and Eunomius took the teaching of Arius further. They said that God’s essence is simply to be unbegotten, and that whoever knows this word knows God as well as he knows himself. Since the Son is begotten, his essence must be unlike the Father’s.",
		rejected:
			"It reduces God to a definition. The Cappadocian Fathers answered that “unbegotten” tells us how the Father exists, not what God is.",
		consequence:
			"If God can be defined, then he is no bigger than our idea of him. Faith becomes a matter of correct reasoning, prayer and awe lose their purpose, and the Son is again reduced to a creature.",
		orthodox:
			"God’s essence is beyond all knowledge. The Son is of one essence with the Father, and is distinguished from him only by being begotten.",
		quote: {
			text: "… in my opinion it is impossible to express Him, and yet more impossible to conceive Him.",
			author: "St Gregory the Theologian",
			work: "Oration 28.4",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "381",
			where: "Constantinople",
			by: "Second Ecumenical Council",
			period: "ecumenical",
		},
		taughtBy: "Aetius of Antioch, Eunomius of Cyzicus",
		opposedBy:
			"St Basil the Great, St Gregory of Nyssa, St John Chrysostom",
		sources: [
			"Second Ecumenical Council, Canon 1",
			"St Basil the Great, Against Eunomius",
			"St John Chrysostom, On the Incomprehensible Nature of God",
		],
		statements: [
			"God’s essence is to be unbegotten. Whoever understands this word knows God as fully as God knows himself.",
			"The Son is begotten, and the essence of God is to be unbegotten. Therefore the Son is altogether unlike the Father in essence.",
		],
		correction:
			"God’s essence is beyond our knowledge, and the Son shares it fully with the Father.",
		reasoned: {
			heresy: "We cannot worship what we do not know, and God does not hide from us. He is the one who was not begotten by anyone. Whoever understands this has understood the essence of God.",
			orthodox:
				"We do not worship an unknown God, for he has shown himself to us in his works. But what he is in his essence no one understands, not even the highest of the angels.",
			slip: "We know God by what he does. “Unbegotten” says that he has no origin, and does not tell us what he is.",
		},
		distractors: [
			{
				text: "God cannot be known at all, and even his grace is something created.",
				heresy: "Barlaamism",
			},
			{
				text: "God’s essence is known through secret teaching given to a few.",
				heresy: "Gnosticism",
			},
			{
				text: "The Son is like the Father, but not of the same essence.",
			},
		],
		clue: "Ask whether a created mind can grasp what God is.",
		hints: [
			"It takes an earlier heresy to its extreme.",
			"It claims to know a great deal about God.",
			"St Basil the Great and St Gregory of Nyssa both wrote books against its teacher.",
			"The Second Ecumenical Council condemned it in 381. It is named after a bishop of Cyzicus.",
		],
		reviewed: false,
	},
	{
		id: "marcellianism",
		name: "Marcellianism",
		aliases: [],
		claim: "The Son’s kingdom will end when the Word returns into the Father.",
		flaw: "The Creed says of Christ that his “kingdom shall have no end”. The Son is a distinct person for ever.",
		taught: "Marcellus, bishop of Ancyra, was an opponent of Arius. He was understood to teach that God is a single being who expands into Father, Son and Spirit for the sake of creation and salvation, and that this expansion will at last be drawn back.",
		rejected:
			"It makes the Son a passing phase in God. The Trinity is what God is eternally, and Christ remains God and man for ever.",
		consequence:
			"If the Son returns into God, then the Incarnation is temporary, and so is our union with God through it. We would lose the very person in whom we were promised eternal life.",
		orthodox:
			"The Father, the Son and the Holy Spirit are eternally three persons. Christ sits at the right hand of the Father, and his kingdom shall have no end.",
		quote: {
			text: "And shouldest thou ever hear any say that the kingdom of Christ shall have an end, abhor the heresy …",
			author: "St Cyril of Jerusalem",
			work: "Catechetical Lecture 15.27",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "381",
			where: "Constantinople",
			by: "Second Ecumenical Council",
			period: "ecumenical",
		},
		taughtBy: "Marcellus of Ancyra",
		opposedBy: "St Basil the Great, St Cyril of Jerusalem",
		sources: [
			"Second Ecumenical Council, Creed and Canon 1",
			"St Cyril of Jerusalem, Catechetical Lecture 15",
		],
		statements: [
			"The Word came forth from God for creation and salvation. When all is finished he will return into God, and his kingdom will end.",
			"God is one being who expands into a Trinity for our sake, and at the end this expansion will be drawn back.",
		],
		correction:
			"The Son is a distinct person for ever, and his kingdom will have no end.",
		reasoned: {
			heresy: "St Paul says that the Son will hand over the kingdom to the Father, so that God may be all in all (1 Corinthians 15:24–28). His reign will then be complete, and the Word will return into God from whom he came.",
			orthodox:
				"St Paul says that the Son will hand over the kingdom to the Father (1 Corinthians 15:24). This does not mean that he will stop reigning, or that he will ever cease to be a distinct person.",
			slip: "He presents his finished work to the Father. “Of his kingdom there will be no end” (Luke 1:33).",
		},
		distractors: [
			{
				text: "The Son is for ever, but as the first of the creatures.",
				heresy: "Arianism",
			},
			{
				text: "The Son was never distinct from the Father, even for a time.",
				heresy: "Sabellianism",
			},
			{
				text: "The Son will lay aside his human nature at the end of the world.",
			},
		],
		clue: "Remember what the Creed says about the kingdom of Christ.",
		hints: [
			"Its teacher was an ally of St Athanasius against Arius.",
			"It sees the Trinity as something that has a beginning and an end.",
			"A phrase in the Creed is usually explained as an answer to it.",
			"The Second Ecumenical Council condemned it in 381. It is named after a bishop of Ancyra.",
		],
		reviewed: false,
	},
	{
		id: "messalianism",
		name: "Messalianism",
		aliases: ["Euchites"],
		claim: "Only constant prayer drives out the demon that lives in every soul. Baptism cannot.",
		flaw: "Baptism truly unites us with Christ. Prayer makes the gift of baptism grow, but does not replace it.",
		taught: "The Messalians, whose name means “those who pray”, began in Syria and Mesopotamia. They taught that a demon lives in every person from birth, that baptism does not remove it, and that prayer alone brings freedom and even a bodily vision of God. Many refused to work.",
		rejected:
			"It makes the sacraments useless and measures grace by what a person feels. The Fathers taught unceasing prayer, but within the life of the Church.",
		consequence:
			"If prayer alone saves, then baptism, Communion and the Church herself can be set aside. People begin to trust their own experiences, and are easily led into pride and delusion.",
		orthodox:
			"Baptism cleanses us from sin and gives us new life in Christ. Prayer, the sacraments, work and love of our neighbour belong together.",
		quote: {
			text: "Great is the Baptism that lies before you: a ransom to captives; a remission of offences; a death of sin; a new-birth of the soul …",
			author: "St Cyril of Jerusalem",
			work: "Procatechesis 16",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "431",
			where: "Ephesus",
			by: "Third Ecumenical Council",
			period: "ecumenical",
		},
		taughtBy: "Adelphius and others",
		opposedBy: "St Flavian of Antioch, St Amphilochius of Iconium",
		sources: [
			"Third Ecumenical Council, decision on the Messalians",
			"St John of Damascus, On Heresies 80",
		],
		statements: [
			"A demon lives in every soul from birth. Baptism cannot remove it, and only prayer without ceasing drives it out.",
			"One who prays constantly will see God with bodily eyes, and no longer needs fasting, work or the sacraments.",
		],
		correction:
			"Baptism truly frees us from sin, and prayer makes its grace bear fruit.",
		reasoned: {
			heresy: "Even baptised people go on sinning, so there must be an evil in us that baptism does not touch. This is why St Paul says, “Pray without ceasing” (1 Thessalonians 5:17). Only such prayer can drive it out.",
			orthodox:
				"Even baptised people go on sinning, and must pray and struggle all their lives. This is not because baptism failed. It truly freed them, and prayer makes its grace bear fruit.",
			slip: "Baptism frees us, but does not take away our freedom. We can still turn back to sin.",
		},
		distractors: [
			{
				text: "Baptism frees no one, since we are born with no need of healing.",
				heresy: "Pelagianism",
			},
			{ text: "Baptism saves us even if we never pray or repent." },
			{
				text: "Baptism is true only when the one who baptises is holy.",
				heresy: "Donatism",
			},
		],
		clue: "Ask what God gives us in baptism.",
		hints: [
			"It spread among monks in Syria and Mesopotamia.",
			"It took something good, and made it the only thing needed.",
			"Its followers often refused to work.",
			"The Third Ecumenical Council condemned it in 431. Its name is Syriac for “those who pray”.",
		],
		reviewed: false,
	},
	{
		id: "monoenergism",
		name: "Monoenergism",
		aliases: [],
		claim: "Christ has two natures, but only one energy, or activity.",
		flaw: "What has no activity of its own is not a real nature. Christ acts as God and as man, and is one in doing both.",
		taught: "In 633 Patriarch Cyrus of Alexandria reached a union with opponents of Chalcedon. It was based on the phrase that the one Christ works “with one theandric energy”. When St Sophronius protested, its supporters moved the discussion from energy to will.",
		rejected:
			"Activity belongs to nature. If Christ had only one, then either his divinity or his humanity did nothing, and Chalcedon was accepted in words only.",
		consequence:
			"If Christ has only one activity, then his human actions were not really human. God would act through a passive instrument, and our own work with God’s grace would have no foundation in Christ.",
		orthodox:
			"Christ has two natural energies, divine and human, without division or confusion. The same person raises Lazarus as God and weeps for him as man.",
		quote: {
			text: "For each form does what is proper to it with the co-operation of the other; that is the Word performing what appertains to the Word, and the flesh carrying out what appertains to the flesh.",
			author: "St Leo the Great",
			work: "Tome to Flavian (Letter 28)",
			volume: "Nicene and Post-Nicene Fathers 2.12",
		},
		condemned: {
			year: "680–681",
			where: "Constantinople",
			by: "Sixth Ecumenical Council",
			period: "ecumenical",
		},
		taughtBy: "Cyrus of Alexandria, Sergius of Constantinople",
		opposedBy: "St Sophronius of Jerusalem, St Maximus the Confessor",
		sources: [
			"Sixth Ecumenical Council, Definition of Faith",
			"St Sophronius of Jerusalem, Synodical Letter",
		],
		statements: [
			"Christ has two natures, but all that he does comes from one divine-human activity.",
			"We confess in Christ two natures and one energy, by which he works both miracles and human deeds.",
		],
		correction:
			"Christ has two natural energies, divine and human, and is one person in both.",
		reasoned: {
			heresy: "It is the person who acts, and Christ is one person. When he touched the leper and healed him, it was a single deed. He has two natures, but we should confess only one activity in him.",
			orthodox:
				"When Christ touched the leper and healed him, one and the same person was acting. We should still confess two activities in him, for the touch was human and the healing was divine.",
			slip: "The person acts, but by the powers of a nature. A nature without its own activity is not real.",
		},
		distractors: [
			{
				text: "Christ has two energies because two persons act in him.",
				heresy: "Nestorianism",
			},
			{
				text: "Christ’s human nature did nothing, because it was absorbed.",
				heresy: "Eutychianism",
			},
			{
				text: "Christ worked miracles as a man only, by the help of God.",
			},
		],
		clue: "Think of Christ weeping for Lazarus, and then raising him.",
		hints: [
			"It was a seventh-century attempt at reunion.",
			"It came just before another heresy that is closely related to it.",
			"St Sophronius of Jerusalem was the first to oppose it.",
			"The Sixth Ecumenical Council condemned it in 680–681. Its name comes from the Greek for “one” and “activity”.",
		],
		reviewed: false,
	},
	{
		id: "pelagianism",
		name: "Pelagianism",
		aliases: [],
		claim: "We can live without sin and be saved by our own effort, without the help of grace.",
		flaw: "“Without me you can do nothing” (John 15:5). Our will must work, but it works together with God’s grace.",
		taught: "Pelagius, a strict moral teacher in Rome, and his follower Celestius taught that Adam’s sin harmed only Adam. Human nature is as healthy as ever, and grace is mainly the gift of free will, the law and Christ’s good example.",
		rejected:
			"If we could save ourselves, Christ would only be a teacher and not our Saviour. Everyone is born into a fallen and mortal condition that only he can heal.",
		consequence:
			"If willpower is enough, then the cross was not necessary, and neither are prayer, baptism or Communion. The strong become proud of themselves, and the weak are left without hope.",
		orthodox:
			"We inherit death and corruption from Adam, though not his personal guilt. Salvation is synergy: God’s grace comes first, and our free will works with it.",
		quote: {
			text: "For the Lord spake concerning the fruits of the commandments, when he said: “Without me ye can do nothing,” and not “Without me ye could do it but with difficulty.”",
			author: "Council of Carthage (418)",
			work: "Canon on grace",
			volume: "Nicene and Post-Nicene Fathers 2.14",
		},
		condemned: {
			year: "431",
			where: "Ephesus",
			by: "Third Ecumenical Council, after the Council of Carthage in 418",
			period: "ecumenical",
		},
		taughtBy: "Pelagius, Celestius, Julian of Eclanum",
		opposedBy: "St Augustine of Hippo, St Jerome",
		sources: [
			"Third Ecumenical Council, Canons 1 and 4, against Celestius",
			"Council of Carthage (418), canons on grace",
		],
		statements: [
			"Adam’s sin harmed only himself. Everyone is born as he was before the fall, and can keep all the commandments by willpower.",
			"Grace is God’s good advice and Christ’s example. The strength to follow them is our own.",
		],
		correction:
			"Our nature is wounded by the fall, and our will needs God’s grace and works with it.",
		reasoned: {
			heresy: "God is just, and would not command what we cannot do. He tells us, “Be holy” (1 Peter 1:16). We must therefore be able to keep all his commandments by our own strength, if we truly want to.",
			orthodox:
				"God tells us, “Be holy” (1 Peter 1:16), and this asks for a real effort of our own. That effort is never enough by itself. From beginning to end our will needs his grace to work with it.",
			slip: "He commands what we can do with him. “Apart from me you can do nothing” (John 15:5).",
		},
		distractors: [
			{
				text: "Our will plays no part, since God decides beforehand who is saved.",
				heresy: "Predestinarianism",
			},
			{
				text: "Our nature is evil, since the body was made by an evil power.",
				heresy: "Manichaeism",
			},
			{
				text: "Everyone is born personally guilty of the sin that Adam committed.",
			},
		],
		clue: "Remember the words “Without me you can do nothing”.",
		hints: [
			"It concerns grace and human effort.",
			"Its teacher was known for his strict morals.",
			"St Augustine was its best-known opponent.",
			"A council in Carthage rejected it in 418. It is named after a British monk who lived in Rome.",
		],
		reviewed: false,
	},
	{
		id: "tritheism",
		name: "Tritheism",
		aliases: [],
		claim: "Father, Son and Holy Spirit are three essences, and so three Gods.",
		flaw: "“Hear, O Israel: the Lord our God, the Lord is one” (Deuteronomy 6:4). The three persons share one essence, one will and one activity.",
		taught: "In the sixth century the philosopher John Philoponus argued that a nature exists only in individuals. Each person of the Trinity would then have his own essence, alike in kind but not one, as three people share a common humanity.",
		rejected:
			"It breaks the unity of God and returns to the worship of many gods. St Gregory of Nyssa had already explained why we do not say “three Gods”.",
		consequence:
			"If there are three essences, then Christians believe in several gods, like the pagans. The Son could not say “I and the Father are one”, and in knowing him we would not know the Father.",
		orthodox:
			"There is one God, the Father, with his Son and his Spirit, one in essence and undivided. The persons differ only in how they exist: unbegotten, begotten and proceeding.",
		quote: {
			text: "No sooner do I conceive of the One than I am illumined by the Splendour of the Three; no sooner do I distinguish Them than I am carried back to the One.",
			author: "St Gregory the Theologian",
			work: "Oration 40.41",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "680–681",
			where: "Constantinople",
			by: "Sixth Ecumenical Council, which condemned John Philoponus",
			period: "ecumenical",
		},
		taughtBy: "John Askotzanges, John Philoponus",
		opposedBy: "St Sophronius of Jerusalem, St John of Damascus",
		sources: [
			"St Gregory of Nyssa, To Ablabius: On Not Three Gods",
			"St John of Damascus, On Heresies 83",
		],
		statements: [
			"Father, Son and Holy Spirit each have their own essence. They are one in kind, as three people are all human.",
			"Since there are three divine persons, there are three divine beings who agree in all things.",
		],
		correction:
			"Father, Son and Holy Spirit are one God, sharing one undivided essence.",
		reasoned: {
			heresy: "Peter, James and John are all human, yet they are three men. In the same way Father, Son and Holy Spirit are all divine. Each has his own essence, and the three agree perfectly in everything.",
			orthodox:
				"Peter, James and John share one human nature, and we call them three men. Father, Son and Holy Spirit are not three Gods in this way, for their essence, will and work are undivided.",
			slip: "Three men are separate, and act separately. The Trinity has one essence and one work.",
		},
		distractors: [
			{
				text: "Father, Son and Holy Spirit are one person with three names.",
				heresy: "Sabellianism",
			},
			{
				text: "Only the Father is truly God, and the other two serve him.",
				heresy: "Arianism",
			},
			{
				text: "Father, Son and Holy Spirit each possess a third of the divine essence.",
			},
		],
		clue: "Ask how many Gods the statement leaves us with.",
		hints: [
			"It is the opposite error to that of Sabellius.",
			"It came from applying philosophy to the Trinity too strictly.",
			"Its best-known teacher was the Alexandrian philosopher John Philoponus.",
			"Its name comes from the Greek words for “three” and “God”.",
		],
		reviewed: false,
	},
];
