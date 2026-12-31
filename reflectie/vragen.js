/* =========================================================
   INSTELLINGEN EN TEKSTEN: alleen dit bestand hoef je aan te passen.
   Elke tekst staat als ["Nederlands", "English"].
   ========================================================= */
const CONFIG = {
  webhook: "https://hooks.zapier.com/hooks/catch/26823146/CKi3xllfiRXCoHYSi/", // Zapier-adres dat de samenvatting verstuurt
  mail: "info@elevate30coaching.com",           // vangnet als versturen niet lukt
  privacy: "https://drive.google.com/file/d/1x34drnzvXFWHqhj-aceSWqxV1XazhcGi/view?usp=drive_link",
};

/* Vraagtypes: tekst (kort), verhaal (lang), keuze (1 antwoord, score 1 t/m 5 bij een pijler),
   chips (meerdere, met max), schaal (1 t/m 10) */
const SCHERMEN = [
  {
    deel: ["Trots op 2026", "Proud of 2026"],
    titel: ["Eerst dit: waar mag jij trots op zijn?", "First things first: what can you be proud of?"],
    intro: ["We zien vaak vooral wat nog niet lukt. Vandaag beginnen we bij wat wél lukte.", "We tend to see what isn't working yet. Today we start with what did."],
    vragen: [
      { id: "trots", type: "chips", max: 3, vraag: ["Wat heb jij in 2026 laten zien? Kies er maximaal 3.", "What did you show in 2026? Pick up to 3."], opties: [
        ["Ik ben doorgegaan, ook toen het lastig was", "I kept going, even when it was hard"],
        ["Ik ben sterker of fitter geworden", "I got stronger or fitter"],
        ["Ik eet bewuster, zonder streng dieet", "I eat more consciously, without a strict diet"],
        ["Ik heb tijd voor mezelf gemaakt", "I made time for myself"],
        ["Ik heb hulp durven vragen", "I dared to ask for help"],
        ["Ik voel me zekerder over mezelf", "I feel more confident"],
        ["Ik heb een oude gewoonte losgelaten", "I let go of an old habit"],
        ["Ik ben een voorbeeld voor mijn omgeving", "I set an example for the people around me"] ] },
      { id: "trotsMoment", type: "verhaal", vraag: ["Welk moment uit 2026 had je een jaar eerder niet voor mogelijk gehouden?", "Which moment in 2026 would you not have thought possible a year earlier?"], hulp: ["Groot of klein. Een training, een keuze, een compliment, een broek die weer past.", "Big or small. A workout, a choice, a compliment, jeans that fit again."] },
    ],
  },
  {
    deel: ["Trots op 2026", "Proud of 2026"],
    titel: ["Je veerkracht", "Your resilience"],
    vragen: [
      { id: "zwaar", type: "verhaal", optioneel: true, vraag: ["Wanneer was het in 2026 zwaar en liet je toch niet alles los?", "When was 2026 tough, and you still didn't let everything go?"], hulp: ["Deel alleen wat je wilt delen.", "Only share what you're comfortable sharing."] },
      { id: "hielp", type: "tekst", optioneel: true, vraag: ["Wat of wie hielp je daar doorheen?", "What or who helped you through it?"] },
    ],
  },
  {
    deel: ["Eerlijk over 2026", "Honest about 2026"], pijler: "training",
    titel: ["Training", "Training"],
    intro: ["Kies wat het vaakst klopte, niet je beste of je slechtste week.", "Pick what was true most of the time, not your best or worst week."],
    vragen: [
      { id: "t1", type: "keuze", vraag: ["Hoe vaak trainde je in een gemiddelde week?", "How often did you train in an average week?"], opties: [["Meestal niet", "Usually not at all"], ["1 keer", "Once"], ["2 keer", "Twice"], ["3 keer", "3 times"], ["4 keer of vaker", "4 times or more"]] },
      { id: "t2", type: "keuze", vraag: ["Hoe zijn je kracht en conditie veranderd sinds januari?", "How have your strength and fitness changed since January?"], opties: [["Minder geworden", "They went down"], ["Ongeveer gelijk", "About the same"], ["Een beetje beter", "A little better"], ["Duidelijk beter", "Clearly better"], ["Beter dan ooit", "Better than ever"]] },
    ],
  },
  {
    deel: ["Eerlijk over 2026", "Honest about 2026"], pijler: "voeding",
    titel: ["Voeding", "Nutrition"],
    vragen: [
      { id: "v1", type: "keuze", vraag: ["Op hoeveel dagen per week at je zoals je je had voorgenomen?", "How many days a week did you eat the way you intended to?"], opties: [["0 of 1 dag", "0 or 1 day"], ["2 of 3 dagen", "2 or 3 days"], ["4 dagen", "4 days"], ["5 dagen", "5 days"], ["6 of 7 dagen", "6 or 7 days"]] },
      { id: "v2", type: "keuze", vraag: ["Wat gebeurde er meestal na een etentje of feestje?", "What usually happened after a dinner out or a party?"], opties: [["Ik liet het dagen of weken los", "I let go for days or weeks"], ["De rest van het weekend was ook weg", "The rest of the weekend was gone too"], ["Ik voelde me schuldig, maar pakte het op", "I felt guilty, but picked it back up"], ["De volgende dag deed ik weer normaal", "I was back to normal the next day"], ["Ik genoot en at bij de volgende maaltijd weer normaal", "I enjoyed it and was back to normal the next meal"]] },
    ],
  },
  {
    deel: ["Eerlijk over 2026", "Honest about 2026"], pijler: "herstel",
    titel: ["Slaap en herstel", "Sleep and recovery"],
    vragen: [
      { id: "h1", type: "keuze", vraag: ["Hoe sliep je op een gewone doordeweekse nacht?", "How did you sleep on a regular weeknight?"], opties: [["Minder dan 5 uur", "Less than 5 hours"], ["5 tot 6 uur", "5 to 6 hours"], ["6 tot 7 uur", "6 to 7 hours"], ["7 uur of meer, maar niet uitgerust", "7 hours or more, but not rested"], ["7 uur of meer en meestal uitgerust", "7 hours or more and usually rested"]] },
      { id: "h2", type: "keuze", vraag: ["Hoe vaak nam je rust vóórdat je lichaam erom moest vragen?", "How often did you rest before your body had to ask for it?"], opties: [["Eigenlijk nooit", "Never, really"], ["Alleen in de vakantie", "Only on holiday"], ["Ongeveer elke maand", "About once a month"], ["Ongeveer elke week", "About once a week"], ["Het zit vast in mijn week", "It's a fixed part of my week"]] },
    ],
  },
  {
    deel: ["Eerlijk over 2026", "Honest about 2026"], pijler: "mindset",
    titel: ["Mindset", "Mindset"],
    vragen: [
      { id: "m1", type: "keuze", vraag: ["Hoe praatte je tegen jezelf als iets niet lukte?", "How did you talk to yourself when something didn't work out?"], opties: [["Heel streng, ik haalde mezelf onderuit", "Very harshly, I tore myself down"], ["Vaak kritisch", "Often critically"], ["Wisselend", "It varied"], ["Meestal mild en eerlijk", "Mostly kind and honest"], ["Zoals ik tegen een goede vriend praat", "The way I'd talk to a good friend"]] },
      { id: "m2", type: "keuze", vraag: ["Welke zin past het best bij jou?", "Which sentence fits you best?"], opties: [["Fit leven voelt nog niet als iets voor mij", "Living fit doesn't feel like me yet"], ["Ik probeer het, maar het kost veel moeite", "I'm trying, but it takes a lot of effort"], ["Het begint bij mij te horen", "It's starting to become part of me"], ["Het hoort bij mij, met af en toe een dip", "It's part of me, with the odd dip"], ["Dit is gewoon wie ik ben", "This is simply who I am"]] },
    ],
  },
  {
    deel: ["Eerlijk over 2026", "Honest about 2026"], pijler: "structuur",
    titel: ["Structuur en consistentie", "Structure and consistency"],
    vragen: [
      { id: "s1", type: "keuze", vraag: ["Hoe vaak keek je eerlijk naar je week, bijvoorbeeld met je check-in?", "How often did you take an honest look at your week, for example with your check-in?"], opties: [["Zelden", "Rarely"], ["Af en toe", "Now and then"], ["Ongeveer de helft van de weken", "About half the weeks"], ["De meeste weken", "Most weeks"], ["Vrijwel elke week", "Almost every week"]] },
      { id: "s2", type: "keuze", vraag: ["Hoe snel pakte je de draad weer op na een week die misliep?", "How quickly did you get back on track after a week that went off the rails?"], opties: [["Dat duurde maanden", "It took months"], ["Een paar weken", "A few weeks"], ["Ongeveer een week", "About a week"], ["Binnen een paar dagen", "Within a few days"], ["Meteen bij de volgende training of maaltijd", "Right at the next workout or meal"]] },
    ],
  },
  {
    deel: ["Eerlijk over 2026", "Honest about 2026"],
    titel: ["Wat hield je tegen?", "What held you back?"],
    intro: ["Dit is geen rapportcijfer. Hier zit juist de winst voor 2027.", "This isn't a grade. This is where your 2027 progress is hiding."],
    vragen: [
      { id: "obstakel", type: "chips", max: 2, vraag: ["Wat kostte je in 2026 de meeste vooruitgang? Kies er maximaal 2.", "What cost you the most progress in 2026? Pick up to 2."], opties: [
        ["Te weinig tijd", "Too little time"], ["Stress of drukte in mijn hoofd", "Stress or a busy mind"], ["Alles of niets denken", "All-or-nothing thinking"], ["Wachten op motivatie", "Waiting for motivation"], ["Etentjes, feestjes en weekenden", "Dinners, parties and weekends"], ["Vakanties en reizen", "Holidays and travel"], ["Een blessure of gezondheid", "An injury or health issue"], ["Geen duidelijk plan", "No clear plan"] ] },
      { id: "anders", type: "verhaal", optioneel: true, vraag: ["Als je 2026 opnieuw mocht doen, wat zou je anders doen?", "If you could do 2026 again, what would you do differently?"] },
    ],
  },
  {
    deel: ["Jouw 2027", "Your 2027"],
    titel: ["Het is 31 december 2027", "It's December 31st, 2027"],
    intro: ["Doe je ogen even dicht en adem rustig in en uit. Er is een jaar voorbij en het is gelukt. Je wordt wakker. Hoe voelt je lichaam? Wat doe je die ochtend? Wie is er bij je?", "Close your eyes for a moment and take a slow breath. A year has passed and you did it. You wake up. How does your body feel? What do you do that morning? Who is with you?"],
    vragen: [
      { id: "visie", type: "verhaal", vraag: ["Beschrijf die dag alsof je er al bent.", "Describe that day as if you're already there."], hulp: ["Schrijf in de tegenwoordige tijd: \"Ik word wakker en...\"", "Write in the present tense: \"I wake up and...\""] },
      { id: "woorden", type: "chips", max: 3, vraag: ["Welke 3 woorden passen dan bij jou?", "Which 3 words describe you then?"], opties: [["Sterk", "Strong"], ["Energiek", "Energetic"], ["Rustig", "Calm"], ["Zelfverzekerd", "Confident"], ["Trots", "Proud"], ["Vrij", "Free"], ["Gedisciplineerd", "Disciplined"], ["In balans", "Balanced"], ["Gezond", "Healthy"], ["Speels", "Playful"]] },
    ],
  },
  {
    deel: ["Jouw 2027", "Your 2027"],
    titel: ["Jouw waarom", "Your why"],
    vragen: [
      { id: "waarom", type: "verhaal", vraag: ["Waarom is dit belangrijk voor jou, en voor wie doe je het nog meer?", "Why does this matter to you, and who else are you doing it for?"], hulp: ["Dit is de zin die je terugleest op een dag dat je geen zin hebt.", "This is the sentence you'll reread on a day you don't feel like it."] },
    ],
  },
  {
    deel: ["Jouw plan", "Your plan"],
    titel: ["Van droom naar doel", "From dream to goal"],
    vragen: [
      { id: "doelsoort", type: "chips", max: 1, vraag: ["Waar gaat 2027 vooral over?", "What is 2027 mostly about?"], opties: [["Afvallen", "Losing weight"], ["Sterker worden", "Getting stronger"], ["Meer energie", "More energy"], ["Mijn resultaat vasthouden", "Keeping my results"], ["Rust en balans", "Calm and balance"], ["Een sportieve prestatie", "An athletic achievement"]] },
      { id: "doel", type: "verhaal", vraag: ["Wat is je belangrijkste doel voor 2027? Maak het meetbaar.", "What is your main goal for 2027? Make it measurable."], hulp: ["Bijvoorbeeld: \"In oktober loop ik 10 km\" of \"Ik train het hele jaar 3 keer per week\".", "For example: \"I'll run 10K in October\" or \"I'll train 3 times a week all year\"."] },
      { id: "doel90", type: "tekst", vraag: ["Waar sta je dan op 1 april 2027?", "Where will you be on April 1st, 2027?"], hulp: ["Je eerste tussenstop: klein genoeg om te halen.", "Your first milestone: small enough to reach."] },
    ],
  },
  {
    deel: ["Jouw plan", "Your plan"],
    titel: ["Wat ga je doen?", "What will you do?"],
    vragen: [
      { id: "trainingen", type: "keuze", vraag: ["Hoeveel trainingen per week houd je ook in een drukke week vol?", "How many workouts a week can you keep up, even in a busy week?"], opties: [["1 training", "1 workout"], ["2 trainingen", "2 workouts"], ["3 trainingen", "3 workouts"], ["4 trainingen", "4 workouts"], ["5 trainingen", "5 workouts"]] },
      { id: "gewoonte", type: "tekst", vraag: ["Welke ene gewoonte brengt je het snelst dichter bij je doel?", "Which single habit will move you towards your goal fastest?"], hulp: ["Zeg wat, wanneer en waar. \"Zondag om 16:00 bereid ik mijn lunches voor.\"", "Say what, when and where. \"On Sundays at 4 pm I prep my lunches.\""] },
      { id: "stap", type: "tekst", vraag: ["Wat doe je binnen 48 uur als eerste stap?", "What first step will you take within 48 hours?"] },
    ],
  },
  {
    deel: ["Jouw plan", "Your plan"],
    titel: ["Je plan voor een lastige week", "Your plan for a difficult week"],
    intro: ["Die week komt. Wie vooraf weet wat dan de volgende stap is, pakt het sneller op.", "That week will come. If you already know your next step, you'll bounce back faster."],
    vragen: [
      { id: "als", type: "tekst", vraag: ["Als dit gebeurt...", "If this happens..."], hulp: ["Bijvoorbeeld: \"ik mis twee trainingen door werk\".", "For example: \"I miss two workouts because of work\"."] },
      { id: "dan", type: "tekst", vraag: ["...dan doe ik dit:", "...then I will:"], hulp: ["Bijvoorbeeld: \"20 minuten thuis trainen en mijn coach een bericht sturen\".", "For example: \"do a 20-minute home workout and message my coach\"."] },
    ],
  },
  {
    deel: ["Jouw plan", "Your plan"],
    titel: ["Nog twee vragen", "Two more questions"],
    vragen: [
      { id: "vertrouwen", type: "schaal", vraag: ["Hoeveel vertrouwen heb je dat je dit plan volhoudt?", "How confident are you that you'll stick to this plan?"], uitersten: [["weinig", "not very"], ["heel veel", "very"]] },
      { id: "nodig", type: "verhaal", optioneel: true, vraag: ["Wat heb je in 2027 van ons nodig?", "What do you need from us in 2027?"], hulp: ["Meer structuur, een schop onder je kont, meer uitleg, minder druk. Alles mag.", "More structure, a push, more explanation, less pressure. Anything goes."] },
    ],
  },
];

/* Per pijler: sterk (hoog/basis), aandacht (laag/hoog), acties en een gespreksvraag voor de coach */
const PIJLERS = {
  training: {
    naam: ["Training", "Training"],
    sterk: ["Je bent blijven trainen en dat zie je terug. Die basis neem je mee naar 2027.", "You kept training and it shows. You're taking that foundation into 2027."],
    basis: ["Van alle onderdelen is training nu je stevigste basis. Hier kun je op voortbouwen.", "Of all areas, training is your most solid base right now. This is what you can build on."],
    aandacht: ["Je trainingen kregen in 2026 nog geen vaste plek. Meer regelmaat levert je nu meer op dan zwaardere trainingen.", "Your workouts didn't have a fixed spot in 2026 yet. Right now, regularity will bring you more than harder sessions."],
    verfijn: ["Training gaat goed. Je volgende stap zit in slimmer opbouwen, niet in meer uren.", "Training is going well. Your next step is smarter progression, not more hours."],
    acties: [["Zet je trainingen als vaste afspraak in je agenda, met dag en tijd.", "Put your workouts in your calendar as fixed appointments, with a day and time."], ["Spreek met je coach een korte training van 20 minuten af voor drukke dagen.", "Agree on a short 20-minute workout with your coach for busy days."]],
    coach: "Welke dagen en tijden zijn realistisch, ook in een drukke week?",
  },
  voeding: {
    naam: ["Voeding", "Nutrition"],
    sterk: ["Je eet volgens plan en laat ruimte om te genieten. Precies de balans die je jaren volhoudt.", "You eat according to plan and leave room to enjoy life. That's a balance you can keep for years."],
    basis: ["Voeding is nu je stevigste basis. Je weet al meer dan je denkt, bouw daarop door.", "Nutrition is your most solid base right now. You know more than you think, so build on it."],
    aandacht: ["Je eetpatroon wisselde in 2026. Je hebt geen strenger dieet nodig, wel een paar vaste keuzes die je niet meer hoeft te bedenken.", "Your eating pattern went up and down in 2026. You don't need a stricter diet, just a few default choices you no longer have to think about."],
    verfijn: ["Je voeding staat. Je volgende stap is ontspannen omgaan met weekenden en etentjes.", "Your nutrition is in place. Your next step is being relaxed about weekends and dinners out."],
    acties: [["Kies 2 ontbijten en 2 lunches die je standaard eet op werkdagen.", "Pick 2 breakfasts and 2 lunches as your standard on workdays."], ["Eet na een etentje bij de volgende maaltijd gewoon normaal. Niets inhalen, niets overslaan.", "After a dinner out, just eat normally at your next meal. No making up for it, no skipping."]],
    coach: "Op welk moment van de dag of week gaat het eten het vaakst anders dan gepland?",
  },
  herstel: {
    naam: ["Slaap en herstel", "Sleep and recovery"],
    sterk: ["Je neemt rust serieus. Daardoor heb je energie voor je trainingen en voor je leven.", "You take rest seriously. That gives you energy for your workouts and your life."],
    basis: ["Herstel is nu je stevigste basis. Bescherm die, want alles leunt hierop.", "Recovery is your most solid base right now. Protect it, because everything leans on it."],
    aandacht: ["Je vroeg in 2026 veel van jezelf en gaf minder terug. Meer rust maakt trainen, eten en volhouden makkelijker.", "You asked a lot of yourself in 2026 and gave less back. More rest makes training, eating and staying consistent easier."],
    verfijn: ["Je herstel is goed op orde. Houd het vast in de weken dat het druk wordt.", "Your recovery is in good shape. Hold on to it in the weeks that get busy."],
    acties: [["Kies een vaste bedtijd voor werkdagen en leg je telefoon 30 minuten eerder weg.", "Choose a fixed bedtime for weekdays and put your phone away 30 minutes earlier."], ["Plan elke week één rustmoment dat net zo vaststaat als een training.", "Plan one moment of rest every week that's as fixed as a workout."]],
    coach: "Wat houdt je 's avonds wakker of aan de gang, en wat kan daar af?",
  },
  mindset: {
    naam: ["Mindset", "Mindset"],
    sterk: ["Je bent eerlijk en mild voor jezelf, en fit leven hoort steeds meer bij jou. Dat is de motor achter alles.", "You're honest and kind with yourself, and living fit is becoming part of who you are. That drives everything else."],
    basis: ["Je mindset is nu je stevigste basis. Je blijft het proberen, en daar begint alles.", "Your mindset is your most solid base right now. You keep trying, and that's where everything starts."],
    aandacht: ["Je bent vaak strenger voor jezelf dan nodig. In 2027 mag je zien wat je wél doet, want daar groei je harder van.", "You're often harder on yourself than you need to be. In 2027, let yourself see what you do get done, because that helps you grow faster."],
    verfijn: ["Je mindset is sterk. Je volgende stap is erop vertrouwen, ook als je minder begeleiding hebt.", "Your mindset is strong. Your next step is trusting it, even with less guidance."],
    acties: [["Schrijf elke zondag 3 dingen op die goed gingen, voordat je kijkt naar wat beter kan.", "Every Sunday, write down 3 things that went well before looking at what could be better."], ["Vraag je bij een misser af: wat zou ik nu tegen een goede vriend zeggen?", "When you slip up, ask yourself: what would I say to a good friend right now?"]],
    coach: "Wat zeg je tegen jezelf als het niet lukt, en waar komt die lat vandaan?",
  },
  structuur: {
    naam: ["Structuur en consistentie", "Structure and consistency"],
    sterk: ["Je kijkt eerlijk naar je week en pakt de draad snel weer op. Daarom blijft jouw resultaat.", "You take an honest look at your week and get back on track fast. That's why your results last."],
    basis: ["Structuur is nu je stevigste basis. Je weet hoe je weer begint, en dat is veel waard.", "Structure is your most solid base right now. You know how to start again, and that's worth a lot."],
    aandacht: ["Na een mindere week duurde het soms lang voor je terug was. Je wint in 2027 het meest door sneller weer op te pakken, niet door perfect te zijn.", "After an off week it sometimes took a while to get back. In 2027 you'll gain the most by restarting sooner, not by being perfect."],
    verfijn: ["Je structuur staat. Je volgende stap is flexibel blijven zonder de lijn kwijt te raken.", "Your structure is solid. Your next step is staying flexible without losing the thread."],
    acties: [["Doe je check-in elke week op hetzelfde moment, juist na een mindere week.", "Do your check-in at the same time every week, especially after an off week."], ["Hou je aan deze regel: nooit twee geplande trainingen achter elkaar missen.", "Stick to this rule: never miss two planned workouts in a row."]],
    coach: "Wat is het kleinste dat je in een slechte week wél volhoudt?",
  },
};

/* Advies per obstakel, zelfde volgorde als de opties bij "obstakel" */
const OBSTAKEL_TIPS = [
  ["Tijd vind je niet, die reserveer je. Begin met korte trainingen op vaste momenten.", "You don't find time, you reserve it. Start with short workouts at fixed moments."],
  ["Is je hoofd vol? Maak je plan kleiner in plaats van het los te laten. Een wandeling telt ook.", "Head full? Make your plan smaller instead of dropping it. A walk counts too."],
  ["Vervang alles of niets door altijd iets. Een halve training is een hele overwinning op niets doen.", "Replace all-or-nothing with always something. Half a workout beats no workout."],
  ["Wacht niet op motivatie. Die komt meestal pas nadat je begonnen bent, dus maak beginnen makkelijk.", "Don't wait for motivation. It usually shows up after you start, so make starting easy."],
  ["Etentjes horen bij je leven. Kies vooraf waar je echt van gaat genieten en ga daarna gewoon door.", "Dinners out are part of life. Decide beforehand what you'll truly enjoy, then simply carry on."],
  ["Maak voor elke vakantie een mini-plan: bewegen, genoeg slapen en een datum waarop je weer start.", "Make a mini plan for every trip: keep moving, sleep enough and set a restart date."],
  ["Kijk naar wat wél kan en stem dat af met je coach en, als het nodig is, je arts of fysio.", "Focus on what you can do, and align it with your coach and, if needed, your doctor or physio."],
  ["Een plan geeft rust. Beslis op zondag wat je die week doet, dan hoef je doordeweeks niet te kiezen.", "A plan brings calm. Decide on Sunday what you'll do that week, so you don't have to choose every day."],
];

/* De drie fasen van het Elevate-systeem */
const FASEN = [
  { onder: 3, naam: ["Fundament", "Foundation"], tekst: ["2027 wordt het jaar waarin je een stevige basis legt. Je kiest minder dingen en doet ze vaker. Je bent er nog, en dat is het sterkste vertrekpunt dat je kunt hebben.", "2027 will be the year you lay a solid foundation. You'll choose fewer things and do them more often. You're still here, and that's the strongest starting point you can have."] },
  { onder: 4, naam: ["Verdieping", "Going deeper"], tekst: ["Je basis staat. In 2027 leer je bewuster sturen: weten wat voor jou werkt en het ook in drukke weken vasthouden.", "Your base is in place. In 2027 you'll learn to steer more consciously: knowing what works for you and holding on to it in busy weeks."] },
  { onder: 9, naam: ["Identiteit en prestatie", "Identity and performance"], tekst: ["Fit leven is jouw normaal geworden. In 2027 mag de lat omhoog, met een doel waar je echt warm van wordt.", "Living fit has become your normal. In 2027 you can raise the bar, with a goal that truly excites you."] },
];

/* Teksten van knoppen en uitslag */
const T = {
  introTag: ["VOOR ONZE KLANTEN", "FOR OUR CLIENTS"],
  introTitel: ["Jouw 2026.<br><em>Jouw 2027.</em>", "Your 2026.<br><em>Your 2027.</em>"],
  introTekst: ["Sta even stil bij wat je hebt neergezet, kijk eerlijk naar wat beter kan en maak je plan voor het nieuwe jaar. Je krijgt meteen je persoonlijke uitslag.", "Take a moment to see what you've achieved, look honestly at what could be better and make your plan for the new year. You'll get your personal result right away."],
  introTijd: ["Ongeveer 10 minuten. Pak er iets lekkers te drinken bij.", "About 10 minutes. Grab a nice drink."],
  naam: ["Je naam", "Your name"], email: ["Je e-mailadres", "Your email address"],
  akkoord: ["Ik vind het goed dat Virgil en het coachteam mijn antwoorden, ook die over mijn gezondheid, ontvangen en gebruiken voor mijn coaching.", "I agree that Virgil and the coaching team receive my answers, including those about my health, and use them for my coaching."],
  privacy: ["Privacyverklaring", "Privacy statement"],
  start: ["Begin", "Start"], verder: ["Verder", "Continue"], terug: ["Terug", "Back"], klaar: ["Bekijk mijn uitslag", "See my result"],
  bewaard: ["Je antwoorden blijven op dit apparaat bewaard, dus je kunt later verdergaan.", "Your answers are saved on this device, so you can continue later."],
  optioneel: ["mag je overslaan", "optional"], stap: ["Stap", "Step"], van: ["van", "of"],
  foutVeld: ["Vul dit nog in om verder te gaan.", "Please answer this to continue."], foutMail: ["Dit e-mailadres klopt niet helemaal.", "This email address doesn't look right."], foutAkkoord: ["We hebben je akkoord nodig om verder te gaan.", "We need your consent to continue."],
  uTag: ["JOUW PERSOONLIJKE UITSLAG", "YOUR PERSONAL RESULT"], uFase: ["Jouw focus voor 2027", "Your focus for 2027"],
  uTrots: ["Hier mag je trots op zijn", "Be proud of this"], uMoment: ["Jouw moment van 2026", "Your moment of 2026"],
  uScore: ["Zo stond je er in 2026 voor", "Where you stood in 2026"], uScoreNoot: ["Je eigen inschatting, op een schaal van 1 tot 5. Een momentopname, geen oordeel.", "Your own assessment, on a scale of 1 to 5. A snapshot, not a verdict."],
  uSterk: ["Je sterke punten", "Your strengths"], uAandacht: ["Je aandachtspunten", "Your focus areas"], uDoen: ["Zo pak je het aan", "How to tackle it"],
  uVisie: ["31 december 2027", "December 31st, 2027"], uWaarom: ["Jouw waarom", "Your why"],
  uPlan: ["Jouw plan voor 2027", "Your plan for 2027"], pDoel: ["Doel 2027", "2027 goal"], p90: ["Op 1 april", "By April 1st"], pTrain: ["Elke week", "Every week"], pGew: ["Vaste gewoonte", "Key habit"], pStap: ["Binnen 48 uur", "Within 48 hours"], pAls: ["Als het tegenzit", "When it gets tough"], als: ["Als", "If"], dan: ["Dan", "Then"],
  uJaar: ["Je jaar in vier stappen", "Your year in four steps"],
  k1: ["Jan t/m mrt", "Jan to Mar"], k2: ["Apr t/m jun", "Apr to Jun"], k3: ["Jul t/m sep", "Jul to Sep"], k4: ["Okt t/m dec", "Oct to Dec"],
  k3t: ["Vakantietijd: houd je sterkste punt vast, ook met minder ritme. Jouw houvast:", "Holiday season: hold on to your strongest point, even with less routine. Your anchor:"], k4t: ["Vul deze reflectie opnieuw in en zie hoe ver je gekomen bent. Je oogst wat je hebt opgebouwd.", "Do this reflection again and see how far you've come. You harvest what you've built."],
  focusOp: ["Focus op", "Focus on"],
  uAdvies: ["Ons advies voor jou", "Our advice for you"],
  aLaag: ["Je gaf je vertrouwen een {n}. Eerlijk, en nuttig om te weten. Maak je eerste stap zo klein dat het een 8 wordt en bespreek dat met je coach.", "You rated your confidence a {n}. That's honest and useful to know. Make your first step so small that it becomes an 8, and discuss it with your coach."],
  aHoog: ["Je gaf je vertrouwen een {n}. Gebruik die energie en zet je eerste stap binnen 48 uur.", "You rated your confidence a {n}. Use that energy and take your first step within 48 hours."],
  slot: ["Je hoeft het niet perfect te doen. Je moet het lang genoeg goed doen.", "You don't have to do it perfectly. You have to do it well for long enough."],
  zenden: ["Je samenvatting wordt verstuurd...", "Sending your summary..."], gelukt: ["Je samenvatting is verstuurd naar Virgil en het team.", "Your summary has been sent to Virgil and the team."], mislukt: ["Versturen is niet gelukt. Je antwoorden zijn wel bewaard.", "Sending didn't work. Your answers are saved."],
  opnieuw: ["Probeer opnieuw", "Try again"], mailen: ["Verstuur per e-mail", "Send by email"],
  pdf: ["Bewaar als PDF", "Save as PDF"], wijzig: ["Antwoorden aanpassen", "Edit my answers"], wis: ["Opnieuw beginnen", "Start over"], wisZeker: ["Al je antwoorden op dit apparaat worden gewist. Doorgaan?", "All your answers on this device will be erased. Continue?"],
};
