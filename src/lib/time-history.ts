export interface HistorySource {
	label: string;
	url: string;
	note?: string;
}

export const historySources = {
	ancient: { label: 'NIST · Ancient calendars', url: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-ancient-calendars', note: 'Archived historical survey; not a reference for present-day time policy.' },
	early: { label: 'NIST · Early clocks', url: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-early-clocks', note: 'Archived survey. Ancient dates and claims of priority need particular care.' },
	maya: { label: 'National Museum of the American Indian · Living Maya Time', url: 'https://americanindian.si.edu/nk360/informational/maya-skies/' },
	calendars: { label: 'Royal Museums Greenwich · Calendars from around the world', url: 'https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf', note: 'PDF learning resource.' },
	islamic: { label: 'The Metropolitan Museum of Art · Astronomy in the medieval Islamic world', url: 'https://www.metmuseum.org/essays/astronomy-and-astrology-in-the-medieval-islamic-world' },
	jazari: { label: 'Science Museum Group · Al-Jazari', url: 'https://collection.sciencemuseumgroup.org.uk/people/cp52302/ismail-ibn-al-razzaz-al-jazari' },
	jaipur: { label: 'UNESCO · Jantar Mantar, Jaipur', url: 'https://whc.unesco.org/en/list/1338/' },
	wells: { label: 'Science Museum Group · Wells Cathedral clock, 1392', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co1347/wells-cathedral-clock-1392-clock' },
	mechanical: { label: 'NIST · A revolution in timekeeping', url: 'https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-revolution', note: 'Archived account of pendulum and precision-clock development.' },
	harrison: { label: 'Royal Museums Greenwich · Harrison’s timekeepers', url: 'https://www.rmg.co.uk/stories/time/harrisons-clocks-longitude-problem' },
	railway: { label: 'Library of Congress · Standard Railway Time, 18 November 1883', url: 'https://www.loc.gov/item/today-in-history/november-18/' },
	meridian: { label: 'NOAA · Longitude and the prime meridian', url: 'https://oceanservice.noaa.gov/facts/longitude.html' },
	conference: { label: 'Library of Congress · Report on the 1884 Meridian Conference', url: 'https://www.loc.gov/item/2024805055/', note: 'Digitised historical conference report.' },
	industry: { label: 'Smithsonian · How standard time changed American society', url: 'https://www.smithsonianmag.com/smithsonian-institution/how-standardization-time-changed-american-society-180961503/' },
	relativity: { label: 'Albert Einstein Institute · Relativity and satellite navigation', url: 'https://www.einstein-online.info/en/spotlight/relativity-satellite-navigation/' },
	einstein: { label: 'NASA · Einstein and general relativity', url: 'https://www.nasa.gov/image-article/einstein-general-relativity/' },
	clockExperiment: { label: 'NIST · Measuring relativity at a personal scale', url: 'https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale' },
	secondPast: { label: 'NIST · The past of the second', url: 'https://www.nist.gov/si-redefinition/second/second-past' },
	npl: { label: 'National Physical Laboratory · The second and the 1955 caesium clock', url: 'https://www.npl.co.uk/si-units/second' },
	second: { label: 'BIPM · History of the SI second', url: 'https://www.bipm.org/en/history-si/second' },
	ntp: { label: 'Network Time Foundation · What is NTP?', url: 'https://www.ntp.org/ntpfaq/NTP-s-def/' },
	utc: { label: 'BIPM · Time metrology', url: 'https://www.bipm.org/en/time-metrology' },
	continuous: { label: 'BIPM · CGPM Resolution 5 (2026), continuity of UTC', url: 'https://www.bipm.org/en/cgpm-2026/resolution-5', note: 'Adopted resolution. The implementation date is in the future as of this edition.' },
	optical: { label: 'NIST · Optical clocks and the future of time', url: 'https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/optical-clocks-future-time' },
} satisfies Record<string, HistorySource>;

type SourceId = keyof typeof historySources;
export interface HistorySection {
	id: string;
	heading: string;
	paragraphs: string[];
	sources: SourceId[];
}
export interface HistoryChapter {
	slug: string;
	title: string;
	shortTitle: string;
	period: string;
	dek: string;
	question: string;
	intro: string;
	sections: HistorySection[];
	takeaway: string;
	evidenceNote: string;
	milestones: { year: number; date: string; title: string; detail: string }[];
	connections: { href: string; label: string }[];
}

export const historyEdition = { reviewed: '2026-12-04', label: '4 December 2026' };

export const historyChapters: HistoryChapter[] = [
	{
		slug: 'sky-seasons-and-the-first-calendars',
		title: 'Before clocks, there was the sky.',
		shortTitle: 'Reading the sky',
		period: 'Before written records · early civilisations',
		dek: 'Days, months and years began as observations. Turning those cycles into a calendar required another kind of invention: a shared rule.',
		question: 'How do you keep time without a clock?',
		intro: 'Begin with a horizon. The daylight returns, the Moon changes shape and the seasons bring recognisable patterns. None of these observations requires a dial, a number or even a written record. The first step toward timekeeping is noticing a recurrence; the next is deciding what to count.',
		sections: [
			{ id: 'three-cycles', heading: 'Three cycles that refuse to fit neatly together', sources: ['ancient'], paragraphs: [
				'Earth’s rotation underlies the day. The Moon’s cycle gives a natural way to recognise a month. The annual return of seasons follows Earth’s journey around the Sun. These are different motions, and a whole number of lunar months does not exactly fill a seasonal year. A calendar therefore needs a choice about which cycle to follow and how to handle the mismatch.',
				'Imagine arranging a gathering at the next full Moon. That is a workable instruction within a community observing the same sky. Arranging it every year at the same point in the growing season is a different task. The calendar problem begins when a repeated event needs to remain recognisable beyond one person’s immediate observation.',
			] },
			{ id: 'evidence', heading: 'What survives is not the beginning of the story', sources: ['ancient', 'maya'], paragraphs: [
				'A marked object can survive long after the meaning of its marks has disappeared. An alignment toward a sunrise can be measured today without recovering every intention of its builders. This makes the earliest history of timekeeping unusually dependent on interpretation. A possible count of days is evidence to discuss, rather than a secure date for the invention of time.',
				'Written calendars and surviving observatories make later practices easier to study. They do not mean that communities without surviving writing lacked systems for remembering seasons or organising activity. The historical record is uneven: durable buildings, elite documents and instruments have a better chance of surviving than a routine taught through speech.',
			] },
			{ id: 'shared-memory', heading: 'A calendar is also a form of shared memory', sources: ['maya'], paragraphs: [
				'The Smithsonian’s Living Maya Time resources connect sky observation with agriculture, ceremonies, mathematics and communities living today. That is a useful correction to the idea that ancient calendars were simply early versions of an office planner. What a community chose to count also expressed what it wanted to remember.',
				'A date makes an event retrievable. It lets people connect an observation made now with something recorded previously. Over many observations, a calendar can become a tool for expectation: when to watch, when to prepare, when to meet. It can organise a future without claiming that the future is perfectly predictable.',
			] },
			{ id: 'cycle-to-rule', heading: 'From observing a cycle to defining a unit', sources: ['calendars'], paragraphs: [
				'This distinction remains with us. The sky supplies physical cycles; people supply the names, boundaries and counting rules. Midnight is a civil boundary even when everyone sleeps through it. A month can keep its familiar name after losing a direct relationship with a visible lunar phase.',
				'The history that follows is therefore about two kinds of work. People improved instruments so they could measure more consistently, and they negotiated conventions so that those measurements could be shared. A better clock solves the first problem. It cannot, by itself, settle the second.',
			] },
		],
		takeaway: 'Natural cycles make time observable. A calendar makes selected cycles countable, memorable and shareable.',
		evidenceNote: 'This chapter deliberately avoids naming a first calendar or treating a disputed prehistoric interpretation as a settled fact.',
		milestones: [{ year: -2000, date: 'Ancient world', title: 'The sky becomes a reference', detail: 'Lunar and seasonal observations support different ways of counting days and years.' }],
		connections: [{ href: '/astronomy', label: 'Observe today’s local sky' }, { href: '/guides/how-calendars-measure-time', label: 'How calendars measure time' }],
	},
	{
		slug: 'calendars-cultures-and-reform',
		title: 'Whose year is it?',
		shortTitle: 'Calendars and cultures',
		period: 'Ancient calendars · 1582 · 1752 · today',
		dek: 'Lunar months, seasonal years and ceremonial cycles answer different questions. Calendar reform changed the labels on days, and often the authority behind them.',
		question: 'Why has the world never used just one calendar?',
		intro: 'A calendar is an agreement about how to name the passage of days. It can serve agriculture, worship, government or personal memory. Those purposes overlap, but they do not always ask for the same structure. There is no reason to expect one scheme to have displaced all the others.',
		sections: [
			{ id: 'solar-lunar', heading: 'Follow the Moon, the seasons, or both', sources: ['calendars'], paragraphs: [
				'A lunar calendar follows successive lunar months. A solar calendar keeps the year aligned with the seasonal cycle. A lunisolar calendar keeps lunar months while making adjustments, including extra months, to maintain a relationship with the seasons. Intercalation is the general name for inserting an additional unit to reconcile the scheme with its reference cycle.',
				'These are alternative design choices, rather than positions on a ladder from primitive to advanced. A calendar can be highly useful for its intended purpose while placing a festival in different seasons over successive years. Another can preserve seasonal alignment but make the start of a month less directly visible in the sky.',
			] },
			{ id: 'maya', heading: 'More than one cycle can operate at once', sources: ['maya', 'ancient'], paragraphs: [
				'Maya calendar traditions provide an important example of multiple counts serving a society together. The familiar 260-day and 365-day cycles are different components of a larger system, not rival estimates for the length of the same astronomical year. Treating every calendar as an attempted copy of the modern Gregorian year obscures what it was built to do.',
				'The Smithsonian’s account places those mathematical and astronomical practices alongside living Maya knowledge. A comprehensive history needs that continuity. It should not reduce a culture to an extinct puzzle or a dramatic prediction about a single date. Calendar history is also the history of communities deciding what counts as a meaningful day.',
			] },
			{ id: 'gregorian', heading: '1582: repairing the calendar’s seasonal drift', sources: ['calendars'], paragraphs: [
				'The Gregorian reform changed the leap-year rule inherited from the Julian calendar. In the Gregorian scheme, a year divisible by four is normally a leap year, but a century year must also be divisible by 400. That is why 2000 was a leap year and 1900 was not. The adjustment makes the average civil year a closer approximation to the seasonal year.',
				'The reform began in 1582, but adoption happened at different times in different jurisdictions. Britain and its then colonies changed in 1752, omitting eleven date labels. People experienced an uninterrupted sequence of days while the official names of those days jumped. A historical date therefore needs a place and a calendar convention as well as a year.',
			] },
			{ id: 'authority', heading: 'The power to name a day', sources: ['calendars', 'maya'], paragraphs: [
				'A reform can be mathematically tidy and politically difficult. Changing a calendar affects anniversaries, deadlines, observances and records. It can also require people to recognise the authority of an institution they do not share. This helps explain why a calendar can spread internationally without becoming the only calendar used in private or religious life.',
				'Today, the same person can use a civil date for an airline booking and another calendar for a celebration. That is not a contradiction. The two labels organise different relationships to the same succession of days. When reading the past, ask which calendar a writer used before deciding that two records disagree.',
			] },
		],
		takeaway: 'Calendar systems preserve different relationships between the sky, public authority and cultural memory.',
		evidenceNote: 'Dates before widespread Gregorian adoption need a stated calendar. “Ancient” is used where a single universal start date would be misleading.',
		milestones: [{ year: 1582, date: '1582', title: 'Gregorian reform begins', detail: 'A revised leap-year rule improves seasonal alignment; adoption is gradual.' }, { year: 1752, date: '1752', title: 'Britain changes its calendar', detail: 'Eleven date labels are omitted during the transition to the Gregorian calendar.' }],
		connections: [{ href: '/guides/how-calendars-measure-time', label: 'Compare calendar principles' }, { href: '/guides/why-is-a-day-24-hours', label: 'Why divide the day into 24 hours?' }],
	},
	{
		slug: 'shadows-water-and-astronomers',
		title: 'Measuring a day without a ticking clock.',
		shortTitle: 'Shadows, water and stars',
		period: 'Antiquity · medieval astronomy · early 1700s',
		dek: 'Shadow clocks, water vessels and astronomical instruments reveal a history of observation and engineering across Africa, Asia and the Mediterranean.',
		question: 'What makes an instrument a timekeeper?',
		intro: 'A sundial reads the changing direction of sunlight. A water clock turns a flow into a measure of duration. An astrolabe helps relate the sky’s position to time. These instruments do different jobs; none is simply an unfinished mechanical watch.',
		sections: [
			{ id: 'shadow', heading: 'A shadow is a local observation', sources: ['early'], paragraphs: [
				'Shadow instruments were used in ancient Egypt, and sundials later appeared in many forms around the Mediterranean. Their readings depended on the Sun and the instrument’s setting. A dial made for one latitude was not automatically correct somewhere else. The geometry of an instrument was part of its knowledge of place.',
				'A shadow can locate an apparent solar hour, but it cannot operate without suitable light. It also does not automatically give the mean time shown by an ordinary modern clock. Knowing what a device measures is essential before judging its accuracy. A sound sundial and a sound wristwatch can disagree because their definitions of time differ.',
			] },
			{ id: 'water', heading: 'Water brings duration indoors', sources: ['early', 'jazari'], paragraphs: [
				'Water clocks used a filling or emptying vessel to make an interval visible. Regulating that flow introduced practical problems, including changing pressure. More elaborate mechanisms could turn water movement into a display or an audible signal. In late-eleventh-century China, Su Song’s team built a large astronomical clock tower incorporating water-driven machinery.',
				'Al-Jazari’s engineering book, presented in 1206, described clocks alongside other machines and explained their construction. Such records make the craft visible: design, assembly, adjustment and maintenance were all part of keeping time. The story includes both the person who devised a mechanism and the people who had to keep it running.',
			] },
			{ id: 'astrolabes', heading: 'Astronomy carries knowledge between places', sources: ['islamic'], paragraphs: [
				'Medieval scholars in the Islamic world developed astronomical methods drawing on Greek, Iranian and Indian traditions. Prayer times, fasting and the lunar calendar gave observation direct practical importance. Astrolabes related celestial positions to a geometrical model and could help determine the time from the altitude of a suitable astronomical object.',
				'This was an intellectual and mathematical practice as well as instrument-making. An observer needed to choose a reference, take a measurement and interpret it with the right assumptions. The instrument’s engraved scales did not replace that understanding. They embodied it in a form someone else could carry, consult and use.',
			] },
			{ id: 'jaipur', heading: 'Older methods do not simply disappear', sources: ['jaipur'], paragraphs: [
				'The early-eighteenth-century Jantar Mantar in Jaipur used large masonry instruments for naked-eye astronomical observation. UNESCO describes it as a meeting place for scientific traditions, built under Jai Singh II. Its existence alongside the age of mechanical clocks resists a neat timeline in which one technology instantly replaces another.',
				'A large fixed instrument and a portable clock can answer different needs. An observatory can establish or check a reference that a smaller device carries elsewhere. Across timekeeping history, observation and machinery repeatedly work together: one measures a natural reference, another preserves a useful approximation between observations.',
			] },
		],
		takeaway: 'Timekeeping developed through several interacting traditions of observation, calculation and mechanical craft.',
		evidenceNote: 'Su Song’s tower is placed in the late eleventh century. The chapter does not claim that its mechanism and a later European mechanical escapement were identical inventions.',
		milestones: [{ year: 1090, date: 'Late 11th century', title: 'Su Song’s astronomical tower', detail: 'Water-powered machinery connects time signals with astronomical displays.' }, { year: 1206, date: '1206', title: 'Al-Jazari records his machines', detail: 'A construction manual documents clocks and other engineering devices.' }, { year: 1725, date: 'Early 18th century', title: 'A monumental observatory at Jaipur', detail: 'Large masonry instruments continue a cross-cultural astronomical tradition.' }],
		connections: [{ href: '/guides/solar-time-vs-clock-time', label: 'Solar time versus clock time' }, { href: '/astronomy', label: 'Explore local Sun and Moon times' }],
	},
	{
		slug: 'mechanical-clocks-and-public-life',
		title: 'When the town began to strike the hour.',
		shortTitle: 'The public clock',
		period: 'Late medieval Europe · early modern life',
		dek: 'Stored energy, gears and escapements made an audible public hour possible. They also made the question “whose clock?” harder to avoid.',
		question: 'What changed when a machine could announce the hour?',
		intro: 'A mechanical clock does not need to observe the sky at each tick. It needs energy, a way to release that energy in controlled steps, and a mechanism for counting. This allows it to preserve a running measure between observations. It still needs someone to set and maintain it.',
		sections: [
			{ id: 'mechanism', heading: 'Energy is not the same thing as regulation', sources: ['secondPast'], paragraphs: [
				'A descending weight can turn a train of gears, but that alone does not produce a dependable clock. Left uncontrolled, the mechanism would run down too quickly. An escapement releases the motion step by step and works with a regulating element. The gear ratios then translate those repeated motions into a count people can read or hear.',
				'This separates two functions that are easily confused. The power source makes a clock run; the regulator helps determine its rate. Winding a clock supplies energy, while setting it changes the displayed time. A clock can have plenty of power and still gain or lose steadily because its rate is wrong.',
			] },
			{ id: 'surviving-clocks', heading: 'Surviving clocks are historical objects', sources: ['wells'], paragraphs: [
				'The Wells Cathedral clock, dated to 1392 by the Science Museum Group, is among the oldest surviving clocks of its kind. A surviving mechanism offers evidence about construction, display and repair. It is not necessarily an untouched machine from the moment of its making: clocks have working lives, and working lives leave alterations.',
				'This is why claims that one surviving clock was the first ever need care. Survival is a selection process. Records can be lost, mechanisms replaced, and later parts mistaken for original ones. A responsible history distinguishes an early documented example from the stronger claim that nobody had built anything similar before it.',
			] },
			{ id: 'audible-time', heading: 'An hour people can hear together', sources: ['wells', 'industry'], paragraphs: [
				'A public clock can organise attention without every person owning a timepiece. An audible signal creates a shared reference for a place. Once more people carry clocks, they can compare their own readings with that public reference. Agreement, correction and disagreement become everyday possibilities.',
				'The consequences depend on who controls the reference and what it is used for. An agreed hour can help people meet; an imposed schedule can also discipline activity. The clock itself does not decide which arrangement is fair. It makes the interval visible enough for people and institutions to organise around it.',
			] },
			{ id: 'equal-hours', heading: 'The machine makes a regular hour useful', sources: ['mechanical'], paragraphs: [
				'A mechanical regulator favours repeated intervals. This is different from dividing a changing span of daylight into a fixed number of parts. The practical task becomes keeping the machine’s intervals sufficiently consistent, then relating its count to an accepted reference.',
				'Precision was not transformed all at once. A public clock could be useful before it approached the accuracy expected of a modern phone. Its value might lie in giving a community one recognisable signal. Later improvements in regulators would make smaller subdivisions increasingly practical to compare and trust.',
			] },
		],
		takeaway: 'Mechanical clocks made a continuing public reference possible. Better machinery and agreement about the reference remained separate tasks.',
		evidenceNote: 'Wells is a documented surviving example, not a claim about the invention of the first mechanical clock. Public use varied between places.',
		milestones: [{ year: 1392, date: '1392', title: 'The Wells Cathedral clock', detail: 'A surviving medieval clock gives material evidence of public timekeeping.' }],
		connections: [{ href: '/guides/why-60-minutes-in-an-hour', label: 'Where minutes and seconds came from' }, { href: '/guides/history-of-timekeeping', label: 'The short timekeeping overview' }],
	},
	{
		slug: 'pendulums-and-the-longitude-problem',
		title: 'A clock good enough to find your way home.',
		shortTitle: 'Pendulums and longitude',
		period: '1656 · 1714 · the 1760s',
		dek: 'The pendulum improved time on land. The challenge at sea was to carry a reliable reference through a moving, changing environment.',
		question: 'How can knowing the time tell you where you are?',
		intro: 'A ship can compare the local sky with the time at a reference meridian. Because Earth turns through 360 degrees in roughly 24 hours, a difference of one hour corresponds to 15 degrees of longitude. The arithmetic is simple. Carrying the reference accurately is the difficult part.',
		sections: [
			{ id: 'pendulum', heading: '1656: a more dependable oscillator', sources: ['mechanical'], paragraphs: [
				'Christiaan Huygens developed the pendulum clock in 1656. Its regulator gave clockmakers a far more regular oscillation than many earlier mechanisms. Better escapements, careful construction and compensation for environmental effects could improve matters further. Precision became a process of controlling sources of error, rather than merely making the dial more finely divided.',
				'A pendulum still has physical dependencies. Its effective length, the local gravitational field and disturbances to its motion matter. A regulator that performs well in a quiet room is not automatically suitable for a ship. The history of accuracy includes finding out where a successful instrument stops being successful.',
			] },
			{ id: 'reference-at-sea', heading: 'The clock carries one place to another', sources: ['harrison', 'meridian'], paragraphs: [
				'Suppose local solar noon occurs while a reference clock reads 14:00. Under the simplified mean-time comparison, the ship lies about 30 degrees west of the reference meridian. A four-minute error would correspond to one degree of longitude. That relationship turns a small timing error into a potentially serious error in position.',
				'The clock is not measuring distance directly. It is preserving a comparison with another place. This is a recurring idea in timekeeping: first establish a reference, then find a way to carry or transmit it without losing too much of the information that makes the comparison useful.',
			] },
			{ id: 'harrison', heading: 'Harrison’s achievement took more than one trial', sources: ['harrison'], paragraphs: [
				'Britain’s 1714 Longitude Act offered rewards for a workable solution. John Harrison developed several marine timekeepers, moving from larger machines toward the watch-like H4. The H4 trial to Jamaica began in 1761; further testing and disagreement followed. It was not a single afternoon in which one invention settled every technical and institutional question.',
				'Royal Museums Greenwich also describes competing astronomical approaches, including lunar distances. Harrison’s story is strongest when it includes those alternatives, the trials, and the problem of demonstrating a reproducible method. A successful prototype matters, but a navigational system also needs testing, manufacture, training and confidence in its use.',
			] },
			{ id: 'uncertainty', heading: 'Accuracy becomes a practical promise', sources: ['mechanical', 'harrison'], paragraphs: [
				'The useful question is not simply whether a clock is accurate. It is how its error behaves over a voyage, under what conditions it was tested, and whether the navigator knows enough about that error to use the reading. An instrument with a known steady rate can sometimes be more useful than one whose small errors change unpredictably.',
				'That way of thinking survives in modern measurement. Numbers acquire meaning through calibration, stated conditions and uncertainty. A timekeeper at sea made the consequences particularly tangible: the promise attached to a clock reading could affect a ship’s arrival, its cargo and the lives of the people aboard.',
			] },
		],
		takeaway: 'A marine timekeeper turned a preserved time reference into a way of estimating longitude.',
		evidenceNote: 'The longitude example is deliberately simplified; real navigation requires astronomical and observational corrections. Harrison’s rewards and disputes span several years.',
		milestones: [{ year: 1656, date: '1656', title: 'Huygens develops the pendulum clock', detail: 'A more regular oscillator greatly improves mechanical timekeeping.' }, { year: 1714, date: '1714', title: 'The Longitude Act', detail: 'Britain offers rewards for a practical solution to longitude at sea.' }, { year: 1761, date: '1761', title: 'H4 goes on trial', detail: 'A voyage to Jamaica tests Harrison’s fourth marine timekeeper.' }],
		connections: [{ href: '/guides/solar-time-vs-clock-time', label: 'The difference between solar and mean time' }, { href: '/time/london', label: 'London’s clock today' }],
	},
	{
		slug: 'railways-telegraphs-and-standard-time',
		title: 'When local noon stopped being enough.',
		shortTitle: 'Agreeing on an hour',
		period: '19th century · 1883 · 1884 · 1918',
		dek: 'Transport and communication made distant clocks part of the same problem. Standard time emerged through coordinated choices, negotiation and law.',
		question: 'Who decided what time a whole region should use?',
		intro: 'A town can set a clock from its local sky. A railway timetable must connect many towns, and a telegraph can carry a message faster than the Sun appears to move between them. Better clocks made disagreement easier to detect. They did not remove the need to agree on a common reference.',
		sections: [
			{ id: 'local-noon', heading: 'Local clocks were not necessarily wrong', sources: ['meridian', 'railway'], paragraphs: [
				'Mean solar time varies with longitude. Two towns can therefore keep well-maintained local clocks and show different times. The difference is a consequence of the references they use, not necessarily poor workmanship. Once a service crosses between them, somebody must translate those local readings into one operational schedule.',
				'A shared regional time shifts the question. Instead of asking for the local Sun’s answer at every stop, the timetable asks which regional clock applies. That makes coordination simpler, while introducing new choices about boundaries and authority. A geographically neat map is not always the most convenient arrangement for the people using it.',
			] },
			{ id: 'railway-time', heading: '18 November 1883: a coordinated change', sources: ['railway'], paragraphs: [
				'North American railroads adopted Standard Railway Time on 18 November 1883. The Library of Congress documents the proposals, industry coordination and astronomical advocacy behind it. The system was quickly taken up in many places, but a railway agreement and a national legal standard were not the same thing.',
				'The later US federal framework arrived in 1918. Keeping those dates separate matters: it shows that businesses, observatories, cities and legislatures played different roles. A system can become widely used before the law catches up, and the practical success of an agreement does not tell us that everyone welcomed it.',
			] },
			{ id: 'greenwich', heading: '1884: choose a zero, not every border', sources: ['conference', 'meridian'], paragraphs: [
				'The International Meridian Conference met in Washington in 1884 and selected Greenwich as the common starting meridian for longitude. That gave international coordination a reference already familiar to many navigators. The choice belonged to a world of trade, observatories and maritime power, rather than emerging inevitably from a law of physics.',
				'The conference did not impose all of today’s civil-time boundaries. Choosing a longitude reference is different from deciding which clock a particular community should use. Governments and jurisdictions continued to make those decisions, which is why a present-day time-zone map follows political and social arrangements as well as geography.',
			] },
			{ id: 'work-and-authority', heading: 'The timetable reaches beyond the station', sources: ['industry'], paragraphs: [
				'The Smithsonian traces the spread of standard time into industrial work and time recording. A factory schedule, a ticket and a municipal clock all benefit from a common reading, but they use it for different purposes. Standardisation can make coordination easier while also giving institutions a more exact way to measure compliance.',
				'This is a reason to keep social history beside the invention story. Ask who maintained the clock, who could challenge its reading, and who bore the consequences of being late. The shared hour is a technical achievement and an arrangement between people. Its borders and obligations remain open to political change.',
			] },
		],
		takeaway: 'Standard time required agreement about a reference and authority over its use. Neither was supplied by the mechanism alone.',
		evidenceNote: 'The railway adoption of 1883, meridian conference of 1884 and US legislation of 1918 are distinct events. This chapter does not credit one person with inventing every modern time zone.',
		milestones: [{ year: 1883, date: '18 November 1883', title: 'Standard Railway Time', detail: 'North American railroads coordinate their operational clocks.' }, { year: 1884, date: '1884', title: 'A common prime meridian', detail: 'The Washington conference selects Greenwich as the longitude reference.' }, { year: 1918, date: '1918', title: 'US federal standard-time law', detail: 'A national legal framework follows the earlier railway agreement.' }],
		connections: [{ href: '/guides/who-invented-time-zones', label: 'Who invented time zones?' }, { href: '/guides/international-meridian-conference-1884', label: 'What the 1884 conference decided' }, { href: '/time-zones', label: 'Explore the present-day time-zone map' }],
	},
	{
		slug: 'einstein-relativity-and-clocks',
		title: 'The clock is part of the experiment.',
		shortTitle: 'Relativity changes time',
		period: '1905 · 1915 · satellite navigation',
		dek: 'Precision clocks made it possible to measure a striking feature of relativity: elapsed time depends on a clock’s motion and gravitational setting.',
		question: 'Can two good clocks disagree without either being broken?',
		intro: 'Everyday scheduling assumes a common background clock. Relativity asks a more demanding question: how do observers compare events and elapsed times when their motion or gravitational setting differs? The effects are usually tiny in ordinary life. For precision measurement, tiny is not the same as irrelevant.',
		sections: [
			{ id: 'elapsed-time', heading: 'Count what a particular clock experiences', sources: ['einstein', 'relativity'], paragraphs: [
				'Einstein published special relativity in 1905 and completed the field equations of general relativity in November 1915. These theories changed the account of time and gravity. A clock records elapsed time along its own path; clocks following different paths or experiencing different gravitational conditions need not accumulate the same reading. This is a physical effect, distinct from London and New York choosing different civil-time labels.',
				'A useful comparison must state how the clocks moved, where they were, and how their readings were brought together. Simply saying that time slows down leaves out the reference against which that statement is made. The historical change was to make the comparison itself part of the description of time.',
			] },
			{ id: 'laboratory', heading: 'From a distant prediction to a laboratory measurement', sources: ['clockExperiment'], paragraphs: [
				'In 2010, NIST reported measurements comparing optical clocks separated in height by about 33 centimetres. The experiment detected the gravitational difference in their rates. A change far below human perception had become accessible to an instrument on a laboratory bench.',
				'Notice what this establishes. The clocks are useful precisely because their environmental dependence can be measured and understood. Greater precision does not remove the need for physical interpretation; it makes that interpretation more important. At this level, the conditions under which a frequency is compared are part of the measurement.',
			] },
			{ id: 'navigation', heading: 'Satellite navigation turns timing into position', sources: ['relativity'], paragraphs: [
				'Satellite navigation estimates a receiver’s location from timed signals sent by satellites. The system must relate satellite clocks to a consistent reference while accounting for both their motion and the gravitational difference between orbit and Earth’s surface. Relativity enters the engineering because the position calculation depends so strongly on timing.',
				'The Albert Einstein Institute’s explanation connects the geometrical problem of finding distances with the physical behaviour of clocks and radio signals. The satellite clock is doing something related to Harrison’s marine timekeeper: carrying a reference away from its original setting. The new setting demands a more complete model of what changes along the way.',
			] },
			{ id: 'meaning', heading: 'What changed, and what did not', sources: ['clockExperiment', 'second'], paragraphs: [
				'Relativity does not make a second arbitrary, nor does it mean that any clock reading is as useful as another. Standards laboratories can still define units and compare clocks with extraordinary care. What changes is the description needed to make those comparisons meaningful.',
				'For a meeting, the important distinctions are still the date, the city and the applicable time-zone rule. For a satellite or a national time standard, additional physical corrections become necessary. The same word “time” covers these tasks, but a careful history keeps the questions separate rather than forcing them into one slogan.',
			] },
		],
		takeaway: 'Relativity made the path and setting of a clock part of a precise account of elapsed time.',
		evidenceNote: 'The chapter describes measured clock behaviour. It does not claim to settle philosophical questions about the nature or direction of time.',
		milestones: [{ year: 1905, date: '1905', title: 'Special relativity', detail: 'Einstein changes the relationship between measurements of space, time and motion.' }, { year: 1915, date: 'November 1915', title: 'General relativity takes shape', detail: 'Einstein completes the field equations connecting gravity with the geometry of spacetime.' }, { year: 2010, date: '2010', title: 'Relativity measured across 33 centimetres', detail: 'NIST compares optical clocks at slightly different heights.' }],
		connections: [{ href: '/guides/how-do-atomic-clocks-work', label: 'How atomic clocks work' }, { href: '/guides/iana-time-zones-vs-utc-offsets', label: 'Separate physical time from civil-time rules' }],
	},
	{
		slug: 'quartz-atoms-and-network-time',
		title: 'From a better tick to a shared second.',
		shortTitle: 'Quartz, atoms and networks',
		period: '1920s · 1955 · 1967 · the networked world',
		dek: 'Electronic oscillators improved the tick. Atomic standards made the second reproducible. Communication networks carried the reference to ordinary devices.',
		question: 'How did the second stop depending on Earth’s rotation?',
		intro: 'A clock needs a repeated process and a way to count it. Twentieth-century timekeeping changed the process being counted, then changed how the result was shared. A watch, a laboratory standard and a network time service now occupy different places in the same chain.',
		sections: [
			{ id: 'quartz', heading: 'An electronic circuit counts a crystal’s vibration', sources: ['secondPast'], paragraphs: [
				'Quartz oscillators developed into timekeepers during the 1920s. A quartz crystal’s mechanical vibration can be coupled to an electronic circuit through the piezoelectric effect. That repeated vibration provides a frequency which electronics can divide into a useful clock signal.',
				'The crystal is not a perfectly isolated reference. Its cut, temperature and other physical conditions influence its behaviour. What made quartz so useful was the combination of repeatability with an electronic way to count and distribute the oscillation. It opened a route from precision laboratory equipment toward widespread electronic timekeeping.',
			] },
			{ id: 'atomic-clock', heading: '1955: an operational caesium reference', sources: ['npl'], paragraphs: [
				'The National Physical Laboratory built the first operational caesium atomic clock in 1955. Atomic timekeeping uses an atomic transition as a frequency reference. In practice, a clock still needs an oscillator and electronics; the atoms provide a reproducible property against which that oscillator can be controlled.',
				'This is different from trying to make every clock from identical handmade parts. Laboratories can compare their realisations of the same specified atomic reference. They still have to account for experimental conditions and uncertainty, but they now share a definition that does not depend on one particular pendulum, crystal or observatory.',
			] },
			{ id: 'definition', heading: '1967: define the second with caesium-133', sources: ['second'], paragraphs: [
				'Before the atomic definition, the second had been tied first to the mean solar day and then to an astronomical definition based on a year. In 1967 the international definition changed to a transition in caesium-133. Its specified frequency is exactly 9,192,631,770 hertz: that number fixes the duration of the SI second.',
				'The wording was later refined within the revised SI. The historical point is the change of reference. A defined unit could now be realised through atomic physics more consistently than by treating Earth’s non-uniform rotation as a perfect regulator. The rotating Earth still mattered for astronomy and civil time, but it no longer supplied the definition of the unit.',
			] },
			{ id: 'networks', heading: 'The reference reaches a computer', sources: ['ntp', 'utc'], paragraphs: [
				'A computer’s local oscillator continues running between synchronisations. Network Time Protocol, developed by David Mills, lets computers compare their clocks with time references over a network. The messages take time to travel, so synchronisation must reason about delay rather than assume the received timestamp describes the exact instant of arrival.',
				'This completes a chain rather than creating a new kind of second. Standards laboratories contribute to time scales, services distribute a reference, and local clocks estimate it between updates. A beautifully formatted digital display does not by itself reveal how accurate that estimate is. The quality of the reference and the method of comparison still matter.',
			] },
		],
		takeaway: 'The modern second is an atomic definition. Keeping a device aligned with it is a separate measurement and communication task.',
		evidenceNote: '“First atomic clock” can mean different experiments. The 1955 milestone here specifically identifies the first operational caesium atomic clock, following NPL’s description.',
		milestones: [{ year: 1927, date: '1920s', title: 'Quartz timekeeping develops', detail: 'Electronic circuits turn a crystal’s vibration into a clock reference.' }, { year: 1955, date: '1955', title: 'Operational caesium timekeeping', detail: 'NPL builds an operational caesium atomic clock.' }, { year: 1967, date: '1967', title: 'An atomic definition of the second', detail: 'The SI second is defined using caesium-133.' }],
		connections: [{ href: '/guides/how-do-atomic-clocks-work', label: 'Inside an atomic clock' }, { href: '/time/utc', label: 'Check the UTC clock' }],
	},
	{
		slug: 'utc-leap-seconds-and-the-future',
		title: 'The shared clock is still being negotiated.',
		shortTitle: 'UTC and what comes next',
		period: '1972 · 2026 · the next chapter',
		dek: 'Atomic time, Earth rotation and civil time serve different needs. UTC connects them through international decisions that are still changing.',
		question: 'What happens when the best clock and the planet disagree?',
		intro: 'An atomic second is a unit. A time scale is a running count built using that unit. A time zone is a set of rules for naming a local civil time. Keeping these concepts apart makes the recent history of UTC easier to understand—and prevents a policy change from sounding like a change to Earth’s rotation.',
		sections: [
			{ id: 'three-scales', heading: 'TAI, UTC and UT1 answer different questions', sources: ['utc', 'continuous'], paragraphs: [
				'International Atomic Time, TAI, provides an atomic time scale. UTC has the same rate, with an offset expressed as a whole number of seconds. UT1 describes Earth’s rotation. They are related references, but they do not have interchangeable jobs.',
				'For an astronomer, a reference tied to Earth’s orientation remains useful. A communication system may instead need a continuous count with no sudden adjustment. Civil time needs a widely agreed basis that different systems can recognise. The challenge is to coordinate these needs while making the distinctions explicit.',
			] },
			{ id: 'leap-seconds', heading: 'The leap-second era', sources: ['utc', 'continuous'], paragraphs: [
				'The leap-second form of UTC dates from 1972. Adjustments kept UTC close to the Earth-rotation reference. A positive leap second introduces an additional labelled second; it is different from the extra calendar day in a leap year and from a one-hour daylight-saving change.',
				'The practical difficulty is coordination. Systems may need to represent the extra label, adjust an oscillator or use a special handling method. If systems handle the event differently, their readings can temporarily disagree. The question is therefore not whether Earth should rotate differently, but how a shared digital reference should accommodate its changing rotation.',
			] },
			{ id: 'decision-2026', heading: 'A 2026 decision, with a future implementation date', sources: ['continuous'], paragraphs: [
				'CGPM Resolution 5 of 2026 sets continuous UTC to become effective on 20 May 2027 and increases the permitted difference between UT1 and UTC to 3,600 seconds. This supersedes the earlier target of increasing the tolerance in or before 2035. As of this edition, the new implementation date is still in the future.',
				'The distinction matters when reading timekeeping history in real time. An adopted resolution, an implementation date and an operational service change are separate things. The resolution does not turn every country’s wall clock forward by an hour: the stated hour is a limit on the difference between two reference scales.',
			] },
			{ id: 'optical-future', heading: 'Better clocks, and a definition that takes time to change', sources: ['optical', 'second'], paragraphs: [
				'Optical clocks use higher-frequency atomic transitions and have become central to work toward a future definition of the second. Demonstrating an excellent clock is one requirement. Comparing clocks between laboratories and establishing an internationally reproducible standard are additional requirements.',
				'This is why the story cannot end with the most impressive accuracy figure. The next reference must be useful beyond the laboratory that demonstrates it. Timekeeping advances through instruments, observations and agreements together. A future chapter will need to record what was actually adopted and implemented, rather than treating a proposed date as a completed event.',
			] },
		],
		takeaway: 'The unit, the running time scale and the local civil-time label are separate layers. Changes at one layer do not automatically change the others.',
		evidenceNote: 'Policy checked against BIPM’s adopted 2026 resolution on 4 December 2026. Future implementation and optical-second work are described as future work, not completed changes.',
		milestones: [{ year: 1972, date: '1972', title: 'The leap-second form of UTC', detail: 'Atomic time and Earth-rotation time are coordinated through discrete adjustments.' }, { year: 2026, date: '2026', title: 'Continuous UTC decision adopted', detail: 'CGPM Resolution 5 sets implementation for 20 May 2027.' }, { year: 2027, date: '20 May 2027 · scheduled', title: 'Continuous UTC implementation', detail: 'Future effective date in the adopted 2026 resolution; not yet implemented at this edition’s review date.' }],
		connections: [{ href: '/guides/utc-vs-gmt', label: 'UTC versus GMT' }, { href: '/guides/what-is-a-leap-second', label: 'What is a leap second?' }, { href: '/meeting-planner', label: 'Put a named time zone on a meeting' }],
	},
];

export const historyChapterBySlug = (slug: string) => historyChapters.find((chapter) => chapter.slug === slug);
export const chapterSources = (chapter: HistoryChapter) => [...new Set(chapter.sections.flatMap((section) => section.sources))].map((id) => ({ id, ...historySources[id] }));
export const historyWordCount = (chapter: HistoryChapter) => [chapter.intro, ...chapter.sections.flatMap((section) => section.paragraphs)].join(' ').trim().split(/\s+/).length;
export const historyReadingMinutes = (chapter: HistoryChapter) => Math.max(1, Math.ceil(historyWordCount(chapter) / 200));
export const historyTimeline = historyChapters.flatMap((chapter, index) => chapter.milestones.map((milestone) => ({ ...milestone, chapter: chapter.slug, chapterTitle: chapter.shortTitle, number: index + 1 }))).sort((a, b) => a.year - b.year);
