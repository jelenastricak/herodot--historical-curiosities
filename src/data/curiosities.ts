export interface Curiosity {
  id: string;
  title: string;
  summary: string;
  explanation: string;
  tags: string[];
  readMoreLink?: string;
}

export const curiosities: Curiosity[] = [
  {
    id: "dancing-plague",
    title: "The Dancing Plague of 1518",
    summary: "In Strasbourg, dozens of people danced uncontrollably for days, some reportedly to death.",
    explanation: "In July 1518, Frau Troffea began dancing in Strasbourg's streets. Within a week, dozens joined in, unable to stop. Authorities even hired musicians to \"help them dance it out.\" The mania lasted weeks and remains unexplained — theories range from ergot poisoning to mass psychogenic illness. Some victims reportedly danced themselves to death from exhaustion. The incident highlights how psychological contagion can spread through communities during times of stress and uncertainty.",
    tags: ["Medieval", "Mystery", "France"],
  },
  {
    id: "operation-paul-bunyan",
    title: "Operation Paul Bunyan (1976)",
    summary: "The US responded to a violent clash in Korea by cutting down a tree — with overwhelming military force.",
    explanation: "After two US soldiers were killed trimming a tree in the Korean DMZ, the US launched Operation Paul Bunyan: 23 vehicles, dozens of troops, B-52 bombers, and aircraft carriers — all to cut down one tree. The massive show of force worked: the tree fell without further shots fired. North Korea, intimidated by the overwhelming display, made no hostile moves. The operation demonstrated how Cold War tensions could escalate even the most mundane tasks into potential international incidents.",
    tags: ["Cold War", "Korea", "Military"],
  },
  {
    id: "cleopatra-time-gap",
    title: "Cleopatra's Time Gap",
    summary: "Cleopatra lived closer to the Moon landing than to the building of the Great Pyramid.",
    explanation: "Cleopatra VII (69–30 BCE) ruled Egypt over 2,000 years after Khufu's Great Pyramid (c. 2560 BCE). Yet she lived only ~2,000 years before the Apollo 11 landing in 1969 CE. A fact that scrambles perspective: to Cleopatra, the pyramid was already ancient. This temporal comparison reveals how our perception of \"ancient\" history can be misleading — the pyramids were as distant to Cleopatra as she is to us. It underscores just how incredibly old some human achievements truly are.",
    tags: ["Ancient Egypt", "Time", "Perspective"],
  },
  {
    id: "cadaver-synod",
    title: "The Cadaver Synod (897 CE)",
    summary: "A pope put his dead predecessor on trial.",
    explanation: "Pope Stephen VI dug up Pope Formosus's corpse, dressed it in papal vestments, and propped it on a throne. The \"defendant\" was found guilty, his corpse mutilated, and thrown in the Tiber. The bizarre \"Cadaver Synod\" shook medieval Rome and remains one of the most macabre trials in history. The trial was conducted with full legal proceedings, complete with a deacon speaking for the silent defendant. Stephen VI himself was later imprisoned and strangled, possibly in retaliation for this ghoulish spectacle.",
    tags: ["Medieval", "Religion", "Bizarre"],
  },
  {
    id: "tulip-mania",
    title: "Tulip Mania (1637)",
    summary: "Tulips once cost more than houses in the Dutch Republic.",
    explanation: "During the Dutch Golden Age, tulip bulbs became speculative assets, traded at absurd prices. At its peak, a single bulb could cost more than a canal house in Amsterdam. When the bubble burst in February 1637, fortunes collapsed overnight — often cited as the first economic bubble. Merchants and craftsmen mortgaged their homes and businesses to buy tulip contracts. The crash left many families financially ruined and taught Europe a harsh lesson about speculative investing that resonates even today.",
    tags: ["Economy", "17th Century", "Netherlands"],
    readMoreLink: "https://en.wikipedia.org/wiki/Tulip_mania",
  },
  {
    id: "stonehenge-landscape",
    title: "Stonehenge Wasn't Always Alone",
    summary: "Excavations suggest Stonehenge was part of a massive ritual landscape.",
    explanation: "Archaeologists found nearby sites like Durrington Walls and \"Bluestonehenge,\" showing Stonehenge wasn't an isolated monument but part of a larger ceremonial network. Evidence of feasts and pilgrimages paints a picture of a bustling ritual complex, not just a lonely ring of stones. Recent discoveries include evidence of massive seasonal gatherings where people brought livestock from across Britain. The area likely hosted the largest prehistoric festivals in Europe, drawing thousands of participants for religious ceremonies and social exchange.",
    tags: ["Archaeology", "Prehistoric", "Britain"],
  },
  {
    id: "state-of-franklin",
    title: "The Lost State of Franklin",
    summary: "From 1784-1789, an independent American republic existed with its own government and currency.",
    explanation: "The \"state\" of Franklin was created by settlers who didn't want to be governed by North Carolina. This quirky republic even considered allowing the French King to rule them if it meant official recognition, highlighting the chaotic nature of early American territorial politics. Franklin had its own constitution, elected John Sevier as governor, and attempted to join the Union as the 14th state. The experiment ultimately failed due to lack of federal recognition and internal disputes, but it demonstrated the fragmented nature of post-Revolutionary America.",
    tags: ["18th Century", "America", "Politics"],
  },
  {
    id: "wilson-sheep",
    title: "Presidential Sheep Landscapers",
    summary: "President Wilson kept 48 sheep on the White House lawn during WWI to save manpower.",
    explanation: "Wilson's flock grazed the White House lawn to save on maintenance costs during wartime. Their wool was auctioned for Red Cross funds, raising nearly $52,000—the equivalent of over $1 million today. The sheep became unlikely symbols of wartime sacrifice. The President's wife, Edith Wilson, personally oversaw the flock and took great pride in their wool production. The sheep also helped promote the war effort by encouraging Americans to contribute to conservation efforts at home.",
    tags: ["20th Century", "WWI", "America"],
  },
  {
    id: "pythagoras-beans",
    title: "Pythagoras vs. Beans",
    summary: "The famous philosopher strictly forbade his followers from eating beans, believing they housed human souls.",
    explanation: "Pythagoras's bean taboo was so strong that legend says he let pursuers kill him rather than run through a bean field to escape. This bizarre dietary restriction reflected ancient beliefs about transmigration of souls and the sacred nature of certain foods. Some scholars suggest the ban may have been political—beans were used for voting in ancient Greece, and Pythagoras may have opposed democratic processes. Others theorize he suffered from favism, a genetic condition that makes beans potentially fatal to those affected.",
    tags: ["Ancient Greece", "Philosophy", "Bizarre"],
  },
  {
    id: "jefferson-shakespeare-theft",
    title: "Presidential Souvenir Thieves",
    summary: "Jefferson and Adams stole pieces of Shakespeare's chair during a tour of England in 1786.",
    explanation: "The future presidents shipped fragments of the Bard's chair home and had walking sticks made from them. This brazen act of literary tourism theft reflected the 18th-century elite's obsession with gathering tangible relics from revered historical sites. They justified their actions as paying homage to Shakespeare's genius, though today such behavior would be considered vandalism. The incident reveals how differently the 18th century viewed historical preservation and cultural artifacts.",
    tags: ["18th Century", "Literature", "America"],
  },
  {
    id: "stanford-free-tuition",
    title: "Stanford's Free Education Era",
    summary: "Stanford University charged no tuition until the 1930s, making top education accessible to all.",
    explanation: "Founded with the principle that \"the children of California shall be our children,\" Stanford provided free world-class engineering education. This accessibility helped create the diverse talent pool that would later fuel Silicon Valley's rise to technological dominance. The university was established by railroad magnate Leland Stanford in memory of his son who died of typhoid at age 15. The free tuition policy was revolutionary for its time, allowing students from modest backgrounds to access elite education alongside wealthy peers.",
    tags: ["Education", "20th Century", "California"],
  },
  {
    id: "tanganyika-laughter",
    title: "The Great Laughter Epidemic",
    summary: "In 1962, an epidemic of uncontrollable laughter swept Tanzanian schools for months.",
    explanation: "The outbreak started in one school and spread to nearby villages, affecting about 1,000 people. Classes were shut down as teachers lost control, and the phenomenon baffled doctors. This mass psychogenic illness demonstrated how emotional contagion can spread through communities. The epidemic lasted for several months, with some victims laughing continuously for days. Modern researchers believe it was triggered by stress from rapid social changes and academic pressure in post-colonial Tanganyika.",
    tags: ["20th Century", "Psychology", "Africa"],
  },
  {
    id: "moon-hoax-1835",
    title: "The Great Moon Hoax",
    summary: "The New York Sun convinced thousands that astronomers had discovered bat-people living on the moon.",
    explanation: "In 1835, the newspaper published detailed \"scientific\" reports of lunar life, including winged humanoids and tiny zebras. The hoax highlighted how sensational media stories could sway public belief before scientific literacy became common, foreshadowing modern misinformation challenges. The elaborate story claimed astronomers using a powerful telescope had observed lunar forests, oceans, and civilizations. The Sun's circulation increased dramatically, proving that sensational fake news was profitable even 150 years before social media.",
    tags: ["19th Century", "Media", "Astronomy"],
  },
  {
    id: "jackson-swearing-parrot",
    title: "Jackson's Foul-Mouthed Funeral Guest",
    summary: "President Andrew Jackson's parrot had to be removed from his funeral for loudly swearing.",
    explanation: "The bird had picked up Jackson's habit of colorful language during their years together. Its outburst at the solemn ceremony reflected Jackson's reputation for rough speech and highlighted the odd personal bonds between presidents and their pets in early America. The parrot's vocabulary was reportedly so shocking that it had to be physically removed from the service. Jackson, known for his fiery temper and frontier background, had apparently been quite the teacher when it came to profanity.",
    tags: ["19th Century", "America", "Animals"],
  },
  {
    id: "guinness-pub-arguments",
    title: "Beer Company Solves Pub Disputes",
    summary: "The Guinness Book of Records was invented to settle arguments about game birds in Irish pubs.",
    explanation: "In the 1950s, a Guinness brewery manager created the book to resolve trivial disputes between patrons. It became an accidental global sensation, proving how the most mundane disagreements can spark lasting cultural institutions that outlive their original purpose. Sir Hugh Beaver, the brewery's managing director, couldn't find an answer about Europe's fastest game bird and realized there was no reference book for such questions. What started as a marketing gimmick became the world's best-selling copyrighted book after the Bible.",
    tags: ["20th Century", "Ireland", "Publishing"],
  },
  {
    id: "bicycle-face-hysteria",
    title: "The 'Bicycle Face' Panic",
    summary: "Victorian doctors warned that cycling would give women a permanently anxious, wrinkled expression.",
    explanation: "Late 1800s physicians claimed the \"bicycle face\" condition would leave women with strained features from the exertion of pedaling. This absurd medical theory reflected period anxieties about women's independence and new technology's supposed threats to feminine beauty and social order. The condition was supposedly characterized by a clenched jaw, bulging eyes, and overall haggard appearance. Despite these warnings, women embraced cycling as a symbol of freedom, helping to revolutionize both transportation and gender roles.",
    tags: ["19th Century", "Medicine", "Women's Rights"],
  },
  {
    id: "british-army-liverpool",
    title: "The Last British Army Killings",
    summary: "The last time the British Army deliberately killed civilians in Britain was during a 1911 rail strike in Liverpool.",
    explanation: "This tragic event during industrial unrest showed how labor disputes could escalate into deadly conflict even in supposedly peaceful democratic societies. The incident marked a turning point in how Britain handled domestic civil disorder and workers' rights movements. Two people were killed and dozens wounded when troops opened fire on striking railway workers in Llanelli, Wales. The public outcry over these deaths contributed to reforms in labor relations and military intervention in civilian matters.",
    tags: ["20th Century", "Britain", "Labor"],
  },
  {
    id: "wwii-hurricane-landings",
    title: "Desperate Hurricane Rescues",
    summary: "British pilots cleverly landed Hurricane fighters on ship decks to avoid letting them fall into German hands.",
    explanation: "These risky \"Operation Catapult\" landings during WWII were pivotal moments of wartime ingenuity. Pilots performed dangerous deck landings on moving ships to save valuable aircraft, demonstrating the desperate measures taken to preserve military resources in dire circumstances. The most famous incident involved Squadron Leader E.M. Donaldson landing his Hurricane on HMS Glorious. These unprecedented landings required exceptional skill and courage, as fighters weren't designed for carrier operations.",
    tags: ["WWII", "Aviation", "Britain"],
  },
  {
    id: "pirate-republic-bahamas",
    title: "The Pirate Republic of Nassau",
    summary: "Pirates controlled the Bahamas for over a decade (1706-1718), creating their own government and economy.",
    explanation: "This makeshift \"pirate republic\" attracted ex-sailors and outcasts from around the world, featuring rudimentary democratic governance among thieves. The republic demonstrated how maritime outlaws could create surprisingly organized societies outside traditional colonial control. The pirates established their own courts, elected leaders, and created a crude but functional economy based on plunder and trade. Their success attracted over 2,000 pirates at its peak, making Nassau a feared pirate stronghold that threatened Atlantic commerce.",
    tags: ["18th Century", "Pirates", "Caribbean"],
  },
  {
    id: "lol-evolution",
    title: "LOL's Linguistic Journey",
    summary: "\"LOL\" originally stood for \"little old lady\" in the 1960s before becoming \"laugh out loud\" online.",
    explanation: "This linguistic evolution demonstrates how acronyms can completely transform through cultural and technological shifts. The transition from describing elderly women to expressing digital laughter shows how language adapts and reinvents itself across generations and mediums. The original usage appeared in personal correspondence and medical contexts to describe older female patients. When early internet users adopted 'LOL' for 'laugh out loud' in the 1980s, they unknowingly transformed a clinical term into one of the most recognizable expressions of digital communication.",
    tags: ["20th Century", "Language", "Internet"],
  },
  {
    id: "founding-fathers-theft",
    title: "Founding Fathers' Souvenir Obsession",
    summary: "Jefferson, Adams, and other Founding Fathers were notorious for stealing historical artifacts as souvenirs.",
    explanation: "Beyond the Shakespeare chair incident, these early American leaders routinely collected \"relics\" from historical sites across Europe. Their brazen artifact hunting highlighted the 18th-century elite's obsession with possessing tangible connections to revered figures and ancient civilizations. Jefferson collected fragments from ancient Roman ruins, while Benjamin Franklin took pieces from Westminster Abbey. This behavior was considered acceptable 'grand tour' collecting among educated elites, though it would be prosecuted as cultural vandalism today.",
    tags: ["18th Century", "America", "Artifacts"],
  },
];