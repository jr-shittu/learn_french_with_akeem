const courseContent = {
  greetings: {
    level: 'Pre-A1 · Everyday French',
    title: 'First greetings',
    intro: 'A friendly first course for learners new to French. Learn useful greetings, polite words and a simple first conversation.',
    outcome: 'Greet someone, respond politely and choose a suitable greeting for a simple situation.',
    homework: 'Write a four-line greeting dialogue and practise saying it aloud. Notice which French sounds feel new to you.',
    lessons: [
      {
        title: 'Bonjour and bonsoir',
        content: 'Bonjour is a common greeting during the day. Bonsoir is generally used in the evening. In French, a greeting is a natural way to begin an interaction before asking for help or starting a conversation.',
        example: 'Bonjour, Madame. · Bonsoir, Monsieur.',
        question: 'You meet someone in the evening. Which greeting is the best fit?',
        options: ['Bonsoir', 'Au revoir', 'Merci'],
        answer: 0,
        explanation: 'Bonsoir is the usual evening greeting. Au revoir is a farewell; merci means “thank you”.'
      },
      {
        title: 'Polite first words',
        content: 'Use s’il vous plaît to say “please” politely, merci to say “thank you”, and au revoir when leaving. You may also hear salut with people you know well; it is more informal than bonjour.',
        example: 'Un café, s’il vous plaît. · Merci ! · Au revoir !',
        question: 'Which phrase means “please” in a polite request?',
        options: ['S’il vous plaît', 'Au revoir', 'Bonsoir'],
        answer: 0,
        explanation: 'S’il vous plaît is the polite form of “please”.'
      },
      {
        title: 'Listen and notice',
        content: 'French spelling and sound do not always match letter by letter. Start by recognising whole familiar words. Say each phrase slowly, then at a natural pace. The goal is to be understandable, not to sound perfect on the first try.',
        example: 'Bonjour · Merci · S’il vous plaît',
        question: 'When practising a new French greeting, what is a useful first step?',
        options: ['Recognise and repeat the whole phrase slowly', 'Translate every letter separately', 'Avoid saying it aloud'],
        answer: 0,
        explanation: 'Recognising and repeating the phrase helps you notice its rhythm and sound.'
      },
      {
        title: 'Make a mini-dialogue',
        content: 'A short exchange can follow a simple pattern: greet the person, make a polite request or respond, then say goodbye. Practise both parts so you are ready to speak and listen.',
        example: 'A: Bonjour ! B: Bonjour ! A: Au revoir. B: À bientôt !',
        question: 'Which phrase is a natural way to end a conversation?',
        options: ['Au revoir', 'S’il vous plaît', 'Bonjour'],
        answer: 0,
        explanation: 'Au revoir is a common way to say goodbye.'
      }
    ]
  },
  introductions: {
    level: 'A1 · Everyday French',
    title: 'Introduce yourself',
    intro: 'Learn to share basic personal information and ask someone else simple questions in a first conversation.',
    outcome: 'Introduce yourself with your name and a few personal details, then ask and answer simple questions.',
    homework: 'Prepare a short self-introduction of four to six sentences, then write two questions to ask a new classmate.',
    lessons: [
      {
        title: 'Say your name',
        content: 'Use Je m’appelle… to introduce your name. To ask someone’s name informally, say Comment tu t’appelles ? The phrase uses a reflexive verb, so learn it as a complete expression.',
        example: 'Je m’appelle Akeem. · Comment tu t’appelles ?',
        question: 'How do you say “My name is Akeem”?',
        options: ['Je m’appelle Akeem.', 'J’ai Akeem.', 'Je suis appelle Akeem.'],
        answer: 0,
        explanation: 'Je m’appelle Akeem is the standard way to say “My name is Akeem”.'
      },
      {
        title: 'Choose tu or vous',
        content: 'French has tu for one person in a familiar or informal context, and vous for a polite/formal interaction or for more than one person. When unsure in a formal setting, vous is a respectful choice.',
        example: 'Comment tu t’appelles ? · Comment vous appelez-vous ?',
        question: 'Which form is the safer polite choice when speaking to an adult you do not know?',
        options: ['Vous', 'Tu', 'Either is always identical'],
        answer: 0,
        explanation: 'Vous is commonly used to show politeness or formality to someone you do not know.'
      },
      {
        title: 'Add personal details',
        content: 'Build simple personal statements with short phrases. J’habite à… means “I live in…”. Je parle… means “I speak…”. J’aime… means “I like…”. Add a place, language or activity after the phrase.',
        example: 'J’habite à Lagos. · Je parle anglais. · J’aime la musique.',
        question: 'Complete: “I live in Lagos.”',
        options: ['J’habite à Lagos.', 'Je suis Lagos.', 'Je parle Lagos.'],
        answer: 0,
        explanation: 'J’habite à Lagos means “I live in Lagos”.'
      },
      {
        title: 'Ask and respond',
        content: 'A conversation is shared. Ask a simple question, listen for the key information and give a short answer. Tu habites où ? asks where someone lives. Tu parles quelles langues ? asks which languages they speak.',
        example: 'A: Tu habites où ? B: J’habite à Abuja.',
        question: 'What information does “Tu habites où ?” ask for?',
        options: ['Where someone lives', 'What someone likes', 'What time it is'],
        answer: 0,
        explanation: 'Où means “where”; the question asks where the person lives.'
      }
    ]
  },
  'present-tense': {
    level: 'A2 · Grammar',
    title: 'Present tense: regular -er verbs',
    intro: 'Build reliable present-tense sentences with regular -er verbs, using parler as a model and familiar daily-life contexts.',
    outcome: 'Match a subject to the correct present-tense ending and use regular -er verbs in statements, negatives and questions.',
    homework: 'Write six short sentences using parler, aimer and habiter, with at least three different subject pronouns.',
    lessons: [
      {
        title: 'Find the verb stem',
        content: 'Many common French verbs end in -er. To find the stem, remove those two letters: parler becomes parl-, aimer becomes aim-, and habiter becomes habit-. Add the ending that matches the subject.',
        example: 'parler → parl- · aimer → aim- · habiter → habit-',
        question: 'What is the stem of “parler”?',
        options: ['parl-', 'parle-', 'par-'],
        answer: 0,
        explanation: 'Remove -er from parler to get the stem parl-.'
      },
      {
        title: 'Match endings to subjects',
        content: 'Regular -er endings are -e, -es, -e, -ons, -ez and -ent. Match them to je, tu, il/elle/on, nous, vous and ils/elles. The final -ent is normally silent when spoken.',
        example: 'Je parle · Tu parles · Nous parlons · Vous parlez',
        question: 'Choose the correct completion: Nous ___ français.',
        options: ['parlons', 'parlez', 'parle'],
        answer: 0,
        explanation: 'Nous takes the -ons ending: nous parlons.'
      },
      {
        title: 'Build useful sentences',
        content: 'Use regular -er verbs to talk about routines and interests. Keep the subject and verb together, then add a detail such as a place, time or object.',
        example: 'Elle habite à Paris. · Nous aimons le cinéma.',
        question: 'Complete the sentence: “They (feminine/mixed group) speak French.”',
        options: ['Elles parlent français.', 'Elles parlons français.', 'Elles parlez français.'],
        answer: 0,
        explanation: 'Elles takes the -ent ending: elles parlent.'
      },
      {
        title: 'Make it negative and ask',
        content: 'In a standard written negative, place ne before the conjugated verb and pas after it. In everyday speech, ne is often dropped, but learn the complete form first. Questions can be made with intonation or a question phrase.',
        example: 'Je ne parle pas espagnol. · Tu habites où ?',
        question: 'Which sentence correctly says “I do not speak Spanish”?',
        options: ['Je ne parle pas espagnol.', 'Je parle ne pas espagnol.', 'Je ne pas parle espagnol.'],
        answer: 0,
        explanation: 'The usual pattern is ne + conjugated verb + pas.'
      }
    ]
  },
  'past-tense': {
    level: 'B1 · Grammar',
    title: 'Talk about the past: passé composé',
    intro: 'Learn how to describe completed events using an auxiliary verb and a past participle, with attention to common être verbs and agreement.',
    outcome: 'Form a basic passé composé sentence, choose a common auxiliary and check agreement where required.',
    homework: 'Write a five-sentence account of a recent day using time markers. Underline each auxiliary and check any être agreement.',
    lessons: [
      {
        title: 'Build the two-part form',
        content: 'The passé composé usually has two parts: a present-tense auxiliary (avoir or être) followed by a past participle. Most verbs use avoir. Learn the auxiliary and participle as a pair.',
        example: 'J’ai regardé un film. · Elle est arrivée.',
        question: 'Which parts form “J’ai parlé”?',
        options: ['Present avoir + past participle', 'Present être + infinitive', 'Past participle + present avoir'],
        answer: 0,
        explanation: 'J’ai parlé combines present-tense avoir (ai) with the past participle parlé.'
      },
      {
        title: 'Form common past participles',
        content: 'For regular -er verbs, replace -er with -é: parler → parlé, regarder → regardé. Some frequent verbs are irregular, so learn them in context: faire → fait, prendre → pris, avoir → eu.',
        example: 'parler → parlé · faire → fait · prendre → pris',
        question: 'What is the past participle of “regarder”?',
        options: ['regardé', 'regardait', 'regarder'],
        answer: 0,
        explanation: 'Regular -er verbs form the past participle by changing -er to -é.'
      },
      {
        title: 'Choose avoir or être',
        content: 'Most verbs form the passé composé with avoir. A group of common movement verbs and all reflexive verbs use être. With être, the past participle generally agrees in gender and number with the subject in standard written French.',
        example: 'Il est allé. · Elle est allée. · Ils sont allés.',
        question: 'Choose the correct sentence: “She went to the market.”',
        options: ['Elle est allée au marché.', 'Elle a allée au marché.', 'Elle est aller au marché.'],
        answer: 0,
        explanation: 'Aller uses être; with elle, the written participle is allée.'
      },
      {
        title: 'Tell a short sequence',
        content: 'Time markers make a story easier to follow. Use hier (yesterday), d’abord (first), ensuite (next), puis (then) and enfin (finally) to put completed actions in order.',
        example: 'Hier, j’ai étudié. Ensuite, j’ai appelé mon ami.',
        question: 'Which word means “then / next” in a sequence?',
        options: ['Ensuite', 'Demain', 'Toujours'],
        answer: 0,
        explanation: 'Ensuite means “then” or “next” and helps order events.'
      }
    ]
  },
  connectors: {
    level: 'B2 · Vocabulary and argumentation',
    title: 'Connect your ideas',
    intro: 'Make spoken and written French easier to follow by choosing connectors that express contrast, cause, consequence and addition.',
    outcome: 'Select a connector that fits the relationship between ideas and use it to create a coherent short argument.',
    homework: 'Write a short paragraph about a familiar topic using at least four connectors. Check that each one expresses the intended relationship.',
    lessons: [
      {
        title: 'Map the relationship',
        content: 'Before choosing a connector, ask how the ideas relate: do they contrast, explain a cause, show a consequence or add information? The relationship determines which connector sounds logical.',
        example: 'Il pleut, mais nous sortons. (contrast) · Il pleut, donc nous restons. (consequence)',
        question: 'The second idea is an unexpected contrast: “I am tired; ___, I continue.”',
        options: ['pourtant', 'donc', 'parce que'],
        answer: 0,
        explanation: 'Pourtant introduces a contrast: despite being tired, the speaker continues.'
      },
      {
        title: 'Express contrast',
        content: 'Mais is a common, flexible “but”. Pourtant and cependant mean “however / nevertheless” and often introduce a contrast between full ideas. Toutefois is more formal and often signals a qualification.',
        example: 'Le trajet est long. Pourtant, il vaut le détour.',
        question: 'Which connector best completes a formal sentence meaning “however”?',
        options: ['toutefois', 'donc', 'parce que'],
        answer: 0,
        explanation: 'Toutefois is a formal connector for contrast or qualification.'
      },
      {
        title: 'Show cause and result',
        content: 'Parce que and puisque introduce a reason. Donc and par conséquent introduce a result. Check the direction: the cause explains why something happens; the consequence is what follows.',
        example: 'Je reste chez moi parce qu’il pleut. Il pleut, donc je reste chez moi.',
        question: 'Choose a result connector: “Le train est annulé ; ___, nous prenons le bus.”',
        options: ['par conséquent', 'bien que', 'en revanche'],
        answer: 0,
        explanation: 'Par conséquent introduces the consequence: taking the bus follows from the cancellation.'
      },
      {
        title: 'Build a short argument',
        content: 'A clear paragraph can state a position, support it with a reason, acknowledge a contrast and finish with a conclusion. Connectors guide the reader through this structure.',
        example: 'Les cours en ligne sont pratiques car ils sont flexibles. Cependant, les échanges en classe restent précieux. Ainsi, les deux formats peuvent se compléter.',
        question: 'Which connector introduces an additional point (“moreover”)?',
        options: ['De plus', 'Pourtant', 'Puisque'],
        answer: 0,
        explanation: 'De plus adds another supporting point.'
      }
    ]
  },
  'reading-nuance': {
    level: 'C1 · Reading comprehension',
    title: 'Read for nuance',
    intro: 'Develop a close-reading routine for formal and semi-formal French texts. Focus on the writer’s position, qualifications and implied meaning.',
    outcome: 'Summarise an argument, identify a qualification or contrast and support an interpretation with clues from the text.',
    homework: 'Read a short French article. Write its main claim in one sentence, identify a qualification and quote the words that signal it.',
    lessons: [
      {
        title: 'Preview structure',
        content: 'Before translating, inspect the title, headings, opening and paragraph transitions. These clues often reveal the topic and structure. Note what the writer is asking or arguing, then read closely.',
        example: 'Repérer le sujet → anticiper l’angle → vérifier en lisant.',
        question: 'What is the best first move when approaching a long unfamiliar article?',
        options: ['Preview headings and structure', 'Translate every word immediately', 'Read only the final sentence'],
        answer: 0,
        explanation: 'Previewing the structure creates a useful map before close reading.'
      },
      {
        title: 'Trace the argument',
        content: 'Separate the author’s main claim from examples and evidence. Look for counterarguments or concessions, then note how the conclusion responds to them.',
        example: 'Thèse → arguments / preuves → concession éventuelle → conclusion.',
        question: 'Which element gives support for a claim?',
        options: ['Evidence or an example', 'A title alone', 'An unrelated detail'],
        answer: 0,
        explanation: 'Evidence or a relevant example supports the author’s claim.'
      },
      {
        title: 'Interpret connectors',
        content: 'Formal connectors can signal subtle relationships. Toutefois and néanmoins introduce contrast or qualification; certes often concedes one point before adding a limit or counterpoint.',
        example: 'Certes, cette mesure est coûteuse ; toutefois, elle pourrait réduire les délais.',
        question: 'In that example, what does toutefois signal?',
        options: ['A contrast or qualification', 'A sequence in time', 'A cause'],
        answer: 0,
        explanation: 'Toutefois signals that the second point qualifies or contrasts with the first.'
      },
      {
        title: 'Infer tone and implication',
        content: 'Distinguish certainty from caution. Words such as semble, pourrait and probablement soften a claim; direct terms such as démontre or certainement sound more assertive. Support an inference with the text.',
        example: 'Cette approche pourrait améliorer les résultats. (possibility, not certainty)',
        question: 'What does pourrait most strongly suggest in an argument?',
        options: ['A possibility or cautious claim', 'A guaranteed result', 'A past event'],
        answer: 0,
        explanation: 'Pourrait is conditional and commonly presents a possibility rather than a guarantee.'
      }
    ]
  },
  idioms: {
    level: 'C2 · Vocabulary and register',
    title: 'Understand idioms in context',
    intro: 'Explore how familiar expressions can carry figurative meaning, tone and cultural context beyond their literal words.',
    outcome: 'Infer a likely figurative meaning from context, identify register clues and paraphrase an idiomatic sentence plainly.',
    homework: 'Find three French expressions in authentic material. Record their context, inferred meaning and a neutral paraphrase, then verify with a reliable dictionary.',
    lessons: [
      {
        title: 'Literal or figurative?',
        content: 'An idiom often cannot be interpreted word for word. Use the situation and surrounding sentence to decide whether the phrase is literal. Faire tout un fromage is figurative when someone is making an excessive fuss.',
        example: 'Il a fait tout un fromage de cette petite erreur.',
        question: 'In that sentence, what does faire tout un fromage mean?',
        options: ['Make a big fuss about something', 'Prepare a cheese dish', 'Forget something completely'],
        answer: 0,
        explanation: 'The expression means to make a disproportionate fuss about something.'
      },
      {
        title: 'Read the situation',
        content: 'Meaning and tone depend on who is speaking, to whom, and about what. A playful expression among friends may sound inappropriate in a formal report. Use context before deciding whether an idiom is humorous, critical or emphatic.',
        example: 'Context: friends discussing a minor delay. “Il en fait tout un fromage !”',
        question: 'What helps you interpret an idiom’s tone?',
        options: ['Speaker, audience and situation', 'The first dictionary meaning of each word only', 'The number of syllables'],
        answer: 0,
        explanation: 'The surrounding situation and relationship between speakers help reveal tone.'
      },
      {
        title: 'Paraphrase meaning',
        content: 'To check your understanding, replace an idiom with a plain-language paraphrase. Keep the main meaning and tone, but avoid carrying over the literal image if it does not fit.',
        example: 'Il en fait tout un fromage → Il exagère l’importance de cette affaire.',
        question: 'Which is a good neutral paraphrase of “Il en fait tout un fromage” here?',
        options: ['Il exagère l’importance de cette affaire.', 'Il cuisine un repas.', 'Il a oublié cette affaire.'],
        answer: 0,
        explanation: 'The paraphrase states the figurative meaning: he is exaggerating the importance of it.'
      },
      {
        title: 'Use expressions carefully',
        content: 'Idioms can be regional, informal or time-sensitive. Before using an unfamiliar expression, check a reliable dictionary and look for real examples. In formal writing, prefer a neutral phrase unless the register clearly fits.',
        example: 'Informal: Il en fait tout un fromage. · Neutral: Il exagère l’importance du problème.',
        question: 'What is a sensible approach to an unfamiliar idiom?',
        options: ['Check reliable examples and consider the register', 'Use it in every formal email', 'Assume the literal meaning is correct'],
        answer: 0,
        explanation: 'Checking meaning, examples and register helps avoid using an expression in the wrong context.'
      }
    ]
  },
  'notice-reading': {
    level: 'A2 · Exam reading skills',
    title: 'Read a short notice',
    intro: 'Practise reading everyday announcements efficiently by identifying their purpose and locating dates, times, places and conditions.',
    outcome: 'Understand the purpose of a short notice and find specific information without translating every word.',
    homework: 'Read a short public notice in French. Write down its purpose and three details, then point to the words that support each answer.',
    lessons: [
      {
        title: 'Identify the purpose',
        content: 'A notice may announce a closure, change, event, instruction or offer. Look at its heading and first sentence to understand why it was written before searching for details.',
        example: 'INFORMATION : La bibliothèque sera fermée lundi.',
        question: 'What is the purpose of this notice?',
        options: ['Announce that the library will be closed', 'Invite people to a concert', 'Sell books'],
        answer: 0,
        explanation: 'The notice gives information about the library being closed on Monday.'
      },
      {
        title: 'Scan for key details',
        content: 'Scanning means looking for a specific piece of information rather than reading every word slowly. Search for number and time words, days, dates, places and prices.',
        example: 'Atelier samedi à 14 h · Salle 3 · Entrée gratuite',
        question: 'In the example, what time does the workshop start?',
        options: ['At 14:00', 'On Sunday', 'In room 3'],
        answer: 0,
        explanation: 'À 14 h gives the start time: 14:00.'
      },
      {
        title: 'Understand common wording',
        content: 'Recognise recurring public-notice words: fermé (closed), ouvert (open), veuillez (please, formal instruction), entrée (entrance/admission) and à partir de (starting from).',
        example: 'Veuillez utiliser l’entrée principale.',
        question: 'What does “Veuillez utiliser l’entrée principale” ask you to do?',
        options: ['Please use the main entrance', 'Please close the main entrance', 'Wait until tomorrow'],
        answer: 0,
        explanation: 'Veuillez introduces a polite instruction: use the main entrance.'
      },
      {
        title: 'Choose evidence-based answers',
        content: 'Exam questions may include plausible distractors. Find the exact words that answer the question, check units and dates, and avoid adding assumptions not stated in the notice.',
        example: 'Le musée est fermé le lundi. · Question: Quand le musée est-il fermé ?',
        question: 'When is the museum closed?',
        options: ['On Monday', 'On Tuesday', 'Every day'],
        answer: 0,
        explanation: 'Le lundi means “on Monday”; that is the specific detail stated.'
      }
    ]
  },
  'news-history': {
    level: 'B1–C1 · Reading & discussion',
    title: 'Information, geopolitics & history',
    intro: 'Develop a thoughtful toolkit for reading French-language news. Work from source and context to timelines, evidence and balanced discussion; this course teaches language skills, not a single political viewpoint.',
    outcome: 'Identify who is speaking, distinguish reported fact from opinion, place events in sequence and express a supported view with appropriate nuance.',
    homework: 'Choose a short French-language news item from a reliable outlet. Note its source, date, three factual details, one unknown term and a two-sentence summary. Verify context before sharing claims.',
    lessons: [
      { title: 'Read the source and the frame', content: 'Before reading closely, inspect the headline, publication date, author and source type. A report, editorial, interview and social-media post have different purposes. Headlines often compress or dramatise a story, so compare them with the article itself.', example: 'Selon le quotidien, les négociations reprendront mardi. · Un éditorial estime que la décision est urgente.', question: 'Which details help you judge a news item’s context?', options: ['Its source, date and format', 'The number of unfamiliar words', 'Whether the headline is short'], answer: 0, explanation: 'Source, date and format show who published it, when, and whether it is reporting, commentary or another genre.' },
      { title: 'Separate facts, claims and opinions', content: 'Attribute statements to their speakers. Selon le ministère (according to the ministry) and d’après les témoins (according to witnesses) report claims; the conditional may signal unconfirmed information. An opinion is an interpretation, not automatically a verified fact.', example: 'Le maire affirme que le projet créera des emplois. · Le journal rapporte que le vote a eu lieu jeudi.', question: 'In “Le maire affirme que…”, who is making the claim?', options: ['The mayor', 'The newspaper independently confirms it', 'The reader'], answer: 0, explanation: 'Affirme que attributes the statement to the mayor; it does not by itself establish independent verification.' },
      { title: 'Build a historical timeline', content: 'Use dates and sequence markers to explain change over time. D’abord, ensuite, en 19XX, quelques années plus tard and finalement make chronology clear. When summarising history, distinguish the event, its context and later interpretations.', example: 'D’abord, le territoire devient une colonie. Plusieurs décennies plus tard, un mouvement indépendantiste se développe.', question: 'Which expression means “several decades later”?', options: ['Quelques décennies plus tard', 'En même temps', 'La veille'], answer: 0, explanation: 'Quelques décennies plus tard places the next event several decades after the previous one.' },
      { title: 'Discuss an international issue', content: 'Present a position, support it and acknowledge complexity. Useful language includes à mon avis (in my view), d’une part… d’autre part… (on one hand… on the other), toutefois (however) and il faudrait vérifier… (we would need to verify…). Avoid treating a country or community as if it had only one perspective.', example: 'À mon avis, la coopération régionale est importante. Toutefois, il faudrait examiner les conséquences pour les populations concernées.', question: 'Which phrase introduces a qualification or contrast?', options: ['Toutefois', 'D’abord', 'Par exemple'], answer: 0, explanation: 'Toutefois means “however” and signals a qualification or contrast.' }
    ]
  },
  'francophone-culture': {
    level: 'A2–C1 · Culture & media',
    title: 'Culture, literature & the French-speaking world',
    intro: 'Explore how French is used across diverse communities through stories, music, film and everyday cultural life. Practise describing works and asking curious, respectful questions without assuming that one culture represents everyone.',
    outcome: 'Describe a cultural work, identify a narrator or point of view, share a preference and discuss francophone diversity respectfully.',
    homework: 'Choose a French-language song, short story or film scene. Record its creator, context if available, three new words and one question you would ask about it.',
    lessons: [
      { title: 'The French-speaking world is diverse', content: 'French is used in many countries and communities, with different histories, accents and language practices. Francophone describes a relationship to French; it does not mean all speakers share the same identity or traditions.', example: 'Cette autrice francophone vit au Sénégal. · Le français coexiste avec plusieurs langues dans la région.', question: 'How should francophone communities be described?', options: ['As diverse and shaped by different contexts', 'As sharing one accent and culture', 'As existing only in France'], answer: 0, explanation: 'French-speaking communities are diverse; location, history and language practices differ.' },
      { title: 'Talk about a story or book', content: 'To describe a narrative, identify the narrator, characters, setting and central question. The narrator is not necessarily the author. Use se déroule à… (takes place in…), le personnage principal (main character) and le récit raconte… (the story tells…).', example: 'Le récit se déroule à Montréal. La narratrice raconte son arrivée dans une nouvelle ville.', question: 'Does “la narratrice” always mean the real-life author?', options: ['No; it is the voice telling the story', 'Yes, in every story', 'It means only the main character'], answer: 0, explanation: 'The narrator is the voice of the story and may be distinct from the author.' },
      { title: 'Describe music, film and performance', content: 'Use genre words and sensory description: une chanson (song), un film documentaire (documentary), le rythme (rhythm), les paroles (lyrics), une scène (scene) and émouvant (moving). Support your reaction with a detail rather than relying only on “j’aime”.', example: 'J’aime le rythme de cette chanson, parce qu’il accompagne des paroles très imagées.', question: 'Which answer gives a preference and a reason?', options: ['J’aime le rythme, parce qu’il accompagne les paroles.', 'C’est une chanson.', 'La chanson est en français.'], answer: 0, explanation: 'The first sentence expresses a preference and supports it with a reason.' },
      { title: 'Compare perspectives respectfully', content: 'When comparing works or traditions, name the specific examples and context. Use dans cette œuvre (in this work), certains lecteurs (some readers) and peut évoquer… (may evoke…). Avoid sweeping claims about a whole country or community.', example: 'Dans ce roman, la migration est présentée à travers le point de vue d’une adolescente.', question: 'Which statement is precise and avoids generalising?', options: ['This novel presents migration through one character’s point of view.', 'Everyone in that country thinks the same way.', 'All francophone stories are alike.'], answer: 0, explanation: 'The precise example describes a particular work and viewpoint instead of generalising about a community.' }
    ]
  },
  'human-rights': {
    level: 'B1–C1 · Civic language',
    title: 'Human rights',
    intro: 'Build French vocabulary for discussing human dignity, equality, rights and responsibilities. Practise defining ideas, summarising a position and disagreeing respectfully; this course supports language learning rather than providing legal advice.',
    outcome: 'Use key civic vocabulary, distinguish rights from responsibilities, describe a proposal and express agreement or disagreement with reasons.',
    homework: 'Choose one human-rights principle and explain it in four French sentences: define it, say why it matters, give a general example and identify a question that needs more information.',
    lessons: [
      { title: 'Core vocabulary: rights and dignity', content: 'Un droit is a right; la dignité is dignity; l’égalité is equality; la liberté is freedom; la protection is protection. A right belongs to a person or group, while an institution may have responsibilities to respect or protect it.', example: 'Toute personne a droit à la dignité et à la protection.', question: 'Which French word means “equality”?', options: ['L’égalité', 'La liberté', 'La responsabilité'], answer: 0, explanation: 'L’égalité means equality. La liberté means freedom; la responsabilité means responsibility.' },
      { title: 'Rights and responsibilities', content: 'Rights and responsibilities are related but not interchangeable. Use avoir droit à… (to have a right to…), respecter… (to respect…) and être responsable de… (to be responsible for…). Concrete examples help explain an abstract principle.', example: 'Les élèves ont droit à un environnement sûr. L’établissement est responsable de mesures de prévention.', question: 'What does “ont droit à” introduce?', options: ['What pupils have a right to', 'A punishment', 'A past event'], answer: 0, explanation: 'Avoir droit à introduces a right or protection that people are entitled to.' },
      { title: 'Explain a problem and a response', content: 'Structure an explanation with le problème est que… (the problem is that…), cela peut entraîner… (this can lead to…), pour y répondre… (to respond to it…) and une mesure possible serait… (one possible measure would be…). Separate evidence from proposals.', example: 'Le problème est que certains services sont difficiles d’accès. Une mesure possible serait de proposer plusieurs formats.', question: 'Which phrase introduces a possible response?', options: ['Une mesure possible serait…', 'Il y a longtemps…', 'Tout le monde sait que…'], answer: 0, explanation: 'Une mesure possible serait… introduces a proposed action, not an established fact.' },
      { title: 'Make a balanced argument', content: 'State your position, explain a reason and recognise a relevant concern. Use je comprends cet argument, cependant… (I understand this argument, however…), il est important de distinguer… (it is important to distinguish…) and les informations disponibles indiquent… (the available information indicates…).', example: 'Je comprends cette préoccupation. Cependant, il est important de garantir l’égalité de traitement.', question: 'Which expression acknowledges another viewpoint before adding a contrast?', options: ['Je comprends cette préoccupation. Cependant…', 'C’est toujours évident.', 'Je ne veux pas écouter.'], answer: 0, explanation: 'The phrase recognises a concern and adds a reasoned contrast with cependant.' }
    ]
  },
  'gastronomy-fashion': {
    level: 'A1–B2 · Everyday French',
    title: 'Gastronomy & fashion',
    intro: 'Practise practical French for ordering food, describing flavours and ingredients, shopping for clothes and talking about personal style. The course focuses on useful interaction, not stereotypes about what people should eat or wear.',
    outcome: 'Make a polite request, describe a dish or garment, ask about ingredients and sizes, and explain a preference.',
    homework: 'Write a short café dialogue and a three-item shopping list in French. Add one question about an ingredient and one question about size or colour.',
    lessons: [
      { title: 'Order politely at a café', content: 'Start with bonjour, then make a request with je voudrais… (I would like…) or prenez-vous…? (do you have…?). Use s’il vous plaît and merci. To ask for the bill, say l’addition, s’il vous plaît.', example: 'Bonjour, je voudrais un thé et une tarte aux pommes, s’il vous plaît.', question: 'Which phrase makes a polite order?', options: ['Je voudrais un thé, s’il vous plaît.', 'Donne thé.', 'Je suis un thé.'], answer: 0, explanation: 'Je voudrais… is a polite way to say “I would like…” and s’il vous plaît adds “please”.' },
      { title: 'Describe food and ingredients', content: 'Useful words include un plat (dish), un ingrédient, sucré (sweet), salé (salty), épicé (spicy) and sans… (without…). Ask about ingredients with Est-ce qu’il y a…? or Ce plat contient-il…? If you have an allergy, state it clearly and confirm information with staff.', example: 'Ce plat est-il épicé ? · Je voudrais une option sans noix, s’il vous plaît.', question: 'How do you ask whether a dish is spicy?', options: ['Ce plat est-il épicé ?', 'Où est la gare ?', 'Combien de personnes ?'], answer: 0, explanation: 'Ce plat est-il épicé ? means “Is this dish spicy?”' },
      { title: 'Shop for clothes', content: 'Ask for an item with Je cherche… (I’m looking for…) and check availability with Vous l’avez en…? (Do you have it in…?). Useful words: une taille (size), une couleur (colour), essayer (to try on) and la cabine d’essayage (changing room).', example: 'Je cherche une veste. Vous l’avez en taille moyenne ?', question: 'Which word means “changing room”?', options: ['La cabine d’essayage', 'La boulangerie', 'La carte'], answer: 0, explanation: 'La cabine d’essayage is a changing or fitting room.' },
      { title: 'Talk about taste and style', content: 'Give a preference and a reason with je préfère… parce que… (I prefer… because…), ça me va bien (it suits/fits me well) and c’est confortable (it is comfortable). Adjectives often agree in gender and number: un pantalon élégant, une veste élégante.', example: 'Je préfère cette veste parce qu’elle est confortable et facile à porter.', question: 'Complete: “Je préfère cette veste parce qu’elle est…”', options: ['confortable', 'confortables', 'confort'], answer: 0, explanation: 'Veste is feminine singular, so the adjective is confortable; it has the same written form for feminine and masculine singular.' }
    ]
  },
  'science-environment': {
    level: 'A2–C1 · Ideas & environment',
    title: 'Science, innovation & the environment',
    intro: 'Learn to describe discoveries and technologies, explain causes and consequences, and discuss environmental choices. Practise careful claims: a proposed innovation, a study result and a proven conclusion are not the same thing.',
    outcome: 'Summarise a scientific idea, identify cause-and-effect links, discuss benefits and limits, and express a cautious evidence-based view.',
    homework: 'Find a short accessible science or environment article in French. Write its main question, one finding, one limitation or uncertainty and a three-sentence summary.',
    lessons: [
      { title: 'Describe a discovery or technology', content: 'Name what is being studied or developed: une recherche (research), une expérience (experiment), une découverte (discovery), une innovation (innovation) and une technologie. Use a été conçu pour… (was designed to…) to explain a purpose.', example: 'Ce capteur a été conçu pour mesurer la qualité de l’air.', question: 'What was the sensor designed to do?', options: ['Measure air quality', 'Produce a weather forecast', 'Clean drinking water'], answer: 0, explanation: 'Mesurer la qualité de l’air means “to measure air quality”.' },
      { title: 'Explain cause and consequence', content: 'Use parce que and car to give a cause, donc and par conséquent to state a result, and entraîner to mean “to lead to”. Be precise about direction: a consequence is not automatically proof of a single cause.', example: 'La consommation d’énergie augmente ; par conséquent, la demande en électricité est plus forte.', question: 'Which connector introduces a consequence?', options: ['Par conséquent', 'Même si', 'Avant que'], answer: 0, explanation: 'Par conséquent means “consequently” and introduces a result or consequence.' },
      { title: 'Discuss environmental choices', content: 'Talk about la biodiversité (biodiversity), les déchets (waste), les émissions (emissions), les transports en commun (public transport) and les énergies renouvelables (renewable energy). Compare options with moins de… (less…), davantage de… (more…) and avoir un impact sur… (to affect…).', example: 'Le train produit généralement moins d’émissions par passager que l’avion sur de nombreux trajets.', question: 'Which expression means “renewable energy”?', options: ['Les énergies renouvelables', 'Les déchets ménagers', 'La circulation routière'], answer: 0, explanation: 'Les énergies renouvelables means renewable energy sources.' },
      { title: 'Evaluate evidence and uncertainty', content: 'Scientific communication distinguishes observation, interpretation and uncertainty. Use selon cette étude (according to this study), les résultats suggèrent que… (the results suggest that…), il est possible que… (it is possible that…) and il faut davantage de données (more data are needed).', example: 'Selon cette étude, les résultats suggèrent une amélioration, mais il faut davantage de données.', question: 'Which wording communicates a cautious finding rather than certainty?', options: ['Les résultats suggèrent que…', 'Cela prouve toujours que…', 'Il n’y a aucune question.'], answer: 0, explanation: 'Suggèrent que communicates evidence pointing in a direction without overstating certainty.' }
    ]
  },
  'daily-life': {
    level: 'A1–B1 · Practical French',
    title: 'Daily life',
    intro: 'Build useful French for routines, appointments, shopping, transport and asking for help. Learn reusable phrases you can adapt to real situations, and practise checking details when something is important.',
    outcome: 'Describe a routine, ask for practical information, make or change an appointment and handle a simple service interaction.',
    homework: 'Plan one weekday in French. Include three routine actions, one appointment time, one question you may need to ask and a polite closing.',
    lessons: [
      { title: 'Describe a daily routine', content: 'Use present-tense verbs and time expressions to explain your day. Je me lève (I get up), je prends le bus (I take the bus), ensuite (then), d’habitude (usually) and le soir (in the evening) help organise a routine.', example: 'D’habitude, je commence le travail à neuf heures. Ensuite, je déjeune vers midi.', question: 'Which expression means “usually”?', options: ['D’habitude', 'Demain matin', 'Tout de suite'], answer: 0, explanation: 'D’habitude means “usually” or “normally”.' },
      { title: 'Ask for help and directions', content: 'Begin courteously with excusez-moi. Ask Où se trouve…? (Where is…?), Comment aller à…? (How do I get to…?) or Pourriez-vous m’aider ? (Could you help me?). Repeat important directions to confirm them.', example: 'Excusez-moi, comment aller à la pharmacie, s’il vous plaît ?', question: 'Which phrase asks “Where is the station?”', options: ['Où se trouve la gare ?', 'Quand ferme la gare ?', 'Qui travaille à la gare ?'], answer: 0, explanation: 'Où se trouve la gare ? asks where the station is.' },
      { title: 'Make an appointment', content: 'Ask about availability with Avez-vous un rendez-vous disponible…? (Do you have an appointment available…?). Give a day and time, and confirm the details: le rendez-vous est bien mardi à quinze heures ? If necessary, say Je voudrais déplacer le rendez-vous (I would like to reschedule).', example: 'Auriez-vous un créneau jeudi matin ? · Oui, à dix heures. · Je confirme : jeudi à dix heures.', question: 'Why repeat the day and time when confirming?', options: ['To check that both people have the same details', 'To cancel automatically', 'To ask for a different service'], answer: 0, explanation: 'Repeating appointment details helps catch misunderstandings before the meeting.' },
      { title: 'Handle a simple service interaction', content: 'At a shop or service desk, explain what you need, ask the price with Combien ça coûte ? and check opening times with Vous êtes ouvert jusqu’à quelle heure ? If you did not understand, say Pourriez-vous répéter plus lentement ?', example: 'Je cherche un billet pour demain. Combien ça coûte ? Pourriez-vous répéter, s’il vous plaît ?', question: 'What does “Pourriez-vous répéter plus lentement ?” mean?', options: ['Could you repeat more slowly?', 'Could you pay now?', 'Could you close earlier?'], answer: 0, explanation: 'It is a polite request to repeat more slowly.' }
    ]
  },
  'sport-tourism': {
    level: 'A2–B2 · Travel & leisure',
    title: 'Sport & tourism',
    intro: 'Prepare for travel and leisure conversations in French: find your way, ask about a place, book an activity, talk about sport and share memorable experiences.',
    outcome: 'Ask for travel information, understand basic itinerary details, discuss a sport or activity and recount an experience in the past.',
    homework: 'Create a one-day itinerary in a French-speaking destination. Include transport, one place to visit, one activity, an opening-time question and a short note about what you would like to do.',
    lessons: [
      { title: 'Find your way around', content: 'Ask Où est…? (Where is…?), C’est loin d’ici ? (Is it far from here?) and Comment puis-je m’y rendre ? (How can I get there?). Directions include tout droit (straight ahead), à gauche (to the left), à droite (to the right) and près de (near).', example: 'Pour aller au stade, continuez tout droit, puis tournez à gauche.', question: 'What does “tournez à gauche” mean?', options: ['Turn left', 'Continue straight', 'Turn right'], answer: 0, explanation: 'À gauche means “to the left”; tournez is the polite command “turn”.' },
      { title: 'Ask about a visit or activity', content: 'Check practical details with Quels sont les horaires ? (What are the opening hours?), Faut-il réserver ? (Do we need to book?) and Combien coûte l’entrée ? (How much is admission?). Check whether a price is per person and whether an activity is available on your date.', example: 'Faut-il réserver pour la visite guidée de samedi ?', question: 'Which question asks if booking is required?', options: ['Faut-il réserver ?', 'Où est la sortie ?', 'Quel temps fait-il ?'], answer: 0, explanation: 'Faut-il réserver ? means “Do we need to book?”' },
      { title: 'Talk about sport and leisure', content: 'Use jouer à for many ball games and faire de for many other activities: jouer au football, faire du vélo, faire de la randonnée. To express interests, say je pratique…, je préfère… and je m’entraîne…; add a reason to make the conversation engaging.', example: 'Je fais de la randonnée le week-end parce que j’aime découvrir de nouveaux paysages.', question: 'Which phrase correctly says “I go hiking”?', options: ['Je fais de la randonnée.', 'Je joue de la randonnée.', 'Je suis randonnée.'], answer: 0, explanation: 'The usual construction is faire de la randonnée.' },
      { title: 'Share a travel experience', content: 'Use the passé composé to recount a completed trip or activity: j’ai visité (I visited), nous avons pris le train (we took the train) and nous sommes arrivés (we arrived). Add a reaction with c’était… (it was…) and a detail with parce que.', example: 'L’été dernier, nous avons visité Lyon. C’était agréable parce que nous avons découvert plusieurs quartiers à pied.', question: 'Which sentence correctly says “We took the train”?', options: ['Nous avons pris le train.', 'Nous sommes pris le train.', 'Nous prenons le train hier.'], answer: 0, explanation: 'Prendre uses avoir in the passé composé: nous avons pris.' }
    ]
  }
};

const courseId = document.body.dataset.coursePage;
const course = courseContent[courseId];
const app = document.querySelector('#course-app');
const catalogueAnchor = ['news-history', 'francophone-culture', 'human-rights', 'gastronomy-fashion', 'science-environment', 'daily-life', 'sport-tourism'].includes(courseId)
  ? 'themes'
  : 'practice';

if (!course || !app) {
  app.innerHTML = '<div class="course-not-found"><h1>Course not found</h1><p>Choose a course from the practice library.</p><a class="button button-primary" href="../index.html#practice">Back to exercises</a></div>';
} else {
  document.title = `${course.title} | Learn French with Akeem`;
  const storageKey = `lfa-course-progress-${courseId}`;
  const savedProgress = JSON.parse(localStorage.getItem(storageKey) || '{"completed":[]}');
  const completedLessons = new Set((savedProgress.completed || []).filter(index => Number.isInteger(index) && index >= 0 && index < course.lessons.length));
  const unitSize = 2;
  const units = Array.from({ length: Math.ceil(course.lessons.length / unitSize) }, (_, index) => {
    const start = index * unitSize;
    return { lessons: course.lessons.slice(start, start + unitSize), start };
  });
  const completedUnits = new Set((savedProgress.checkpoints || []).filter(index => Number.isInteger(index) && index >= 0 && index < units.length));
  const profileKey = 'lfa-player-profile';
  const playerProfile = JSON.parse(localStorage.getItem(profileKey) || '{"xp":0,"streak":0,"lastStudyDate":""}');
  let activeLesson = Math.min(savedProgress.activeLesson || 0, course.lessons.length - 1);
  let activeView = 'lesson';
  let activeCheckpoint = 0;
  let checkpointQuestion = 0;
  let selectedAnswer = null;
  let checkedAnswer = false;

  app.innerHTML = `
    <div class="course-breadcrumb"><a href="../index.html#${catalogueAnchor}">${catalogueAnchor === 'themes' ? 'Theme courses' : 'Practice library'}</a><span>/</span><span>${course.level}</span></div>
    <section class="course-hero">
      <div>
        <span class="course-kicker">${course.level}</span>
        <h1>${course.title}</h1>
        <p>${course.intro}</p>
        <div class="course-outcome"><strong>Course goal</strong><span>${course.outcome}</span></div>
      </div>
      <aside class="course-progress-card">
        <span class="progress-label">Your learning path</span>
        <strong class="progress-numbers"></strong>
        <div class="progress-track"><span></span></div>
        <div class="course-player-stats"><span>⭐ <strong class="course-xp"></strong> XP</span><span>🔥 <strong class="course-streak"></strong> day streak</span></div>
        <small>Lessons and checkpoint reviews are saved on this device.</small>
      </aside>
    </section>
    <div class="course-layout">
      <aside class="lesson-sidebar" aria-label="Course lessons">
        <h2>Your course path</h2>
        <p class="path-intro">Finish each lesson and pass its unit checkpoint to unlock what comes next.</p>
        <ol class="lesson-nav"></ol>
        <div class="course-aside-note"><strong>Independent practice</strong><p>${course.homework}</p></div>
      </aside>
      <section class="lesson-panel" aria-live="polite">
        <div class="lesson-heading"><span class="lesson-counter"></span><span class="lesson-status"></span></div>
        <h2 class="lesson-title"></h2>
        <p class="lesson-content"></p>
        <div class="lesson-example"><span>Example</span><p></p></div>
        <div class="lesson-check">
          <span class="check-kicker">Quick check</span>
          <h3 class="lesson-question"></h3>
          <div class="lesson-options"></div>
          <p class="answer-feedback" aria-live="polite"></p>
        </div>
        <div class="lesson-controls">
          <button type="button" class="lesson-prev">← Previous</button>
          <button type="button" class="lesson-check-button">Check answer</button>
          <button type="button" class="lesson-next" disabled>Next lesson →</button>
        </div>
      </section>
    </div>
    <section class="course-complete" hidden>
      <span class="complete-mark">✓</span>
      <div><h2>Course complete — très bien !</h2><p>You finished every lesson and passed each unit checkpoint. Revisit a lesson or choose another learning path.</p></div>
      <a class="button button-primary" href="../index.html#${catalogueAnchor}">Explore more courses <span>↗</span></a>
    </section>`;

  const lessonNav = app.querySelector('.lesson-nav');
  const progressNumbers = app.querySelector('.progress-numbers');
  const progressBar = app.querySelector('.progress-track span');
  const completePanel = app.querySelector('.course-complete');
  const checkButton = app.querySelector('.lesson-check-button');
  const nextButton = app.querySelector('.lesson-next');
  const previousButton = app.querySelector('.lesson-prev');
  const optionContainer = app.querySelector('.lesson-options');
  const feedback = app.querySelector('.answer-feedback');

  function recordStudy() {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (playerProfile.lastStudyDate !== today) {
      const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      const yesterdayKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      playerProfile.streak = playerProfile.lastStudyDate === yesterdayKey ? (playerProfile.streak || 0) + 1 : 1;
      playerProfile.lastStudyDate = today;
    }
  }

  function awardXp(amount) {
    playerProfile.xp = (playerProfile.xp || 0) + amount;
    recordStudy();
    localStorage.setItem(profileKey, JSON.stringify(playerProfile));
  }

  function unitIsComplete(index) {
    const unit = units[index];
    return unit.lessons.every((_, offset) => completedLessons.has(unit.start + offset));
  }

  function lessonIsUnlocked(index) {
    if (index === 0 || completedLessons.has(index)) return true;
    const unitIndex = Math.floor(index / unitSize);
    if (index % unitSize === 0) return completedUnits.has(unitIndex - 1);
    return completedLessons.has(index - 1);
  }

  function checkpointIsUnlocked(index) {
    return unitIsComplete(index) && (index === 0 || completedUnits.has(index - 1));
  }

  function saveProgress() {
    const completed = [...completedLessons];
    const checkpoints = [...completedUnits];
    localStorage.setItem(storageKey, JSON.stringify({ completed, checkpoints, activeLesson }));
    const totalSteps = course.lessons.length + units.length;
    const doneSteps = completed.length + checkpoints.length;
    const percentage = Math.round(doneSteps / totalSteps * 100);
    progressNumbers.textContent = `${doneSteps} / ${totalSteps} steps`;
    progressBar.style.width = `${percentage}%`;
    app.querySelector('.course-xp').textContent = String(playerProfile.xp || 0);
    app.querySelector('.course-streak').textContent = String(playerProfile.streak || 0);
    completePanel.hidden = completedUnits.size !== units.length;
  }

  function renderLessonNavigation() {
    lessonNav.replaceChildren();
    units.forEach((unit, unitIndex) => {
      const unitHeading = document.createElement('li');
      unitHeading.className = 'lesson-unit-heading';
      unitHeading.textContent = `UNIT ${String(unitIndex + 1).padStart(2, '0')} · ${unit.lessons[0].title}`;
      lessonNav.append(unitHeading);

      unit.lessons.forEach((lesson, offset) => {
      const index = unit.start + offset;
      const item = document.createElement('li');
      const button = document.createElement('button');
      const number = document.createElement('span');
      const title = document.createElement('span');
      const status = document.createElement('span');

      button.type = 'button';
      button.className = 'lesson-nav-button';
      button.disabled = !lessonIsUnlocked(index);
      button.setAttribute('aria-current', activeView === 'lesson' && index === activeLesson ? 'step' : 'false');
      number.className = 'lesson-number';
      number.textContent = String(index + 1).padStart(2, '0');
      title.className = 'lesson-nav-title';
      title.textContent = lesson.title;
      status.className = 'lesson-nav-status';
      status.textContent = completedLessons.has(index) ? '✓' : '';
      if (button.disabled) status.textContent = '🔒';
      button.append(number, title, status);
      button.addEventListener('click', () => {
        if (!lessonIsUnlocked(index)) return;
        activeView = 'lesson';
        activeLesson = index;
        selectedAnswer = null;
        checkedAnswer = false;
        saveProgress();
        renderLesson();
      });
      item.append(button);
      lessonNav.append(item);

      if (offset === unit.lessons.length - 1) {
        const checkpointItem = document.createElement('li');
        const checkpointButton = document.createElement('button');
        checkpointButton.type = 'button';
        checkpointButton.className = 'checkpoint-nav-button';
        checkpointButton.disabled = !checkpointIsUnlocked(unitIndex);
        checkpointButton.setAttribute('aria-current', activeView === 'checkpoint' && activeCheckpoint === unitIndex ? 'step' : 'false');
        checkpointButton.textContent = `${completedUnits.has(unitIndex) ? '✓' : checkpointButton.disabled ? '🔒' : '★'} Unit ${unitIndex + 1} checkpoint`;
        checkpointButton.addEventListener('click', () => {
          if (!checkpointIsUnlocked(unitIndex)) return;
          activeView = 'checkpoint';
          activeCheckpoint = unitIndex;
          checkpointQuestion = 0;
          checkedAnswer = false;
          saveProgress();
          renderCheckpoint();
        });
        checkpointItem.append(checkpointButton);
        lessonNav.append(checkpointItem);
      }
      });
    });
  }

  function renderOptions(lesson) {
    optionContainer.replaceChildren();
    lesson.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'lesson-option';
      button.textContent = option;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        if (checkedAnswer) return;
        selectedAnswer = index;
        optionContainer.querySelectorAll('.lesson-option').forEach(answer => {
          answer.classList.remove('is-selected');
          answer.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('is-selected');
        button.setAttribute('aria-pressed', 'true');
        checkButton.disabled = false;
      });
      optionContainer.append(button);
    });
  }

  function resetAnswer() {
    feedback.textContent = '';
    feedback.className = 'answer-feedback';
    selectedAnswer = null;
    checkedAnswer = false;
    checkButton.disabled = true;
  }

  function renderLesson() {
    const lesson = course.lessons[activeLesson];
    activeView = 'lesson';
    app.querySelector('.lesson-counter').textContent = `LESSON ${String(activeLesson + 1).padStart(2, '0')} / ${course.lessons.length}`;
    app.querySelector('.lesson-status').textContent = completedLessons.has(activeLesson) ? 'Completed ✓' : 'In progress';
    app.querySelector('.lesson-title').textContent = lesson.title;
    app.querySelector('.lesson-content').textContent = lesson.content;
    app.querySelector('.lesson-example p').textContent = lesson.example;
    app.querySelector('.lesson-question').textContent = lesson.question;
    app.querySelector('.check-kicker').textContent = 'PRACTICE · EARN 10 XP';
    checkButton.textContent = 'Check answer';
    previousButton.textContent = '← Previous';
    nextButton.textContent = activeLesson % unitSize === unitSize - 1 ? 'Unit checkpoint →' : 'Next lesson →';
    resetAnswer();
    renderOptions(lesson);
    const atCheckpoint = activeLesson % unitSize === unitSize - 1;
    nextButton.disabled = atCheckpoint
      ? !checkpointIsUnlocked(Math.floor(activeLesson / unitSize))
      : !completedLessons.has(activeLesson) || !lessonIsUnlocked(activeLesson + 1);
    previousButton.disabled = activeLesson === 0;
    renderLessonNavigation();
    saveProgress();
  }

  function renderCheckpoint() {
    const unit = units[activeCheckpoint];
    const lesson = unit.lessons[checkpointQuestion];
    app.querySelector('.lesson-counter').textContent = `UNIT ${String(activeCheckpoint + 1).padStart(2, '0')} CHECKPOINT · ${checkpointQuestion + 1} / ${unit.lessons.length}`;
    app.querySelector('.lesson-status').textContent = completedUnits.has(activeCheckpoint) ? 'Checkpoint passed ✓' : 'Review your learning';
    app.querySelector('.lesson-title').textContent = `Checkpoint: ${unit.lessons[0].title}`;
    app.querySelector('.lesson-content').textContent = 'Answer each review question correctly to prove you are ready for the next unit.';
    app.querySelector('.lesson-example p').textContent = lesson.example;
    app.querySelector('.lesson-question').textContent = lesson.question;
    app.querySelector('.check-kicker').textContent = 'UNIT REVIEW · EARN 20 XP';
    checkButton.textContent = 'Check answer';
    previousButton.textContent = '← Back to lessons';
    nextButton.textContent = activeCheckpoint === units.length - 1 ? 'Finish course' : 'Continue to next unit →';
    resetAnswer();
    renderOptions(lesson);
    checkButton.disabled = completedUnits.has(activeCheckpoint);
    nextButton.disabled = !completedUnits.has(activeCheckpoint);
    previousButton.disabled = false;
    renderLessonNavigation();
    saveProgress();
  }

  checkButton.addEventListener('click', () => {
    if (selectedAnswer === null || checkedAnswer) return;
    checkedAnswer = true;
    const lesson = activeView === 'checkpoint'
      ? units[activeCheckpoint].lessons[checkpointQuestion]
      : course.lessons[activeLesson];
    const correct = selectedAnswer === lesson.answer;

    optionContainer.querySelectorAll('.lesson-option').forEach((button, index) => {
      button.disabled = true;
      if (index === lesson.answer) button.classList.add('is-correct');
      else if (index === selectedAnswer) button.classList.add('is-incorrect');
    });

    feedback.textContent = correct ? `Correct — ${lesson.explanation}` : `Not quite. ${lesson.explanation}`;
    feedback.classList.add(correct ? 'is-correct' : 'is-incorrect');
    checkButton.disabled = true;

    if (correct) {
      if (activeView === 'checkpoint') {
        if (checkpointQuestion < units[activeCheckpoint].lessons.length - 1) {
          checkpointQuestion += 1;
          renderCheckpoint();
          return;
        }
        completedUnits.add(activeCheckpoint);
        awardXp(20);
        feedback.textContent = `Checkpoint passed — +20 XP! ${lesson.explanation}`;
        app.querySelector('.lesson-status').textContent = 'Checkpoint passed ✓';
        nextButton.disabled = false;
      } else {
        if (!completedLessons.has(activeLesson)) {
          completedLessons.add(activeLesson);
          awardXp(10);
        }
        feedback.textContent = `Correct — +10 XP! ${lesson.explanation}`;
        app.querySelector('.lesson-status').textContent = 'Completed ✓';
        nextButton.disabled = false;
      }
      renderLessonNavigation();
      saveProgress();
    } else {
      const retryButton = document.createElement('button');
      retryButton.type = 'button';
      retryButton.className = 'retry-answer';
      retryButton.textContent = 'Try this check again';
      retryButton.addEventListener('click', () => activeView === 'checkpoint' ? renderCheckpoint() : renderLesson());
      feedback.append(' ');
      feedback.append(retryButton);
    }
  });

  previousButton.addEventListener('click', () => {
    if (activeView === 'checkpoint') {
      activeView = 'lesson';
      activeLesson = units[activeCheckpoint].start + units[activeCheckpoint].lessons.length - 1;
      renderLesson();
      return;
    }
    if (activeLesson === 0) return;
    activeLesson -= 1;
    renderLesson();
  });

  nextButton.addEventListener('click', () => {
    if (activeView === 'checkpoint') {
      if (!completedUnits.has(activeCheckpoint)) return;
      if (activeCheckpoint === units.length - 1) {
        completePanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      activeView = 'lesson';
      activeLesson = units[activeCheckpoint + 1].start;
      renderLesson();
      app.querySelector('.lesson-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (!completedLessons.has(activeLesson)) return;
    if (activeLesson % unitSize === unitSize - 1) {
      activeView = 'checkpoint';
      activeCheckpoint = Math.floor(activeLesson / unitSize);
      checkpointQuestion = 0;
      renderCheckpoint();
    } else {
      activeLesson += 1;
      saveProgress();
      renderLesson();
    }
  });

  saveProgress();
  renderLesson();
}
