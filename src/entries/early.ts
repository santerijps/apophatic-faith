import type { Heresy } from "../heresies";

/** Rejected before the First Ecumenical Council (325). */
export const EARLY: Heresy[] = [
	{
		id: "adoptionism",
		name: "Adoptionism",
		aliases: ["Dynamic Monarchianism"],
		claim: "Jesus was a holy man whom God adopted as his Son.",
		flaw: "The Word did not descend on a man who already existed. He himself became man, and was Son of God before all ages.",
		taught: "Theodotus of Byzantium taught in Rome that Jesus was a man on whom divine power descended at his baptism. Paul of Samosata, bishop of Antioch, later taught that the Word dwelt in Jesus as a power, and not as a person.",
		rejected:
			"It makes Christ a man who rose to God, instead of God who came down to us. A man promoted to sonship cannot give others a share in the life of God.",
		consequence:
			"If a man became Son of God by his virtue, then salvation is something we must earn in the same way. Christ becomes an example to imitate, and worshipping him would mean worshipping a creature.",
		orthodox:
			"Jesus Christ is the eternal Son of God by nature, not by adoption. We are the ones adopted, by grace, through him.",
		quote: {
			text: "If any assert that He was made perfect by works, or that after His Baptism, or after His Resurrection from the dead, He was counted worthy of an adoptive Sonship … let him be anathema.",
			author: "St Gregory the Theologian",
			work: "Letter 101, to Cledonius",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "268",
			where: "Antioch",
			by: "Council of Antioch, against Paul of Samosata",
			period: "early",
		},
		taughtBy: "Theodotus of Byzantium, Paul of Samosata",
		opposedBy: "St Victor of Rome, St Gregory the Wonderworker",
		sources: ["Eusebius of Caesarea, Church History 5.28 and 7.27–30"],
		statements: [
			"Jesus was an ordinary man of great virtue. At his baptism God’s power came down on him and he was made Son of God.",
			"The Son of God did not exist before Mary gave birth. Jesus earned that title by his holiness.",
		],
		correction:
			"Jesus Christ was the Son of God before all ages, and did not become so by merit.",
		reasoned: {
			heresy: "Christ is our example in everything. If he had been the Son of God from the beginning, his obedience would have cost him nothing. God made him his Son because he was faithful as a man.",
			orthodox:
				"Jesus grew in wisdom (Luke 2:52), and the Spirit came down on him at the Jordan. Neither of these made him the Son of God, for he was the Son before all ages.",
			slip: "He did not become the Son by obeying. “Although he was a Son, he learned obedience” (Hebrews 5:8).",
		},
		distractors: [
			{
				text: "The Son was created before the ages, and later took flesh.",
				heresy: "Arianism",
			},
			{
				text: "The Father himself was born as Jesus.",
				heresy: "Sabellianism",
			},
			{
				text: "The Son came down, but only seemed to be a man.",
				heresy: "Docetism",
			},
		],
		clue: "Ask when the sonship of Christ began, if it began at all.",
		hints: [
			"It appeared in Rome in the second century and in Antioch in the third.",
			"It sees Christ as a man raised up, not as God come down.",
			"A bishop of Antioch, Paul of Samosata, was deposed for a form of it.",
			"Its name comes from the idea that God took Jesus as his son, as one takes in a child.",
		],
		reviewed: false,
	},
	{
		id: "docetism",
		name: "Docetism",
		aliases: [],
		claim: "Christ only seemed to have a body and to suffer.",
		flaw: "If Christ only seemed to suffer, we only seem to be saved. “The Word became flesh” (John 1:14).",
		taught: "Some early teachers thought matter too low for God. They said that Christ’s body was an appearance, and that he did not really eat, suffer or die.",
		rejected:
			"The apostles saw and touched the Lord (1 John 1:1). St Ignatius, on his way to martyrdom, asked why he should be in chains if Christ suffered only in appearance.",
		consequence:
			"If the flesh of Christ was an illusion, then so were the cross and the Resurrection, and our bodies have no part in salvation. The Eucharist would be the body of no one.",
		orthodox:
			"The Son of God truly became man. He was truly born, truly suffered, truly died in the flesh, and truly rose in the body.",
		quote: {
			text: "And He suffered truly, even as also He truly raised up Himself, not, as certain unbelievers maintain, that He only seemed to suffer …",
			author: "St Ignatius of Antioch",
			work: "Letter to the Smyrnaeans 2",
			volume: "Ante-Nicene Fathers 1",
		},
		condemned: {
			year: "early 2nd century",
			where: "Antioch and Asia Minor",
			by: "Rejected by the Fathers",
			period: "early",
		},
		taughtBy: "Various teachers, including some Gnostics",
		opposedBy: "St Ignatius of Antioch, St Irenaeus of Lyons",
		sources: [
			"1 John 4:2–3",
			"St Ignatius of Antioch, Letter to the Smyrnaeans",
		],
		statements: [
			"Christ came among us in the likeness of a man, but his body was only an appearance.",
			"The nails did not hurt Christ. He seemed to suffer and die, but God cannot truly have flesh.",
		],
		correction:
			"Christ took real flesh, and truly suffered, died and rose in it.",
		reasoned: {
			heresy: "God does not change and cannot suffer. When Christ seemed to hunger, bleed and die, this was an appearance, given to teach us how to bear our own sufferings.",
			orthodox:
				"The divine nature cannot suffer. The Word therefore took real flesh, which could hunger, bleed and die, and it was he himself who suffered in it.",
			slip: "It is true that the divine nature cannot suffer. That is why he took a human nature that could.",
		},
		distractors: [
			{
				text: "Christ had real flesh, but the Word took the place of his mind.",
				heresy: "Apollinarianism",
			},
			{
				text: "A man named Jesus suffered, while the Word who dwelt in him stood apart.",
				heresy: "Nestorianism",
			},
			{
				text: "Christ’s flesh was real at first, but was then absorbed into his divinity.",
				heresy: "Eutychianism",
			},
		],
		clue: "Remember the words “The Word became flesh”.",
		hints: [
			"It is one of the oldest errors about Christ.",
			"The First Letter of John already warns against it.",
			"St Ignatius of Antioch wrote against it on his way to martyrdom.",
			"Its name comes from the Greek word for “to seem”.",
		],
		reviewed: false,
	},
	{
		id: "donatism",
		name: "Donatism",
		aliases: [],
		claim: "Sacraments given by unworthy clergy are not valid.",
		flaw: "Christ is the one who baptises and sanctifies. The sin of a priest does not cancel the gift of God.",
		taught: "After the persecution of Diocletian, some Christians in North Africa held that clergy who had handed over the Scriptures had lost the power to celebrate the sacraments. They set up their own bishops and rebaptised those who joined them.",
		rejected:
			"The Church’s holiness comes from Christ, not from the merits of her ministers. If it depended on them, no one could be sure of his own baptism.",
		consequence:
			"If grace depends on the priest’s holiness, then no one can know whether he was really baptised or has ever received Communion. The Church shrinks to a small group who trust only themselves.",
		orthodox:
			"The sacraments are the work of God in the Church. An unworthy priest will answer for his sins, but the grace he hands on is not his own.",
		quote: {
			text: "For whoever be the minister by whose hands it is given, it is His baptism of whom it was said, “The same is He which baptizeth.”",
			author: "St Augustine of Hippo",
			work: "On Baptism, Against the Donatists 5.13",
			volume: "Nicene and Post-Nicene Fathers 1.4",
		},
		condemned: {
			year: "314",
			where: "Arles",
			by: "Council of Arles",
			period: "early",
		},
		taughtBy: "Donatus of Carthage",
		opposedBy: "St Optatus of Milevis, St Augustine of Hippo",
		sources: [
			"St Optatus of Milevis, Against the Donatists",
			"St Augustine, On Baptism, Against the Donatists",
		],
		statements: [
			"A bishop who betrayed the faith under persecution can no longer give true sacraments, and those he baptised must be baptised again.",
			"The Church is a community of the pure. The sacraments of a sinful priest are empty.",
		],
		correction:
			"Christ himself acts in the sacraments, so a priest’s sins do not make them invalid.",
		reasoned: {
			heresy: "No one can give what he does not have. A bishop who handed over the Scriptures to save his own life has lost the Holy Spirit, so the baptism he gives is empty and must be repeated.",
			orthodox:
				"A priest may be a thief or a hypocrite, and he will answer to God for it. The baptism and Communion he gives are still true, because Christ himself gives them through him.",
			slip: "The gift belongs to Christ, not to the priest.",
		},
		distractors: [
			{
				text: "Sacraments are not needed by those who pray without ceasing.",
				heresy: "Messalianism",
			},
			{
				text: "The sacraments are only symbols, so it does not matter who gives them.",
			},
			{
				text: "A priest’s sins do not matter, since he will not be judged for them.",
			},
		],
		clue: "Ask who it is that acts in the sacraments.",
		hints: [
			"It began as a dispute after a persecution.",
			"It divided the Church in North Africa for more than a century.",
			"St Augustine wrote at length against it.",
			"The Council of Arles rejected it in 314. It is named after a bishop of Carthage.",
		],
		reviewed: false,
	},
	{
		id: "ebionism",
		name: "Ebionism",
		aliases: [],
		claim: "Jesus was the son of Joseph and Mary, and Christians must keep the whole Law of Moses.",
		flaw: "The apostles decided that the Law of Moses does not bind Gentile Christians (Acts 15), and Christ was born of a virgin.",
		taught: "The Ebionites honoured Jesus as Messiah and prophet, but most denied his divinity and his birth from a virgin. They kept circumcision and the Law of Moses, and rejected the apostle Paul.",
		rejected:
			"It leaves Christ as only a teacher of the old Law. If the Law could save, Christ died for nothing (Galatians 2:21).",
		consequence:
			"If Christ is only a prophet of the Law, then God has not come to us and we are still saved by our own observance. The cross becomes unnecessary, and the nations stay outside unless they first become Jews.",
		orthodox:
			"Christ is God incarnate, born of the Virgin. He fulfils the Law, and we are saved by grace in him and not by keeping the Law of Moses.",
		quote: {
			text: "… how can they be saved unless it was God who wrought out their salvation upon earth? Or how shall man pass into God, unless God has [first] passed into man?",
			author: "St Irenaeus of Lyons",
			work: "Against Heresies 4.33.4",
			volume: "Ante-Nicene Fathers 1",
		},
		condemned: {
			year: "2nd century",
			where: "Palestine and Syria",
			by: "Rejected by the Fathers",
			period: "early",
		},
		taughtBy: "Jewish Christian groups known as Ebionites",
		opposedBy: "St Irenaeus of Lyons, St Epiphanius of Cyprus",
		sources: ["Acts 15", "St Irenaeus of Lyons, Against Heresies 1.26"],
		statements: [
			"Jesus the Messiah was the natural son of Joseph and Mary. His followers must be circumcised and keep the Law of Moses.",
			"The letters of Paul are to be rejected, for he abandoned the Law. Jesus was a prophet who came to confirm it.",
		],
		correction:
			"Christ was born of the Virgin and fulfilled the Law, and Christians are not bound to the Law of Moses.",
		reasoned: {
			heresy: "Christ said that he came not to abolish the Law but to fulfil it (Matthew 5:17). He was circumcised and kept the Sabbath himself, but many who follow him do neither. They should keep the Law of Moses as he did.",
			orthodox:
				"Christ was circumcised and kept the Law of Moses. The Law was a guide that led to him, and he has fulfilled it, so his followers do not need to be circumcised.",
			slip: "To fulfil the Law is to bring it to its goal. The apostles did not lay it on the Gentiles (Acts 15).",
		},
		distractors: [
			{
				text: "The Law was given by a lesser god, and the Old Testament must be rejected.",
				heresy: "Marcionism",
			},
			{
				text: "Christ passed through the Virgin without taking flesh from her.",
				heresy: "Gnosticism",
			},
			{
				text: "The age of Christ is over, and new prophets now complete his teaching.",
				heresy: "Montanism",
			},
		],
		clue: "Remember what the apostles decided in Jerusalem (Acts 15).",
		hints: [
			"It is among the earliest errors, and arose near where the Church began.",
			"Its followers rejected the letters of St Paul.",
			"It kept circumcision and denied the birth of Christ from a virgin.",
			"Its name comes from the Hebrew word for “poor”.",
		],
		reviewed: false,
	},
	{
		id: "gnosticism",
		name: "Gnosticism",
		aliases: ["Valentinianism"],
		claim: "The world was made by a lesser power, and secret knowledge frees the soul from it.",
		flaw: "God himself made the world, and made it good. The faith of the apostles was preached openly, not in secret.",
		taught: "Many different schools taught that the highest God is unknown and did not make this world, which is the work of an inferior power. A few people carry a divine spark, and are saved by secret knowledge of their origin.",
		rejected:
			"It despises God’s creation, splits humanity into the few and the many, and replaces Christ’s cross with information. St Irenaeus answered it with the public teaching that the churches received from the apostles.",
		consequence:
			"If the world is a mistake, then the body, marriage and the sacraments are worthless, or nothing done in the body matters. Salvation becomes a privilege of the clever, and love of one’s neighbour loses its place.",
		orthodox:
			"The one God made all things, visible and invisible, and saw that they were good. Salvation is union with God in Christ, offered to everyone.",
		quote: {
			text: "For if the apostles had known hidden mysteries, which they were in the habit of imparting to “the perfect” apart and privily from the rest, they would have delivered them especially to those to whom they were also committing the Churches themselves.",
			author: "St Irenaeus of Lyons",
			work: "Against Heresies 3.3.1",
			volume: "Ante-Nicene Fathers 1",
		},
		condemned: {
			year: "2nd century",
			where: "Rome, Lyons and Alexandria",
			by: "Rejected by the Fathers",
			period: "early",
		},
		taughtBy: "Valentinus, Basilides and others",
		opposedBy: "St Irenaeus of Lyons, St Hippolytus of Rome",
		sources: ["St Irenaeus of Lyons, Against Heresies"],
		statements: [
			"The Saviour gave a secret teaching to a few. Those who carry the divine spark are saved by knowing where they came from.",
			"Wisdom fell from the heavenly fullness, and from her error came the ignorant craftsman who made this world.",
		],
		correction:
			"The one good God made the world, and Christ’s teaching is handed down openly for all.",
		reasoned: {
			heresy: "Christ explained his parables to his disciples in private (Mark 4:34). His deepest teaching was passed on in the same way, in secret, and the few who receive this knowledge are saved by it.",
			orthodox:
				"Christ explained his parables to his disciples in private (Mark 4:34). He then sent them to proclaim it all from the housetops, so no one needs secret knowledge to be saved.",
			slip: "What he told them in private he ordered them to preach in public (Matthew 10:27).",
		},
		distractors: [
			{
				text: "Two eternal powers, Light and Darkness, made the world by their struggle.",
				heresy: "Manichaeism",
			},
			{
				text: "The world was not made. It has always existed beside God.",
			},
			{
				text: "A just but harsh god made the world, and Christ’s Father is another God.",
				heresy: "Marcionism",
			},
		],
		clue: "Remember how the Creed begins: “Maker of heaven and earth”.",
		hints: [
			"It was a family of many schools, not a single sect.",
			"It looks down on the material world.",
			"St Irenaeus of Lyons wrote five books against it.",
			"Its name comes from the Greek word for “knowledge”.",
		],
		reviewed: false,
	},
	{
		id: "manichaeism",
		name: "Manichaeism",
		aliases: [],
		claim: "Good and evil are two eternal powers, and matter belongs to the evil one.",
		flaw: "Evil is not a power beside God. Everything God made is good, and evil is the misuse of freedom.",
		taught: "Mani, a third-century prophet in Persia, combined several religions into one. He taught that Light and Darkness have fought from eternity, and that particles of light are trapped in matter and must be set free.",
		rejected:
			"It gives God an eternal rival and blames the body for sin. It takes away human responsibility, since evil becomes a substance in us and not something we choose.",
		consequence:
			"If evil is an eternal power, then God is not almighty and may not win. If it is part of our substance, then we are not to blame for our sins, and repentance is pointless.",
		orthodox:
			"God alone is without beginning, and all he made is good. Evil has no nature of its own. It comes from the free will of creatures who turn away from God.",
		quote: {
			text: "A fearful thing is sin … an evil of a man’s own choosing, an offspring of the will.",
			author: "St Cyril of Jerusalem",
			work: "Catechetical Lecture 2.1",
			volume: "Nicene and Post-Nicene Fathers 2.7",
		},
		condemned: {
			year: "3rd–4th centuries",
			where: "Persia and the Roman Empire",
			by: "Rejected by the Fathers",
			period: "early",
		},
		taughtBy: "Mani",
		opposedBy: "St Cyril of Jerusalem, St Augustine of Hippo",
		sources: [
			"St Cyril of Jerusalem, Catechetical Lecture 6",
			"St Augustine, Against Faustus",
		],
		statements: [
			"Light and Darkness have been at war from eternity. Particles of light are trapped in matter, and the elect set them free.",
			"Evil is a power without beginning, like God. The human body is its work.",
		],
		correction:
			"God alone is eternal, all he made is good, and evil comes from the misuse of freedom.",
		reasoned: {
			heresy: "A good God cannot be the cause of evil, yet evil is real and powerful. It must have a source of its own, a darkness that has always existed and has always fought against the light.",
			orthodox:
				"A good God cannot be the cause of evil. Nor does evil have a source of its own beside him. It appears when creatures that he made good and free turn away from the good.",
			slip: "Evil is not a thing that needs a maker. It is a good thing gone wrong.",
		},
		distractors: [
			{
				text: "God made evil together with good, so that each would have its place.",
			},
			{
				text: "Satan, God’s elder son, made the visible world.",
				heresy: "Bogomilism",
			},
			{
				text: "The soul fell into evil before it was given a body.",
				heresy: "Origenism",
			},
		],
		clue: "Ask whether anything besides God is without beginning.",
		hints: [
			"It began outside the Roman Empire.",
			"It spread from North Africa as far as China.",
			"St Augustine belonged to it before his conversion.",
			"It is named after a Persian prophet of the third century.",
		],
		reviewed: false,
	},
	{
		id: "marcionism",
		name: "Marcionism",
		aliases: [],
		claim: "The God of the Old Testament is not the Father of Jesus Christ.",
		flaw: "Christ himself says that Moses and the prophets spoke of him (Luke 24:27). There is one God of both Testaments.",
		taught: "Marcion came to Rome around 140. He taught that the creator in the Old Testament is a just but harsh god, and that Jesus revealed another God, who is love. He accepted only an edited Gospel of Luke and ten letters of Paul.",
		rejected:
			"It cuts Christ off from the promises he fulfilled and from the world he came to save. The Church answered by holding fast to the whole of Scripture.",
		consequence:
			"If the creator is not Christ’s Father, then Christ came to rescue what was never his, and the prophecies about him are false. The Church loses her Scriptures, and love is set against justice in God.",
		orthodox:
			"The Father of our Lord Jesus Christ is the God of Abraham and the maker of heaven and earth. The Old Testament speaks of Christ and is Holy Scripture.",
		quote: {
			text: "For the prophets did not announce one and another God, but one and the same; under various aspects, however, and many titles.",
			author: "St Irenaeus of Lyons",
			work: "Against Heresies 3.10",
			volume: "Ante-Nicene Fathers 1",
		},
		condemned: {
			year: "c. 144",
			where: "Rome",
			by: "Church of Rome, which expelled Marcion",
			period: "early",
		},
		taughtBy: "Marcion of Sinope",
		opposedBy: "St Justin Martyr, St Irenaeus of Lyons",
		sources: [
			"St Irenaeus of Lyons, Against Heresies 1.27",
			"Tertullian, Against Marcion",
		],
		statements: [
			"The Old Testament speaks of a harsh god of justice. Jesus revealed a different God, who is love and was unknown before.",
			"Christians should put away the Old Testament. Only the Gospel of Luke and the letters of Paul are to be read, and even they need correcting.",
		],
		correction:
			"One God speaks in both Testaments, and he is the Father of Jesus Christ.",
		reasoned: {
			heresy: "Jesus tells us to love our enemies, but the God of the Old Testament sends floods, plagues and wars. A tree is known by its fruit. The Father of Jesus must be another God, unknown until he came.",
			orthodox:
				"The God who sent the flood and the plagues of Egypt is the same God who tells us in Christ to love our enemies. He is the Father of Jesus, and even his judgements come from love.",
			slip: "Jesus calls the God of Abraham his Father, and takes “love your neighbour” from the Old Testament (Leviticus 19:18).",
		},
		distractors: [
			{
				text: "One God speaks in both Testaments, so Christians must keep the Law of Moses.",
				heresy: "Ebionism",
			},
			{
				text: "Father, Son and Spirit are three names for the God of the Old Testament.",
				heresy: "Sabellianism",
			},
			{
				text: "The Old Testament is only for those who have secret knowledge.",
				heresy: "Gnosticism",
			},
		],
		clue: "Remember what Christ explained on the road to Emmaus.",
		hints: [
			"It troubled the Church of Rome in the second century.",
			"It pushed the Church to state clearly which books are Scripture.",
			"Its teacher was a wealthy shipowner from Sinope on the Black Sea.",
			"He was expelled from the Church of Rome around 144, and his gift of money was returned.",
		],
		reviewed: false,
	},
	{
		id: "montanism",
		name: "Montanism",
		aliases: ["Phrygian heresy"],
		claim: "The Holy Spirit now speaks through new prophets, who complete the teaching of Christ.",
		flaw: "The Spirit was given to the whole Church at Pentecost. He leads us into Christ’s truth, not beyond it.",
		taught: "Montanus, with the prophetesses Priscilla and Maximilla, spoke in ecstasy in Phrygia as the voice of the Paraclete. They announced that the heavenly Jerusalem was about to descend there, and demanded stricter fasting and no second marriages.",
		rejected:
			"It placed private revelations above the faith received from the apostles. The Church does not reject prophecy, but tests it by that faith.",
		consequence:
			"If new prophets can complete the Gospel, then what the apostles handed down is not enough, and the faith can change with every new revelation. No one could then test the prophets, since they stand above the Church.",
		orthodox:
			"The faith was delivered once for all to the saints (Jude 3). The Holy Spirit lives in the Church and keeps her in that faith.",
		quote: {
			text: "… the doctrines or precepts of the Gospel of the New Testament, which it is impossible for one who has chosen to live according to the Gospel, either to increase or to diminish.",
			author: "An unnamed opponent of Montanus",
			work: "in Eusebius, Church History 5.16",
			volume: "Nicene and Post-Nicene Fathers 2.1",
		},
		condemned: {
			year: "late 2nd century",
			where: "Asia Minor",
			by: "Local councils of bishops",
			period: "early",
		},
		taughtBy: "Montanus, Priscilla and Maximilla",
		opposedBy: "St Apollinaris of Hierapolis",
		sources: ["Eusebius of Caesarea, Church History 5.16–19"],
		statements: [
			"The Paraclete promised by Christ speaks now through our prophets, and their words complete the Gospel.",
			"The heavenly Jerusalem will soon descend in Phrygia. Until then the new prophecy forbids second marriages and commands new fasts.",
		],
		correction:
			"The faith was given once for all through the apostles, and the Spirit keeps the Church in it.",
		reasoned: {
			heresy: "Christ still had many things to say that the disciples could not yet bear, and he promised that the Spirit would guide them into all truth (John 16:12–13). New prophets have therefore been sent to complete the Gospel.",
			orthodox:
				"The gift of prophecy has not ceased, and saints have received visions and words from God. None of these adds to the faith, which was given once for all through the apostles.",
			slip: "The promise was made to the apostles, and was fulfilled in them. The Spirit reminds us of what Christ said, and does not replace it (John 14:26).",
		},
		distractors: [
			{
				text: "The Spirit is a lesser servant, so his prophets may be mistaken.",
				heresy: "Pneumatomachianism",
			},
			{
				text: "The Spirit ceased to act in the Church when the apostles died.",
			},
			{
				text: "The Spirit’s true teaching is secret, and was given only to a few.",
				heresy: "Gnosticism",
			},
		],
		clue: "Ask whether the teaching of the apostles is lacking anything.",
		hints: [
			"It was very strict about fasting and marriage.",
			"The writer Tertullian joined it.",
			"It arose in Phrygia in the second century.",
			"Two women, Priscilla and Maximilla, prophesied beside its founder.",
		],
		reviewed: false,
	},
	{
		id: "novatianism",
		name: "Novatianism",
		aliases: ["Cathari (ancient)"],
		claim: "The Church cannot forgive those who denied Christ under persecution.",
		flaw: "Christ gave his Church the power to forgive sins, and he restored Peter, who had denied him.",
		taught: "After the persecution of Decius, the Roman priest Novatian opposed receiving back those who had offered sacrifice to idols. He had himself made a rival bishop. His followers later refused forgiveness for all grave sins after baptism.",
		rejected:
			"It shuts the door that Christ left open to the repentant. The Church is a hospital for sinners, and not a gathering of people who need no healing.",
		consequence:
			"If some sins cannot be forgiven, then the fallen are left to despair and the rest to pride. Confession loses its meaning, and Christ’s mercy is smaller than our sin.",
		orthodox:
			"There is no sin that cannot be forgiven when someone repents. The Church receives back the fallen through confession and penance.",
		quote: {
			text: "But I wonder that some are so obstinate as to think that repentance is not to be granted to the lapsed, or to suppose that pardon is to be denied to the penitent …",
			author: "St Cyprian of Carthage",
			work: "Letter 51, to Antonianus",
			volume: "Ante-Nicene Fathers 5",
		},
		condemned: {
			year: "251",
			where: "Rome",
			by: "Council of Rome under St Cornelius",
			period: "early",
		},
		taughtBy: "Novatian of Rome",
		opposedBy: "St Cornelius of Rome, St Cyprian of Carthage",
		sources: [
			"Eusebius of Caesarea, Church History 6.43",
			"First Ecumenical Council, Canon 8, on receiving its followers",
		],
		statements: [
			"Those who sacrificed to idols under persecution may weep and repent, but the Church has no power to forgive them.",
			"After baptism there is no forgiveness in the Church for grave sins. Such sinners must be left to God alone.",
		],
		correction:
			"The Church can forgive every sin of those who repent, even denial of Christ.",
		reasoned: {
			heresy: "Christ says that he will deny whoever denies him (Matthew 10:33), and the Church cannot overrule him. It may weep and pray with those who sacrificed to idols, but it has no power to absolve them.",
			orthodox:
				"Christ says that he will deny whoever denies him (Matthew 10:33). But the Church can absolve even those who sacrificed to idols, if they repent, for Christ himself restored Peter.",
			slip: "The warning is for those who do not repent. Peter denied him three times and was forgiven.",
		},
		distractors: [
			{
				text: "Denying Christ under threat is no sin, so it needs no forgiveness.",
			},
			{
				text: "The fallen may return, but a priest who fell can never again give true sacraments.",
				heresy: "Donatism",
			},
			{
				text: "Those whom God has chosen are forgiven, whether they repent or not.",
			},
		],
		clue: "Remember how Christ received Peter after his denial.",
		hints: [
			"It began after the persecution of Decius.",
			"Its followers called themselves “the pure”.",
			"St Cyprian of Carthage wrote against it.",
			"It is named after a Roman priest who had himself made bishop against St Cornelius in 251.",
		],
		reviewed: false,
	},
	{
		id: "sabellianism",
		name: "Sabellianism",
		aliases: ["Modalism", "Patripassianism"],
		claim: "Father, Son and Holy Spirit are one person who appears in three ways.",
		flaw: "The Son prays to the Father and sends the Spirit. These are real persons, not masks worn by one.",
		taught: "Sabellius and others wanted to protect the oneness of God. They taught that God is a single person who showed himself as Father in creation, as Son in the Incarnation and as Spirit in the Church.",
		rejected:
			"It makes the life of Christ a kind of theatre. At his baptism the Son stands in the water, the Father speaks and the Spirit descends, all at the same time.",
		consequence:
			"If the three are one person, then the Son prayed to himself and the Father’s love for the Son is an appearance. God would not be love in himself, and we could never know who is behind the masks.",
		orthodox:
			"God is one in essence and three in persons. The Father, the Son and the Holy Spirit are truly distinct, and are never separated.",
		quote: {
			text: "… He did not say, “I and the Father am one, but are one.” For the word “are” is not said of one person, but it refers to two persons, and one power.",
			author: "St Hippolytus of Rome",
			work: "Against Noetus 7",
			volume: "Ante-Nicene Fathers 5",
		},
		condemned: {
			year: "c. 220",
			where: "Rome",
			by: "Church of Rome, under St Callistus",
			period: "early",
		},
		taughtBy: "Noetus, Praxeas and Sabellius",
		opposedBy: "St Hippolytus of Rome, St Dionysius of Alexandria",
		sources: [
			"St Hippolytus of Rome, Against Noetus",
			"Second Ecumenical Council, Canon 1, which condemns it again",
		],
		statements: [
			"Father, Son and Holy Spirit are three names for one person, who has shown himself in three ways.",
			"It was the Father himself who was born and suffered, for he and the Son are the same person.",
		],
		correction:
			"Father, Son and Holy Spirit are three distinct persons of one essence.",
		reasoned: {
			heresy: "Christ says, “I and the Father are one”, and whoever has seen him has seen the Father (John 10:30, 14:9). Father, Son and Spirit are one and the same person, who has made himself known in three ways.",
			orthodox:
				"Whoever has seen Christ has seen the Father (John 14:9), for the two are one in essence. But the Father is not the Son, and it was not the Father who became man and died.",
			slip: "They are one in essence, not one person. The Son prays to the Father, and not to himself.",
		},
		distractors: [
			{
				text: "Father, Son and Holy Spirit are three Gods who act in harmony.",
				heresy: "Tritheism",
			},
			{
				text: "Only the Father is God. The Son and the Spirit are his creatures.",
				heresy: "Arianism",
			},
			{
				text: "Father, Son and Holy Spirit are three parts that together make up God.",
			},
		],
		clue: "Remember what happened at the baptism of Christ in the Jordan.",
		hints: [
			"It wanted to defend the belief that God is one.",
			"It leaves no real difference between the Father and the Son.",
			"The Theophany in the Jordan shows its error.",
			"It is named after a teacher who was expelled in Rome around 220.",
		],
		reviewed: false,
	},
];
