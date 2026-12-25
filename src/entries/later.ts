import type { Heresy } from "../heresies";

/** Rejected after the Seventh Ecumenical Council (787). */
export const LATER: Heresy[] = [
	{
		id: "barlaamism",
		name: "Barlaamism",
		aliases: ["Anti-Palamism"],
		claim: "God’s grace and the light of Tabor are created, because nothing of God can be shared.",
		flaw: "If grace were created, it could not unite us with God. We cannot know God’s essence, but he truly gives himself in his uncreated energies.",
		taught: "Barlaam, a monk from Calabria, mocked the hesychast monks of Mount Athos, who said they saw the uncreated light. He argued that whatever is seen or received must be created, since only God’s essence is uncreated. Akindynos and Gregoras continued the attack.",
		rejected:
			"It leaves an unbridgeable gap between God and us. St Gregory Palamas defended the monks: God is beyond us in his essence, yet comes to us himself in his energies.",
		consequence:
			"If grace is something created, then no one has ever met God himself, and the saints saw only a creature. Deification becomes a figure of speech, and theology becomes study about an absent God.",
		orthodox:
			"God’s essence cannot be known or shared in. His energies, such as grace and the light of the Transfiguration, are uncreated and are truly God. Through them we are deified.",
		quote: {
			text: "His operations come down to us, but His essence remains beyond our reach.",
			author: "St Basil the Great",
			work: "Letter 234",
			volume: "Nicene and Post-Nicene Fathers 2.8",
		},
		condemned: {
			year: "1341–1351",
			where: "Constantinople",
			by: "Palamite councils",
			period: "later",
		},
		taughtBy: "Barlaam of Calabria, Gregory Akindynos, Nikephoros Gregoras",
		opposedBy: "St Gregory Palamas, St Philotheos Kokkinos",
		sources: [
			"Council of Constantinople, Tomos of 1351",
			"St Gregory Palamas, Triads in Defence of the Holy Hesychasts",
		],
		statements: [
			"The light the apostles saw on Mount Tabor was a created light, for only the essence of God is uncreated.",
			"Grace is a created gift. God’s energies cannot be distinguished from his essence, so we can have no direct share in God.",
		],
		correction:
			"God’s essence is beyond us, but his grace is uncreated, and through it we truly share in him.",
		reasoned: {
			heresy: "God alone is uncreated, and no one has ever seen God (John 1:18). The light that the apostles saw on Mount Tabor was glorious, but it must have been something that God created for them.",
			orthodox:
				"No one can see or share in the essence of God. The light that the apostles saw on Mount Tabor was nevertheless uncreated. It was God’s own glory, and not something that he made.",
			slip: "The essence of God cannot be seen, but his energies can, and they are also uncreated.",
		},
		distractors: [
			{
				text: "God’s essence can be fully understood by human reason.",
				heresy: "Eunomianism",
			},
			{
				text: "Through prayer we come to share in the essence of God.",
			},
			{
				text: "Whoever prays without ceasing sees the Trinity with bodily eyes.",
				heresy: "Messalianism",
			},
		],
		clue: "Ask whether grace is God himself at work, or something he has made.",
		hints: [
			"It arose from an argument about monks and their prayer.",
			"It concerns the light of the Transfiguration.",
			"St Gregory Palamas answered it. The Church celebrates him on the second Sunday of Great Lent.",
			"Councils in Constantinople rejected it between 1341 and 1351. It is named after a monk from Calabria.",
		],
		reviewed: false,
	},
	{
		id: "bogomilism",
		name: "Bogomilism",
		aliases: [],
		claim: "Satan, the elder son of God, made the visible world.",
		flaw: "God made heaven and earth, and Satan is only a fallen creature. He can spoil, but he cannot create.",
		taught: "The movement began in Bulgaria in the tenth century, around a priest named Bogomil. It taught that Satanael, God’s elder son, rebelled and made the material world. Its followers rejected the cross, icons, churches, marriage and the sacraments.",
		rejected:
			"It hands God’s creation over to the devil. If matter were evil, the Word could not have become flesh, and bread, wine, water and oil could not carry God’s grace.",
		consequence:
			"If Satan made the world, then marriage, children, food and the body are evil, and life itself is something to regret. The sacraments must be thrown away, since they are given through his materials.",
		orthodox:
			"God is the only creator, and matter is his good work. The Word took flesh, and so material things such as the cross, icons and the Holy Gifts can be holy.",
		quote: {
			text: "Is the devil, then, evil? In so far as he was brought into existence he is not evil but good. For he was created by his Maker a bright and very brilliant angel, endowed with free-will as being rational.",
			author: "St John of Damascus",
			work: "Exact Exposition of the Orthodox Faith 4.20",
			volume: "Nicene and Post-Nicene Fathers 2.9",
		},
		condemned: {
			year: "1211",
			where: "Tarnovo",
			by: "Council of Tarnovo, after earlier trials in Constantinople",
			period: "later",
		},
		taughtBy: "The priest Bogomil, Basil the Physician",
		opposedBy: "Cosmas the Priest, Euthymius Zigabenus",
		sources: [
			"Cosmas the Priest, Discourse Against the Bogomils",
			"Euthymius Zigabenus, Dogmatic Panoply",
			"Synodikon of Tsar Boril (1211)",
		],
		statements: [
			"Satanael was God’s elder son. After his rebellion he made the visible world, and the younger son, Christ, came to defeat him.",
			"The cross is to be hated, for the Son of God was killed on it. Churches and sacraments belong to Satanael, who made the world.",
		],
		correction:
			"God alone made the visible world, and Satan is a fallen creature who can make nothing.",
		reasoned: {
			heresy: "The world is full of disease, disaster and death, and Christ calls the devil “the ruler of this world” (John 12:31). It is not God’s work. It was made by his elder son, who rebelled against him.",
			orthodox:
				"Christ calls the devil “the ruler of this world” (John 12:31), but he rules as a thief does, over what is not his. He made nothing in it, and was himself created good.",
			slip: "To rule something is not to have made it. Death came into God’s good world through sin.",
		},
		distractors: [
			{
				text: "Satan has no beginning, and is as eternal as God.",
				heresy: "Manichaeism",
			},
			{
				text: "Even Satan must in the end be restored to his first glory.",
				heresy: "Origenism",
			},
			{
				text: "Satan does not exist. He is only a figure of speech for evil.",
			},
		],
		clue: "Ask who can create, and who can only spoil.",
		hints: [
			"It rejected the cross, icons and churches.",
			"It spread through the Balkans in the Middle Ages.",
			"One of its leaders, Basil, was tried in Constantinople under Alexios I Komnenos.",
			"It began in Bulgaria in the tenth century, and is named after a priest there.",
		],
		reviewed: false,
	},
	{
		id: "ethnophyletism",
		name: "Ethnophyletism",
		aliases: ["Phyletism"],
		claim: "The Church should be divided by nation, even in the same place.",
		flaw: "In Christ “there is neither Jew nor Greek” (Galatians 3:28). The Church in each place gathers all who live there.",
		taught: "In the nineteenth century a separate Bulgarian exarchate was set up within the territory of the Patriarchate of Constantinople, with membership based on nationality. The council of 1872 condemned the principle that the Church may be organised by race or nation.",
		rejected:
			"It puts national identity above unity in Christ. Bishops were always set over places, so that all the faithful in one city share one Eucharist.",
		consequence:
			"If the Church belongs to a nation, then strangers are not at home in it, and the Gospel becomes a part of folk culture. One city ends up with rival bishops, and the Eucharist divides people instead of uniting them.",
		orthodox:
			"The local Church is one in each place, for all peoples. Loving one’s nation is good, but it must not divide the Body of Christ.",
		quote: {
			text: "Every foreign land is to them as their native country, and every land of their birth as a land of strangers.",
			author: "Letter to Diognetus",
			work: "Chapter 5",
			volume: "Ante-Nicene Fathers 1",
		},
		condemned: {
			year: "1872",
			where: "Constantinople",
			by: "Council of Constantinople",
			period: "later",
		},
		taughtBy: "A principle of church organisation, not a single teacher",
		opposedBy: "Patriarch Anthimus VI of Constantinople",
		sources: ["Council of Constantinople, Decree of 1872"],
		statements: [
			"Every people should have its own Church and its own bishops, even where several peoples live in the same city.",
			"Belonging to the Church is first of all a matter of blood and nation. Those of another people should worship elsewhere.",
		],
		correction:
			"The Church in each place is one for all peoples, for in Christ there is neither Jew nor Greek.",
		reasoned: {
			heresy: "People pray best in their own language and among their own customs. Where several nations share a city, each should have its own separate Church, with a bishop only for its own people.",
			orthodox:
				"People may pray in their own language and keep their own customs. But where several nations share a city, they are one Church there, and nationality must not decide who belongs to it.",
			slip: "Language and customs may differ. The Church itself is gathered by place and not by nation.",
		},
		distractors: [
			{
				text: "All local Churches must use the same language and customs.",
			},
			{
				text: "One bishop must rule directly over the Church in every place.",
			},
			{
				text: "The Church in each place is only for those who are pure.",
				heresy: "Donatism",
			},
		],
		clue: "Remember what St Paul says about Jew and Greek.",
		hints: [
			"It concerns how the Church is organised, not the Trinity or Christ.",
			"It was condemned in modern times.",
			"The occasion was the creation of the Bulgarian Exarchate.",
			"A council in Constantinople condemned it in 1872. Its name joins the Greek words for “nation” and “tribe”.",
		],
		reviewed: false,
	},
	{
		id: "filioque",
		name: "Filioque",
		aliases: ["Double procession"],
		claim: "The Holy Spirit proceeds eternally from the Father and the Son.",
		flaw: "Christ says that the Spirit “proceeds from the Father” (John 15:26). The Father alone is the source of the Son and of the Spirit.",
		taught: "The words “and the Son”, in Latin Filioque, were added to the Creed in the West, first in Spain and later in the Frankish lands and in Rome. They express the teaching that the Spirit has his eternal origin from the Father and the Son together.",
		rejected:
			"It blurs what is proper to each person, since being the source belongs to the Father. The council of 879–880 forbade any addition to the Creed, and the Council of Blachernae rejected the doctrine itself in 1285.",
		consequence:
			"If the Son is also a source, then the Father is no longer the one source of the Godhead. Either there are two sources, or the Father and the Son merge into one, and the Spirit appears lower than both.",
		orthodox:
			"The Holy Spirit proceeds eternally from the Father. He is sent into the world by the Son, and rests in the Son, but does not have his origin from him.",
		quote: {
			text: "And we speak likewise of the Holy Spirit as from the Father, and call Him the Spirit of the Father. And we do not speak of the Spirit as from the Son: but yet we call Him the Spirit of the Son.",
			author: "St John of Damascus",
			work: "Exact Exposition of the Orthodox Faith 1.8",
			volume: "Nicene and Post-Nicene Fathers 2.9",
		},
		condemned: {
			year: "879–880",
			where: "Constantinople",
			by: "Council under St Photius",
			period: "later",
		},
		taughtBy: "Many Western theologians from the early Middle Ages onwards",
		opposedBy:
			"St Photius the Great, Patriarch Gregory II of Cyprus, St Mark of Ephesus",
		sources: [
			"John 15:26",
			"St Photius the Great, Mystagogy of the Holy Spirit",
			"Council of Blachernae, Tomos of 1285",
		],
		statements: [
			"The Holy Spirit has his eternal origin from the Father and from the Son, as from one source.",
			"The Creed may be expanded to say that the Spirit proceeds from the Father and the Son.",
		],
		correction:
			"The Holy Spirit proceeds eternally from the Father, who alone is the source in the Trinity.",
		reasoned: {
			heresy: "Christ says, “All that the Father has is mine” (John 16:15). If the Son has everything that the Father has, then the Holy Spirit must proceed eternally from him as well as from the Father.",
			orthodox:
				"Christ says of the Spirit, “I will send him to you” (John 16:7). He speaks of sending him into the world. In eternity the Spirit has his origin from the Father, and not from the Son.",
			slip: "The Son has all that belongs to the divine essence. To be the source belongs to the Father as a person, just as to be begotten belongs to the Son.",
		},
		distractors: [
			{
				text: "The Holy Spirit was made by the Father through the Son.",
				heresy: "Pneumatomachianism",
			},
			{
				text: "The Holy Spirit proceeds from no one, and is his own source.",
				heresy: "Tritheism",
			},
			{ text: "The Holy Spirit began to proceed at Pentecost." },
		],
		clue: "Remember what Christ says in John 15:26.",
		hints: [
			"It is a disagreement between East and West.",
			"It concerns the Holy Spirit.",
			"St Photius the Great wrote against it.",
			"It is a Latin word added to the Creed, meaning “and the Son”.",
		],
		reviewed: false,
	},
	{
		id: "memorialism",
		name: "Memorialism",
		aliases: [],
		claim: "The Eucharist is only a symbol that reminds us of Christ.",
		flaw: "Christ says “This is my body”, not “This stands for my body”. The Holy Gifts truly become his Body and Blood.",
		taught: "Some reformers of the sixteenth century, above all Zwingli, taught that the bread and wine remain only signs. The Lord’s Supper is then a remembrance and a profession of faith, and Christ is not present in the gifts themselves.",
		rejected:
			"The Fathers always understood Christ’s words as real. If we do not receive Christ himself, then Communion does not unite us with him.",
		consequence:
			"If the gifts are only signs, then we remember an absent Christ, and do not receive a present one. The Liturgy becomes a lesson, and the promise “he who eats my flesh has eternal life” is emptied.",
		orthodox:
			"By the descent of the Holy Spirit the bread and wine truly become the Body and Blood of Christ. How this happens is a mystery.",
		quote: {
			text: "The bread and the wine are not merely figures of the body and blood of Christ (God forbid!) but the deified body of the Lord itself.",
			author: "St John of Damascus",
			work: "Exact Exposition of the Orthodox Faith 4.13",
			volume: "Nicene and Post-Nicene Fathers 2.9",
		},
		condemned: {
			year: "1672",
			where: "Jerusalem",
			by: "Council of Jerusalem under Patriarch Dositheus",
			period: "later",
		},
		taughtBy: "Huldrych Zwingli and others",
		opposedBy: "Patriarch Dositheus II of Jerusalem",
		sources: [
			"John 6:51–58",
			"Confession of Dositheus (1672), Decree 17",
			"St John of Damascus, Exact Exposition of the Orthodox Faith 4.13",
		],
		statements: [
			"The bread and wine of the Eucharist stay as they are. They are signs that help us remember the death of Christ.",
			"When Christ said “This is my body”, he spoke in a figure. Communion is an act of remembering, and not a receiving of his flesh.",
		],
		correction:
			"The bread and wine truly become the Body and Blood of Christ.",
		reasoned: {
			heresy: "Christ also said “I am the door” and “I am the vine”, and we know that he spoke in images. He told us to break bread in remembrance of him, so the bread is a sign that helps us remember.",
			orthodox:
				"Christ told us to do this in remembrance of him (Luke 22:19). In the Eucharist we do remember him, but we also receive him, for the bread and wine truly become his Body and Blood.",
			slip: "He did not hold up a vine and tell us to eat it. When many left him over this teaching, he did not call it an image (John 6:51–66).",
		},
		distractors: [
			{
				text: "The bread and wine become Christ’s Body only for those who believe strongly.",
			},
			{
				text: "Those who pray enough no longer need the Eucharist.",
				heresy: "Messalianism",
			},
			{
				text: "The Eucharist is Christ’s Body only when the priest is holy.",
				heresy: "Donatism",
			},
		],
		clue: "Remember the words of Christ at the Mystical Supper.",
		hints: [
			"It concerns one of the sacraments.",
			"It comes from the time of the Reformation.",
			"The Confession of Dositheus rejects it.",
			"The Council of Jerusalem rejected it in 1672. Its name comes from the word for remembrance.",
		],
		reviewed: false,
	},
	{
		id: "paulicianism",
		name: "Paulicianism",
		aliases: [],
		claim: "The heavenly Father did not make this world, and the cross and the sacraments are empty.",
		flaw: "The Father of Jesus Christ is the maker of all things. He gives his grace through what he has made.",
		taught: "The movement began in Armenia in the seventh century with Constantine, who took the name Silvanus. It set the good God of heaven against the maker of this world. It rejected the Old Testament, the cross, icons and baptism with water. Its teachers took the names of St Paul’s companions.",
		rejected:
			"It repeats the old error of two gods, and with it denies that the Word took real flesh from the Virgin. It cuts the apostle Paul off from the Church he served.",
		consequence:
			"If the Father did not make this world, then he has no claim on it and no reason to save it. Water, bread, wine and the wood of the cross mean nothing, and Christ could not have taken a real body from it.",
		orthodox:
			"There is one God, the maker of heaven and earth. The Church honours the cross, and receives true grace in baptism and the Eucharist.",
		quote: {
			text: "… if there is any grace in the water, it is not of the nature of the water, but of the presence of the Spirit.",
			author: "St Basil the Great",
			work: "On the Holy Spirit 15",
			volume: "Nicene and Post-Nicene Fathers 2.8",
		},
		condemned: {
			year: "9th century",
			where: "Byzantine Empire",
			by: "Rejected by the Fathers",
			period: "later",
		},
		taughtBy: "Constantine-Silvanus, Sergius-Tychicus",
		opposedBy: "St Photius the Great, Peter of Sicily",
		sources: [
			"Peter of Sicily, History of the Paulicians",
			"St Photius the Great, Against the Manichaeans",
		],
		statements: [
			"The true Church is ours, and our teachers bear the names of the apostle Paul’s companions. The heavenly Father did not make this world.",
			"Baptism with water is useless, for Christ himself is the living water. Our teacher Silvanus restored the true churches of Paul.",
		],
		correction:
			"The heavenly Father made this world, and gives his grace through water, bread and wine.",
		reasoned: {
			heresy: "God is spirit, and must be worshipped in spirit and truth (John 4:24). This material world is not his work, and so water, bread and a wooden cross cannot bring us any closer to him.",
			orthodox:
				"God is spirit, and must be worshipped in spirit and truth (John 4:24). He is also the maker of water, oil, bread and wine, and so he can give us his grace through them.",
			slip: "Worship in spirit does not exclude matter. God made it, and the Word became flesh.",
		},
		distractors: [
			{
				text: "The heavenly Father made this world, but no longer acts in it.",
			},
			{
				text: "Baptism does not drive out the demon in us. Only prayer can.",
				heresy: "Messalianism",
			},
			{
				text: "The sacraments give grace only through priests without sin.",
				heresy: "Donatism",
			},
		],
		clue: "Ask whether God can give his grace through material things.",
		hints: [
			"It believed in two gods, one of heaven and one of this world.",
			"Its followers were also soldiers, who fought the Byzantine Empire.",
			"It began in Armenia in the seventh century, and had its fortress at Tephrike.",
			"Its name is linked with the apostle who wrote to the Romans.",
		],
		reviewed: false,
	},
	{
		id: "predestinarianism",
		name: "Predestinarianism",
		aliases: ["Double predestination"],
		claim: "God has decided beforehand who will be saved and who will be lost, whatever they do.",
		flaw: "God “desires all men to be saved” (1 Timothy 2:4). He knows our choices beforehand, but does not force them.",
		taught: "John Calvin taught that God, by an eternal decree, chose some for life and others for condemnation, and not because of anything he foresaw in them. A confession published in 1629 under the name of Patriarch Cyril Lucaris contained similar teaching.",
		rejected:
			"It makes God the cause of someone’s ruin, and empties his commandments and promises of meaning. The council of 1672 called this a slander against God.",
		consequence:
			"If everything is decided, then repentance, prayer and preaching change nothing. God condemns people for what they could not avoid, and one is left either in despair or in false security.",
		orthodox:
			"God wants everyone to be saved, and gives grace to all. We are free to accept or refuse it. He foresees what we will choose, but does not decide it for us.",
		quote: {
			text: "We ought to understand that while God knows all things beforehand, yet He does not predetermine all things.",
			author: "St John of Damascus",
			work: "Exact Exposition of the Orthodox Faith 2.30",
			volume: "Nicene and Post-Nicene Fathers 2.9",
		},
		condemned: {
			year: "1672",
			where: "Jerusalem",
			by: "Council of Jerusalem under Patriarch Dositheus",
			period: "later",
		},
		taughtBy:
			"John Calvin, and the confession attributed to Patriarch Cyril Lucaris",
		opposedBy: "Patriarch Dositheus II of Jerusalem",
		sources: ["1 Timothy 2:4", "Confession of Dositheus (1672), Decree 3"],
		statements: [
			"Before the ages God chose some for eternal life and others for condemnation, and nothing they do can change it.",
			"Christ died only for the elect. God’s grace cannot be refused by those he has chosen, and the rest are passed over.",
		],
		correction:
			"God wants everyone to be saved, and each person is free to accept or refuse his grace.",
		reasoned: {
			heresy: "God knows everything before it happens, and nothing can defeat his will. He must therefore have decided before the ages who will be saved and who will be lost, and our choices cannot change it.",
			orthodox:
				"God knew before the ages who will be saved and who will be lost. It is still not he who decides that anyone will be lost, for he wants all to be saved and leaves us free to refuse him.",
			slip: "To know something beforehand is not to cause it.",
		},
		distractors: [
			{
				text: "Each person can live without sin by willpower alone.",
				heresy: "Pelagianism",
			},
			{
				text: "Everyone will be saved in the end, even the demons.",
				heresy: "Origenism",
			},
			{ text: "God does not know beforehand who will be saved." },
		],
		clue: "Remember whom God wants to be saved (1 Timothy 2:4).",
		hints: [
			"It concerns grace and human freedom.",
			"It comes from the time of the Reformation.",
			"A confession attributed to Patriarch Cyril Lucaris contained it.",
			"The Council of Jerusalem rejected it in 1672. Its name speaks of a destiny fixed beforehand.",
		],
		reviewed: false,
	},
];
