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

const additionalLessons = {
  greetings: [
    ['Meet and greet', 'Choose bonjour for a daytime greeting and bonsoir in the evening. A greeting before a request is a natural courtesy.', 'Bonjour, Madame. Bonsoir, Monsieur.', 'Which is the usual evening greeting?', 'Bonsoir', 'Bonjour', 'À demain'],
    ['Informal hellos', 'Salut is friendly and informal. Prefer bonjour with a new person, in a shop or in a more formal interaction.', 'Salut, Léa ! Ça va ?', 'Which greeting is safest with a new customer?', 'Bonjour', 'Salut', 'Coucou'],
    ['Ask how someone is', 'Use Comment allez-vous ? politely, or Comment ça va ? in a familiar conversation. Respond with a short phrase and return the question.', 'Ça va bien, merci. Et vous ?', 'Which version is polite/formal?', 'Comment allez-vous ?', 'Tu vas où ?', 'Comment tu t’appelles ?'],
    ['Respond to a greeting', 'A greeting normally receives a greeting back. A short response keeps the interaction friendly before you continue.', 'A: Bonjour ! B: Bonjour !', 'What is a natural reply to Bonjour ?', 'Bonjour !', 'Au revoir !', 'Bonne nuit !'],
    ['Say goodbye', 'Au revoir works in many situations. À bientôt means “see you soon”; à demain means “see you tomorrow”.', 'Merci, au revoir et à bientôt !', 'Which phrase means “see you tomorrow”?', 'À demain', 'À bientôt', 'Bonsoir'],
    ['Use please and thank you', 'S’il vous plaît is polite “please” to one person or a group. Merci and merci beaucoup express thanks.', 'Un verre d’eau, s’il vous plaît. Merci.', 'Which phrase adds “please” to a request?', 'S’il vous plaît', 'Au revoir', 'Enchanté'],
    ['Introduce a request', 'Start with excusez-moi to politely get someone’s attention. Then ask your question or make a request.', 'Excusez-moi, où est la gare ?', 'What is the function of Excusez-moi here?', 'Politely get attention', 'Say goodbye', 'Introduce your name'],
    ['Choose a title', 'Madame and Monsieur are courteous forms of address. Use them when appropriate, without guessing a person’s title if unsure.', 'Bonjour, Monsieur. · Merci, Madame.', 'Which word is a courteous form of address?', 'Madame', 'Merci', 'Bonsoir'],
    ['Hear the greeting rhythm', 'Practise the phrase as a whole: listen, repeat slowly, then use a natural pace. French letters do not always map one-to-one to sounds.', 'Bonjour → bon-jour → Bonjour !', 'What is a useful first pronunciation practice?', 'Repeat the whole phrase slowly', 'Pronounce each letter separately', 'Skip speaking practice'],
    ['Recognise liaison in greetings', 'In some phrases, a normally silent final consonant links to the next vowel sound. Listen to the phrase before applying a rule.', 'Vous‿allez bien ?', 'What helps you recognise liaison?', 'Listening to connected speech', 'Adding a pause between every word', 'Reading only translations'],
    ['Greet at a shop', 'A shop interaction can begin with bonjour before you ask for help. This greeting is part of the exchange, not an answer to your request.', 'Bonjour. Je cherche du pain, s’il vous plaît.', 'What is a courteous first step when entering a shop?', 'Say bonjour', 'Ask immediately without greeting', 'Say bonne nuit'],
    ['Greet in a group', 'Bonjour can address more than one person. You can greet the group and then continue to the person you need to speak with.', 'Bonjour tout le monde !', 'Which phrase greets everyone?', 'Bonjour tout le monde', 'Au revoir tout le monde', 'Merci tout le monde'],
    ['Reply to merci', 'De rien (“you’re welcome”) and avec plaisir (“with pleasure”) are common responses to thanks.', '— Merci pour votre aide. — Avec plaisir.', 'What can you say after Merci ?', 'De rien', 'S’il vous plaît', 'À demain'],
    ['Match the time of day', 'Bonsoir is a greeting in the evening; bonne nuit is generally a wish said when someone is going to bed or leaving for the night.', 'Bonsoir, bienvenue ! · Bonne nuit, à demain.', 'Which phrase is an evening greeting?', 'Bonsoir', 'Bonne nuit', 'À bientôt'],
    ['Build a polite exchange', 'Combine greeting, request, thanks and farewell to make a short complete interaction. Keep each phrase tied to its purpose.', 'Bonjour. Un café, s’il vous plaît. Merci. Au revoir.', 'Which order makes a natural short café exchange?', 'Greet, request, thank, say goodbye', 'Thank, goodbye, request, greet', 'Request, interrupt, leave'],
    ['Review: first conversation', 'A simple interaction can be warm and clear: greet the person, use a polite request, listen to the response and close courteously.', 'Bonjour ! Excusez-moi, où est la sortie ? Merci, au revoir.', 'Which phrase politely starts a question to a stranger?', 'Excusez-moi', 'Salut mon vieux', 'À demain'],
  ],
  introductions: [
    ['Share your name', 'Je m’appelle… is the standard phrase for “My name is…”. Learn the reflexive phrase as a unit.', 'Je m’appelle Nadia.', 'How do you say “My name is Nadia”?', 'Je m’appelle Nadia.', 'Je suis appelle Nadia.', 'J’ai Nadia.'],
    ['Ask someone’s name', 'Comment vous appelez-vous ? is formal; Comment tu t’appelles ? is familiar. Match the pronoun to the relationship and situation.', 'Et vous, comment vous appelez-vous ?', 'Which form is formal/polite?', 'Comment vous appelez-vous ?', 'Comment tu t’appelles ?', 'Tu habites où ?'],
    ['Use être for identity', 'Use être to give identity or a role: Je suis étudiant(e), professeur(e), or canadien(ne). Match adjective endings when needed.', 'Je suis étudiante.', 'Complete: Je ___ professeur.', 'suis', 'es', 'est'],
    ['Say where you live', 'Habiter takes a place: j’habite à + city, and j’habite au/en + many countries. Learn the article with the place name.', 'J’habite à Toronto. J’habite au Canada.', 'Complete: J’habite ___ Paris.', 'à', 'au', 'en'],
    ['Say where you are from', 'Use venir de to say where you come from. The form changes with the subject: je viens, tu viens, il/elle vient.', 'Je viens du Sénégal.', 'Which phrase means “I come from Senegal”?', 'Je viens du Sénégal.', 'Je suis Sénégal.', 'J’habite Sénégal.'],
    ['Name languages you speak', 'Parler is followed directly by a language in common statements. Language names are generally lowercase in French.', 'Je parle français et anglais.', 'Complete: Je ___ espagnol.', 'parle', 'parles', 'parler'],
    ['Say your age', 'French uses avoir for age: avoir + number + ans. Do not translate English “to be” literally.', 'J’ai vingt ans.', 'How do you say “I am twenty years old”?', 'J’ai vingt ans.', 'Je suis vingt ans.', 'Je fais vingt ans.'],
    ['Share your work or studies', 'Use je travaille comme… for a job, or j’étudie… for a field of study. Add context to make your introduction specific.', 'Je travaille comme infirmier. J’étudie la biologie.', 'Which phrase means “I study biology”?', 'J’étudie la biologie.', 'Je suis étudier biologie.', 'J’habite la biologie.'],
    ['Talk about likes', 'Use aimer + noun or infinitive to talk about preferences. Add beaucoup or bien to adjust emphasis.', 'J’aime la musique. J’aime voyager.', 'Complete: J’aime ___ français.', 'étudier', 'étudie', 'études'],
    ['Describe your family', 'Use mon/ma/mes to say “my”, matching the noun’s grammatical number and gender. Family vocabulary varies by relationship.', 'Voici ma sœur et mes parents.', 'Choose the correct phrase: ___ frère.', 'mon', 'ma', 'mes'],
    ['Describe yourself', 'Common descriptive adjectives agree with the person described: patient/patiente, sportif/sportive. Place many adjectives after the noun, but before in common phrases like un bon ami.', 'Je suis calme et curieuse.', 'Complete for a woman: Je suis ___ .', 'curieuse', 'curieux', 'curieuses'],
    ['Ask a simple question', 'Use est-ce que to form a clear yes/no question. In conversation, intonation can also make a statement a question.', 'Est-ce que vous habitez ici ?', 'Which is a yes/no question?', 'Est-ce que tu étudies le français ?', 'Tu habites où ?', 'Comment tu t’appelles ?'],
    ['Give a short answer', 'A clear answer can repeat the key verb: Oui, j’habite ici; non, je n’habite pas ici. Avoid a one-word response if detail is useful.', 'Tu parles français ? Oui, un peu.', 'Which answer means “Yes, a little”?', 'Oui, un peu.', 'Non, demain.', 'Je m’appelle un peu.'],
    ['Connect details', 'Use et to add information and mais to show contrast. A few connected clauses make an introduction flow naturally.', 'Je viens de Dakar et j’habite à Montréal.', 'Which word means “and”?', 'et', 'mais', 'ou'],
    ['Repair a conversation', 'Ask someone to repeat or slow down when needed. Je n’ai pas compris is a useful, honest clarification phrase.', 'Pardon, je n’ai pas compris. Vous pouvez répéter ?', 'What does Vous pouvez répéter ? ask?', 'Could you repeat?', 'Could you introduce yourself?', 'Could you leave?'],
    ['Review: introduce yourself', 'Put name, origin, home, languages and one interest together. Select only details you are comfortable sharing.', 'Je m’appelle Sam. Je viens d’Accra et j’habite à Lagos. J’aime le cinéma.', 'Which phrase introduces a place of origin?', 'Je viens de…', 'J’habite à…', 'Je m’appelle…'],
  ],
  'present-tense': [
    ['Conjugate aimer', 'Aimer is a regular -er verb. Remove -er and add the ending that matches the subject.', 'J’aime · tu aimes · nous aimons', 'Complete: Tu ___ le café.', 'aimes', 'aime', 'aimons'],
    ['Conjugate habiter', 'Habiter follows the regular -er pattern. Keep its stem habit- and add the subject ending.', 'Elle habite à Lyon.', 'Complete: Vous ___ ici.', 'habitez', 'habite', 'habitent'],
    ['Use être', 'Être is irregular and common: je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.', 'Nous sommes prêts.', 'Complete: Vous ___ en classe.', 'êtes', 'sont', 'sommes'],
    ['Use avoir', 'Avoir is irregular: j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.', 'Ils ont un cours.', 'Complete: Nous ___ un livre.', 'avons', 'avez', 'ont'],
    ['Use aller', 'Aller is irregular: je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont.', 'Tu vas au marché.', 'Complete: Elles ___ à l’école.', 'vont', 'allez', 'va'],
    ['Use faire', 'Faire is irregular: je fais, tu fais, il/elle/on fait, nous faisons, vous faites, ils/elles font.', 'Nous faisons un exercice.', 'Complete: Vous ___ du sport.', 'faites', 'faisons', 'font'],
    ['Make a negative', 'Place ne… pas around a conjugated verb in standard written French. Ne is often reduced in informal speech, but learn the full form.', 'Je ne parle pas italien.', 'Which sentence is correctly negative?', 'Il ne travaille pas.', 'Il travaille ne pas.', 'Il pas travaille.'],
    ['Ask a yes/no question', 'Est-ce que before a statement forms a common, clear question. Keep normal subject–verb order after it.', 'Est-ce que tu aimes lire ?', 'Choose the yes/no question.', 'Est-ce que vous étudiez ?', 'Où vous étudiez ?', 'Quand le cours ?'],
    ['Use question words', 'Où asks where, quand asks when, pourquoi asks why, and comment asks how. Put the question word where it sounds natural.', 'Où est-ce que tu travailles ?', 'Which word asks “when”?', 'Quand', 'Où', 'Pourquoi'],
    ['Use subject pronouns', 'Subject pronouns identify who performs the action: je, tu, il/elle/on, nous, vous, ils/elles. Match the verb ending to the subject.', 'Elles parlent français.', 'Which subject pronoun means “we”?', 'nous', 'vous', 'ils'],
    ['Use on in conversation', 'On commonly means “we” in everyday French, but it takes a third-person singular verb form.', 'On travaille ensemble.', 'Complete: On ___ au centre.', 'va', 'allons', 'vont'],
    ['Say how often', 'Frequency words such as souvent, parfois, toujours and rarement usually sit after the conjugated verb.', 'Je prends souvent le métro.', 'Which word means “sometimes”?', 'parfois', 'toujours', 'jamais'],
    ['Talk about a routine', 'Use present-tense verbs with time markers to describe habits and regular actions.', 'Le matin, elle prépare le petit déjeuner.', 'Which sentence describes a regular routine?', 'Je prends le bus chaque jour.', 'J’ai pris le bus hier.', 'Je prendrai le bus demain.'],
    ['Coordinate two actions', 'Use puis, ensuite and après to sequence present-tense routine actions clearly.', 'Je termine le travail, puis je rentre.', 'Which word means “then”?', 'puis', 'mais', 'car'],
    ['Check agreement in a sentence', 'The subject and verb must agree even when other words come between them. Find the subject first, then choose its form.', 'Les enfants jouent dehors.', 'Complete: Les élèves ___ en français.', 'parlent', 'parle', 'parlons'],
    ['Review: present-tense toolkit', 'Combine a subject, correctly conjugated verb, negation or question form, and a useful detail to make a complete sentence.', 'Est-ce que vous travaillez le samedi ?', 'Choose the correctly conjugated sentence.', 'Nous faisons un exercice.', 'Nous fait un exercice.', 'Nous faites un exercice.'],
  ],
  'past-tense': [
    ['Build the passé composé', 'Use a present-tense auxiliary (usually avoir) plus a past participle. Learn the two-part structure together.', 'J’ai parlé avec Léa.', 'Which sentence uses the passé composé?', 'Elle a choisi.', 'Elle choisit.', 'Elle choisira.'],
    ['Form regular -er participles', 'For regular -er verbs, replace -er with -é to form the past participle.', 'parler → parlé · aimer → aimé', 'What is the past participle of visiter?', 'visité', 'visiter', 'visite'],
    ['Form regular -ir participles', 'Many regular -ir verbs form a past participle in -i: finir becomes fini. Check the verb before applying the pattern.', 'Nous avons fini le repas.', 'What is the past participle of finir?', 'fini', 'finé', 'finir'],
    ['Form regular -re participles', 'Many regular -re verbs form a past participle in -u: vendre becomes vendu.', 'Elle a vendu sa voiture.', 'What is the past participle of vendre?', 'vendu', 'vendre', 'vendi'],
    ['Choose avoir or être', 'Most verbs use avoir. A smaller set of movement/change-of-state verbs and all reflexive verbs use être in compound tenses.', 'Nous sommes arrivés tôt.', 'Which auxiliary is used in “elle ___ partie”?', 'est', 'a', 'ont'],
    ['Agree with être', 'With être, the past participle generally agrees with the subject in gender and number in standard written French.', 'Elles sont arrivées.', 'Complete for a feminine plural subject: Elles sont ___ .', 'parties', 'parti', 'partis'],
    ['Handle avoir agreement', 'With avoir, the past participle generally does not agree with the subject. Special agreement can occur when a direct object comes before it.', 'Ils ont mangé. · Les pommes qu’ils ont mangées.', 'Why is mangé unchanged in “Ils ont mangé”?', 'The auxiliary is avoir and no preceding direct object requires agreement', 'The subject is plural', 'All past participles are invariant'],
    ['Use time markers', 'Hier, la semaine dernière and en 2024 can locate a completed event in the past.', 'Hier, nous avons visité le musée.', 'Which marker means “last week”?', 'la semaine dernière', 'la semaine prochaine', 'en ce moment'],
    ['Make a negative past sentence', 'Place ne… pas around the auxiliary: ne + auxiliary + pas + past participle.', 'Je n’ai pas compris la question.', 'Choose the correct negative.', 'Elle n’a pas répondu.', 'Elle a ne pas répondu.', 'Elle a répondu ne pas.'],
    ['Ask about a past event', 'In a question, keep the auxiliary and participle together. Use quand, où or pourquoi to ask for a detail.', 'Quand est-ce que vous êtes partis ?', 'Which question asks when someone left?', 'Quand êtes-vous partis ?', 'Où partez-vous ?', 'Quand partez-vous ?'],
    ['Use common irregular participles', 'Frequent irregular participles include eu, été, fait, pris, mis, vu and écrit. Learn them in short example sentences.', 'J’ai pris le train et j’ai vu le centre-ville.', 'What is the past participle of prendre?', 'pris', 'prendu', 'prendué'],
    ['Tell events in order', 'Use d’abord, puis, ensuite and enfin to make a past narrative easy to follow.', 'D’abord, nous sommes arrivés. Ensuite, nous avons déjeuné.', 'Which word can mean “finally”?', 'enfin', 'hier', 'souvent'],
    ['Describe a completed trip', 'Combine a place, completed action and reaction. Use être or avoir according to the main verb.', 'L’été dernier, j’ai visité Nice. C’était magnifique.', 'Which auxiliary does visiter use?', 'avoir', 'être', 'neither'],
    ['Distinguish a state and an event', 'The passé composé presents a completed event; another tense may describe background or an ongoing past situation.', 'Il pleuvait quand le train est arrivé.', 'Which event is presented as completed?', 'Le train est arrivé.', 'Il pleuvait.', 'Both are future events.'],
    ['Check participle spelling', 'Before submitting, identify the infinitive, choose the auxiliary, form the participle and check whether agreement is needed.', 'Elles sont venues ; ils ont choisi.', 'Which form is correct for a feminine plural subject with être?', 'Elles sont venues.', 'Elles sont venu.', 'Elles ont venues.'],
    ['Review: narrate in the past', 'A clear account combines the right auxiliary, participle, useful time markers and details that show what happened.', 'Hier, nous avons pris le bus, puis nous sommes arrivés au musée.', 'Choose the correct sentence.', 'Elle est arrivée hier.', 'Elle a arrivée hier.', 'Elle est arriver hier.'],
  ],
  connectors: [
    ['Add an idea', 'Et adds a related point. Use it to connect words or clauses without suggesting a contrast or consequence.', 'Elle parle français et elle apprend l’italien.', 'Which connector means “and”?', 'et', 'mais', 'donc'],
    ['Show contrast with mais', 'Mais introduces a contrast or qualification between ideas. It does not mean “because”.', 'Il pleut, mais nous sortons.', 'Which connector fits this contrast?', 'mais', 'car', 'puis'],
    ['Give a reason with parce que', 'Parce que introduces a reason and is followed by a clause with a subject and verb.', 'Je reste à la maison parce qu’il pleut.', 'Which phrase introduces a reason?', 'parce que', 'pourtant', 'enfin'],
    ['Explain with car', 'Car also introduces an explanation, often with a slightly more written or formal tone than parce que.', 'Elle rentre tôt, car elle est fatiguée.', 'What does car introduce?', 'A reason', 'A contrast', 'A sequence'],
    ['Show a result with donc', 'Donc presents a conclusion or result that follows from the preceding information.', 'Le magasin est fermé, donc nous reviendrons demain.', 'Which connector introduces a result?', 'donc', 'mais', 'bien que'],
    ['Use alors for a consequence', 'Alors can mean “so” or “then”, depending on context. Use the surrounding sentence to identify its function.', 'Il est tard ; alors, nous prenons un taxi.', 'In this example, alors introduces what?', 'A consequence', 'A concession', 'A comparison'],
    ['Contrast with pourtant', 'Pourtant means “however” or “yet” and highlights an unexpected contrast with what came before.', 'Il est malade ; pourtant, il travaille.', 'What relationship does pourtant signal?', 'Unexpected contrast', 'Cause', 'Time sequence'],
    ['Use cependant in formal writing', 'Cependant is a formal connector for contrast or qualification. It often links two related arguments.', 'Le plan est ambitieux. Cependant, son coût reste élevé.', 'Which connector sounds formal and signals contrast?', 'cependant', 'parce que', 'ensuite'],
    ['Qualify with toutefois', 'Toutefois means “nevertheless” or “however”. It narrows or qualifies a preceding claim.', 'La solution est utile ; toutefois, elle n’est pas suffisante.', 'What does toutefois signal?', 'A qualification', 'A reason', 'A greeting'],
    ['Concede with bien que', 'Bien que means “although”. It introduces a concession and is commonly followed by a subjunctive verb.', 'Bien qu’il soit tard, elle continue.', 'Which connector means “although”?', 'bien que', 'par conséquent', 'en outre'],
    ['Introduce an example', 'Par exemple signals a specific illustration of a broader idea. The example should support the point it follows.', 'Plusieurs moyens de transport existent, par exemple le tramway.', 'Which phrase introduces an example?', 'par exemple', 'en revanche', 'donc'],
    ['Add formal information', 'En outre and de plus add another supporting point. Avoid using several additive connectors in every sentence.', 'Le logement est abordable. En outre, il est près du métro.', 'Which connector adds another point?', 'en outre', 'pourtant', 'par conséquent'],
    ['Compare alternatives', 'En revanche and par contre highlight a contrasting alternative. Choose the connector that matches the tone and relation.', 'Le train est rapide. En revanche, il coûte plus cher.', 'Which connector introduces the contrasting cost?', 'en revanche', 'ainsi', 'car'],
    ['Sequence instructions', 'D’abord, ensuite, puis and enfin organise a process in chronological order.', 'D’abord, ouvrez le formulaire ; ensuite, remplissez vos coordonnées.', 'Which word means “first”?', 'd’abord', 'enfin', 'pourtant'],
    ['Draw a conclusion', 'Ainsi and par conséquent can present an outcome or conclusion. Use them only when the logic supports that link.', 'La demande a augmenté ; par conséquent, les horaires changent.', 'Which phrase means “consequently”?', 'par conséquent', 'bien que', 'en revanche'],
    ['Review: choose the precise link', 'Read the meaning on both sides of a blank. Decide whether the relation is addition, contrast, cause, result, concession or sequence.', 'Le trajet est long ; pourtant, le paysage est magnifique.', 'Which connector best completes a surprising contrast?', 'pourtant', 'parce que', 'd’abord'],
  ],
  'reading-nuance': [
    ['Find the main claim', 'Identify the author’s central claim before evaluating details. Headings, repeated ideas and the conclusion can provide clues.', 'Le texte défend l’idée que les bibliothèques restent essentielles.', 'What should you identify first when analysing an argument?', 'The main claim', 'Every unknown word', 'The author’s biography'],
    ['Separate claim and evidence', 'A claim is an arguable point; evidence is information offered in support. One does not automatically prove the other.', 'Affirmation : le vélo réduit les trajets. Preuve : données de circulation.', 'Which item is evidence?', 'A measured set of traffic data', 'A personal slogan', 'A question to the reader'],
    ['Notice toutefois', 'Toutefois signals a qualification or contrast. The clause that follows may limit, nuance or challenge the earlier point.', 'La mesure est populaire. Toutefois, son efficacité reste à démontrer.', 'What does toutefois signal here?', 'A qualification', 'A cause', 'A sequence'],
    ['Read mais precisely', 'Mais may introduce a direct contrast, correction or objection. Read the full clauses rather than translating the word alone.', 'Le projet est possible, mais il faudra du temps.', 'What does the second clause do?', 'Qualifies the first claim', 'Repeats it exactly', 'Gives a date'],
    ['Interpret bien que', 'Bien que introduces a concession: the following fact is true, but it does not prevent the main clause.', 'Bien que la route soit longue, le voyage reste agréable.', 'What relationship does bien que create?', 'Concession', 'Cause only', 'List'],
    ['Track pronoun references', 'A pronoun such as il, elle, cela or celui-ci points back to an idea or noun. Locate its antecedent before interpreting a claim.', 'Le projet a changé. Cela a surpris les habitants.', 'In the example, what does cela refer to?', 'The project changing', 'The residents', 'A road'],
    ['Distinguish fact and interpretation', 'A date or number can be checked; words such as remarquable, inquiétant or injuste express evaluation or interpretation.', 'Le rapport compte 40 pages. L’analyse est inquiétante.', 'Which phrase is clearly an evaluation?', 'L’analyse est inquiétante.', 'Le rapport compte 40 pages.', 'Le texte est publié lundi.'],
    ['Understand attribution', 'Selon, d’après and affirme que attribute information to a source. Attribution is not identical to independent confirmation.', 'Selon les chercheurs, les résultats sont préliminaires.', 'What does selon les chercheurs tell you?', 'Who the information is attributed to', 'That every claim is proven', 'When the study began'],
    ['Notice cautious language', 'Semble, pourrait and il est possible que signal uncertainty or cautious interpretation, rather than certainty.', 'Cette approche pourrait améliorer l’accès.', 'Which word makes the claim cautious?', 'pourrait', 'garantit', 'prouve'],
    ['Interpret a rhetorical question', 'A rhetorical question invites reflection or emphasises a position; it may not expect a literal answer.', 'Qui pourrait refuser une telle occasion ?', 'What may a rhetorical question do?', 'Emphasise a point', 'Provide a verified statistic', 'Define a technical word'],
    ['Recognise concession markers', 'Certes, bien sûr and il est vrai que can acknowledge a point before introducing a counterargument.', 'Certes, le coût est élevé ; néanmoins, les bénéfices sont durables.', 'What role does certes play?', 'It concedes a point', 'It introduces a date', 'It denies the cost'],
    ['Read an argument structure', 'A developed argument may introduce a claim, evidence, an objection and a response. Map those moves before deciding whether it persuades you.', 'D’abord une thèse, ensuite un exemple, enfin une limite.', 'What can an outline help you see?', 'How the argument is organised', 'The author’s accent', 'The text’s font'],
    ['Infer meaning from context', 'Use neighbouring words, examples and sentence function to infer an unfamiliar word. Confirm the guess before relying on it.', 'Le sentier est escarpé : il monte fortement.', 'Which clue helps infer escarpé?', 'The explanation that it rises steeply', 'The article length', 'The writer’s name'],
    ['Summarise without distortion', 'A summary keeps the central claim and essential evidence while omitting minor examples and personal reactions.', 'En bref, le texte défend le transport collectif, tout en reconnaissant son coût.', 'What belongs in a faithful summary?', 'The main claim and key qualification', 'Every personal opinion', 'An unrelated example'],
    ['Compare two viewpoints', 'Name what sources agree on and where their reasoning differs. Check their dates, evidence and intended audiences.', 'Les deux textes soutiennent le projet, mais pour des raisons différentes.', 'What is a useful comparison?', 'Compare both shared points and differences', 'Choose the longer article', 'Assume one source is always right'],
    ['Review: evaluate nuance', 'Before judging an argument, identify its claim, evidence, attribution, uncertainty and qualification. Then decide whether its conclusion follows.', 'Le chiffre est confirmé ; toutefois, son interprétation reste débattue.', 'Which detail signals a qualification?', 'toutefois', 'confirmé', 'chiffre'],
  ],
  idioms: [
    ['Literal or figurative?', 'An idiom’s intended meaning may not equal the literal meaning of its words. Use the situation and nearby clues.', 'Il en fait tout un fromage : il exagère un petit problème.', 'What does an idiom require you to consider?', 'Context and figurative meaning', 'Only literal translation', 'Word order alone'],
    ['Faire tout un fromage', 'Faire tout un fromage de quelque chose means to make a big fuss about it. It is informal and figurative.', 'Ce n’est qu’un retard ; n’en fais pas tout un fromage !', 'What does faire tout un fromage mean?', 'Make a big fuss', 'Prepare a meal', 'Buy cheese'],
    ['Avoir le cafard', 'Avoir le cafard means to feel down or gloomy. The phrase is informal; it does not describe an insect.', 'Depuis son départ, elle a un peu le cafard.', 'How does someone who a le cafard feel?', 'A little sad or gloomy', 'Very hungry', 'Extremely hurried'],
    ['Donner sa langue au chat', 'Donner sa langue au chat means to give up guessing or admit you do not know an answer.', 'Je ne trouve pas la réponse ; je donne ma langue au chat.', 'When might you use this idiom?', 'When giving up on a guess', 'When feeding a pet', 'When asking for directions'],
    ['Poser un lapin', 'Poser un lapin à quelqu’un means not to show up for an arranged meeting, often without warning.', 'Il devait venir à 19 h, mais il m’a posé un lapin.', 'What happened in the example?', 'The person did not show up', 'A rabbit escaped', 'The meeting moved online'],
    ['Avoir la pêche', 'Avoir la pêche means to feel energetic and in good spirits. The meaning is positive and informal.', 'Après ses vacances, il a la pêche.', 'How does he feel?', 'Energetic', 'Confused', 'Annoyed'],
    ['Coup de foudre', 'Un coup de foudre can mean love at first sight. The same words also name a lightning strike in a literal weather context.', 'Ils ont eu un coup de foudre en se rencontrant.', 'In a romance story, what does coup de foudre suggest?', 'Love at first sight', 'A thunderstorm only', 'A broken promise'],
    ['Avoir un poil dans la main', 'Avoir un poil dans la main jokingly describes someone as very lazy. It is informal and can sound critical.', 'Il ne veut jamais aider : il a un poil dans la main.', 'What trait does the idiom describe?', 'Laziness', 'Generosity', 'Patience'],
    ['Tomber dans les pommes', 'Tomber dans les pommes means to faint. The phrase is informal; it does not refer to falling fruit.', 'Elle a eu trop chaud et elle est tombée dans les pommes.', 'What happened to her?', 'She fainted', 'She ate an apple', 'She tripped on a step'],
    ['Avoir la tête dans les nuages', 'Avoir la tête dans les nuages means to be distracted or dreamy, not physically among clouds.', 'Il oublie tout aujourd’hui : il a la tête dans les nuages.', 'What does the phrase suggest?', 'Being absent-minded', 'Being outdoors', 'Being angry'],
    ['Mettre son grain de sel', 'Mettre son grain de sel means to give an unsolicited opinion or interfere in a discussion.', 'Elle met toujours son grain de sel dans nos décisions.', 'What is the person doing?', 'Intervening with an opinion', 'Cooking a meal', 'Staying silent'],
    ['Avoir un cœur d’artichaut', 'Avoir un cœur d’artichaut describes someone who falls in love easily or often. It is figurative.', 'Il tombe vite amoureux : il a un cœur d’artichaut.', 'What does the expression describe?', 'Falling in love easily', 'Being a gardener', 'Being stubborn'],
    ['Être au bout du rouleau', 'Être au bout du rouleau means to be exhausted or at the end of one’s resources.', 'Après cette semaine chargée, je suis au bout du rouleau.', 'How does the speaker feel?', 'Exhausted', 'Excited', 'Lost in a shop'],
    ['Passer du coq à l’âne', 'Passer du coq à l’âne means to jump abruptly from one topic to another.', 'Il parle du travail, puis du cinéma : il passe du coq à l’âne.', 'What happens in the conversation?', 'The topic changes abruptly', 'The speaker repeats one idea', 'Someone leaves the room'],
    ['Prendre la mouche', 'Prendre la mouche means to take offence or become annoyed quickly.', 'Ne prends pas la mouche, c’était une plaisanterie.', 'What is the speaker asking someone not to do?', 'Take offence', 'Catch an insect', 'Change the subject'],
    ['Review: infer from context', 'Idioms vary in tone and use. Identify the situation, relationship and likely figurative meaning before using one yourself.', 'Il n’est pas venu au rendez-vous : il m’a posé un lapin.', 'Which expression means “to stand someone up”?', 'Poser un lapin', 'Avoir la pêche', 'Donner sa langue au chat'],
  ],
  'notice-reading': [
    ['Scan for the date', 'Dates may be written with a day, month and year. Check which event or change each date refers to.', 'Réouverture le 12 septembre.', 'When does the place reopen?', 'On 12 September', 'On 12 October', 'Every Saturday'],
    ['Find opening hours', 'Horaires d’ouverture lists when a place is open. Note days as well as times, including any midday closure.', 'Ouvert du mardi au samedi, de 9 h à 17 h.', 'Which days is the place open?', 'Tuesday to Saturday', 'Every day', 'Monday only'],
    ['Understand a closure notice', 'Fermé means closed. A notice may specify dates or recurring days; do not assume the closure lasts longer than stated.', 'La piscine sera fermée lundi.', 'When is the pool closed?', 'On Monday', 'On Tuesday', 'All week'],
    ['Read an instruction', 'Veuillez introduces a polite or formal instruction. Identify the verb that tells readers what action to take.', 'Veuillez présenter votre billet à l’entrée.', 'What should visitors present?', 'Their ticket', 'A photograph', 'A receipt'],
    ['Find the location', 'Look for address cues such as rue, avenue, étage, salle and entrée. Distinguish the venue from the room inside it.', 'Atelier en salle 204, au deuxième étage.', 'Where is the workshop?', 'Room 204 on the second floor', 'At the main entrance', 'On the first floor'],
    ['Check a price', 'Look for euros, par personne, gratuit and à partir de. Check whether a listed price applies to each person or the whole group.', 'Visite guidée : 8 € par personne.', 'How much is one person’s guided visit?', '8 euros', '8 euros for the whole year', 'Admission is free'],
    ['Identify who can attend', 'Eligibility may be limited by age, membership or reservation. Read the complete condition, not only the headline.', 'Activité réservée aux enfants de 8 à 12 ans.', 'Who is this activity for?', 'Children aged 8 to 12', 'All adults', 'Children under 3'],
    ['Understand a reservation rule', 'Il faut réserver means booking is required; réservation conseillée recommends it but may not make it compulsory.', 'Réservation obligatoire par téléphone.', 'Is a reservation required?', 'Yes, and it is made by phone', 'No, walk-ins only', 'Only on weekdays'],
    ['Read transport changes', 'A disruption notice may state a line, stop and replacement route. Match each instruction to the correct service.', 'La ligne 4 est interrompue ; un bus de remplacement circule.', 'What replaces the interrupted line?', 'A replacement bus', 'A ferry', 'No service is available'],
    ['Follow a safety notice', 'A safety instruction explains a required action or restricted area. Pay attention to imperatives and negative wording.', 'Ne pas franchir cette barrière.', 'What does the notice prohibit?', 'Crossing the barrier', 'Waiting nearby', 'Reading the sign'],
    ['Understand a public announcement', 'Announcements often give a reason followed by an action. Find both, then identify who needs to act.', 'En raison des travaux, veuillez utiliser l’entrée nord.', 'Which entrance should visitors use?', 'The north entrance', 'The east entrance', 'The staff entrance'],
    ['Find event details', 'Separate the event name, date, time, place and registration method before making a plan.', 'Concert vendredi à 20 h, parc central. Entrée libre.', 'What time does the concert begin?', '20:00', '18:00', 'On Saturday morning'],
    ['Interpret a change notice', 'A change notice may distinguish the old schedule from the new schedule. Look for désormais, à compter de and jusqu’au.', 'Désormais, le guichet ferme à 16 h.', 'What does désormais signal?', 'A change now in effect', 'A past closure', 'A future location'],
    ['Read a short email', 'In a brief service email, identify the purpose and the action requested. Salutations are not usually the key detail.', 'Votre rendez-vous est déplacé au jeudi 14 h. Merci de confirmer.', 'What should the reader do?', 'Confirm the new appointment', 'Arrive on Wednesday', 'Cancel the service'],
    ['Choose evidence for an answer', 'Select only details explicitly stated. Avoid adding assumptions based on general knowledge or what seems likely.', 'Le musée est gratuit le premier dimanche du mois.', 'When is admission free?', 'On the first Sunday of each month', 'Every Sunday', 'On the first day of every month'],
    ['Review: read for essentials', 'For a notice, find purpose, who it concerns, date, place, time and required action. Recheck the exact wording before answering.', 'Déviation : arrêt provisoire devant la mairie jusqu’au 6 juin.', 'Where is the temporary stop?', 'In front of the town hall', 'Inside the station', 'Behind the library'],
  ],
  'news-history': [
    ['Read a headline critically', 'Headlines compress events and may use striking wording. Compare the headline with the article’s details before treating its framing as a neutral summary.', 'Headline: Un tournant historique ? Article: les négociations continuent.', 'What should you do with a striking headline?', 'Compare it with the article and source', 'Treat every word as a confirmed fact', 'Ignore the publication date'],
    ['Check source and date', 'Publication date and source type matter: an old report, a live update and an opinion column answer different questions.', 'Chronique d’opinion, publiée le 4 mai.', 'Which detail tells you this is commentary?', 'Chronique d’opinion', '4 mai', 'The word publiée'],
    ['Attribute a reported claim', 'Selon, affirme and rapporte identify who is making a statement. Attribution is not proof that the claim is independently confirmed.', 'Selon le ministère, les discussions reprendront mardi.', 'Who says discussions will resume?', 'The ministry', 'The newspaper’s readers', 'The opposition'],
    ['Spot uncertainty in reporting', 'The conditional may mark information as reported or not yet confirmed. Check the source’s wording and do not rewrite uncertainty as certainty.', 'Le ministre pourrait annoncer une mesure demain.', 'What does pourrait communicate?', 'Possibility or uncertainty', 'A completed past action', 'A guaranteed announcement'],
    ['Distinguish fact from opinion', 'A verifiable date differs from an evaluative description. Identify which statements can be checked and which express judgement.', 'Le vote a eu lieu mardi. La décision est courageuse.', 'Which sentence is an opinion?', 'La décision est courageuse.', 'Le vote a eu lieu mardi.', 'Le texte indique mardi.'],
    ['Read a quotation in context', 'A quotation represents a speaker’s words. Read surrounding sentences to see what question it answers and whether it is challenged or supported.', 'La chercheuse déclare : « Les résultats restent préliminaires. »', 'Who is presented as speaking?', 'The researcher', 'The newspaper editor', 'The reader'],
    ['Build a timeline', 'Use dates and sequence markers to place events in order. Separate what happened from later explanations of why it happened.', 'En 1960, l’indépendance est proclamée. Quelques années plus tard, une réforme suit.', 'Which event comes first?', 'The independence declaration', 'The later reform', 'Both occur simultaneously'],
    ['Explain historical context', 'Context includes the period, institutions and social conditions surrounding an event. Avoid explaining a complex event with a single cause.', 'À cette époque, la région connaît plusieurs changements politiques.', 'Why add context to a timeline?', 'To understand conditions around an event', 'To replace the evidence', 'To simplify every cause to one'],
    ['Use cause and consequence carefully', 'Because an event follows another, it does not automatically prove that the first caused the second. Use evidence and cautious phrasing.', 'Après la réforme, la participation augmente ; le lien reste à étudier.', 'What does the example avoid claiming?', 'That sequence alone proves causation', 'That participation changed', 'That there was a reform'],
    ['Compare two sources', 'Compare publication dates, source roles, evidence and what each leaves out. Two sources can report the same event with different emphasis.', 'Un reportage décrit les faits ; un éditorial défend une interprétation.', 'What is a key difference between these genres?', 'Reporting versus argument/opinion', 'One has a date and one does not', 'One is always reliable'],
    ['Summarise an international issue', 'A concise summary names the issue, key actors and reported development, while distinguishing claims from confirmed details.', 'Le texte présente les négociations et les positions des deux délégations.', 'What is useful in a neutral summary?', 'Name the issue and attribute positions', 'Add an unsupported motive', 'Choose a side before reading'],
    ['Discuss a viewpoint respectfully', 'Use à mon avis and je comprends ce point de vue to frame a position. Discuss claims and decisions rather than stereotyping populations.', 'Je comprends cette préoccupation ; toutefois, les avis dans la région sont variés.', 'What does this wording avoid?', 'Treating a population as having one view', 'Acknowledging a concern', 'Using a contrast connector'],
    ['Explain a policy proposal', 'Distinguish an announced policy, a proposal and an outcome. Use prévoit, propose and a été mis en place precisely.', 'Le projet propose une aide ; la mesure n’est pas encore appliquée.', 'Has the proposed measure been implemented?', 'No, it is still a proposal', 'Yes, it has ended', 'The text does not mention a proposal'],
    ['Read maps, numbers and dates', 'Check the unit, geographical area and time period behind a statistic. A percentage without its denominator can mislead.', 'La participation augmente de 5 % dans trois régions.', 'What information helps interpret the 5 % figure?', 'Its measure, area and time context', 'The article font', 'The headline length'],
    ['Write an evidence-based paragraph', 'A clear paragraph makes a claim, gives attributed evidence, explains how it supports the claim and notes an important limit.', 'D’après le rapport… Cela suggère… Toutefois, ces données couvrent…', 'What should follow evidence in an argument?', 'An explanation of how it supports the claim', 'An unrelated opinion', 'A new headline'],
    ['Review: media and history', 'A careful reader checks source, date, attribution, evidence, chronology, causation and uncertainty before drawing a conclusion.', 'Selon deux sources, le vote a eu lieu ; ses effets restent débattus.', 'Which part remains uncertain in the example?', 'The effects of the vote', 'Whether the sources mention a vote', 'The language of the sources'],
  ],
  'francophone-culture': [
    ['Explore francophone diversity', 'French is used across varied communities, countries and settings. Francophone does not mean one shared identity or a single cultural experience.', 'Le français coexiste avec plusieurs langues au Sénégal.', 'What does francophone tell you by itself?', 'A connection to French, not one uniform identity', 'That everyone shares one culture', 'That only France is involved'],
    ['Locate a work and its context', 'Learn who made a work and when and where it appeared. Context helps interpretation but does not reduce a work to its place of origin.', 'Ce film a été réalisé à Abidjan en 2022.', 'Which details give basic context?', 'Creator, place and date', 'Only its runtime', 'The audience’s favourite scene'],
    ['Identify author and narrator', 'The author creates a work; the narrator is the voice telling its story. They may be different, especially in fiction.', 'L’autrice invente une narratrice qui raconte son enfance.', 'Who tells the story in this example?', 'The narrator', 'The publisher', 'The reader'],
    ['Describe a setting', 'Use se déroule à… and à l’époque de… to locate a story in place and time.', 'Le roman se déroule à Port-au-Prince au début du XXe siècle.', 'Where does the story take place?', 'Port-au-Prince', 'Paris', 'Dakar'],
    ['Follow characters and point of view', 'Ask whose perspective shapes a scene. A first-person account offers one viewpoint, not automatic access to every character’s thoughts.', 'Je découvre la ville avec les yeux de la narratrice.', 'Whose perspective is foregrounded?', 'The narrator’s', 'Every character’s equally', 'The author’s editor'],
    ['Talk about themes', 'A theme is a recurring idea such as belonging, memory or migration. Support your interpretation with a scene or phrase.', 'La mémoire est un thème important du récit.', 'What makes an interpretation stronger?', 'Connect the theme to a detail in the work', 'List unrelated adjectives', 'Assume the author’s intention'],
    ['Read a poem closely', 'Notice image, sound, repetition and line breaks. A poetic image may suggest meaning beyond its literal objects.', 'La mer revient comme un refrain.', 'Which feature should you notice in a poem?', 'Image and repetition', 'Only the page number', 'The author’s clothing'],
    ['Discuss music and lyrics', 'Describe le rythme, les paroles and the mood. Lyrics are one perspective in a song and should be interpreted in their artistic context.', 'Les paroles évoquent l’exil ; le rythme reste entraînant.', 'What contrast appears in this description?', 'Serious subject and lively rhythm', 'Two publication dates', 'A story setting'],
    ['Describe film and documentary', 'Distinguish fiction, documentary and other formats. A documentary also makes choices about framing, selection and narration.', 'Ce documentaire suit plusieurs familles pendant un an.', 'What does the film follow?', 'Several families for a year', 'A fictional detective', 'A single concert'],
    ['Compare cultural works', 'Compare specific works and features rather than ranking entire cultures. Point to a theme, technique or viewpoint in each example.', 'Les deux films parlent de migration, mais adoptent des points de vue différents.', 'What is being compared?', 'The viewpoints of two films', 'All films in two countries', 'Two actors’ salaries'],
    ['Recognise register and voice', 'Formal, familiar and poetic language create different effects. Notice vocabulary and sentence style before describing a speaker’s voice.', 'La lettre emploie un registre formel.', 'What does registre describe?', 'Language style or level of formality', 'The work’s length', 'A character’s address'],
    ['Talk about performance', 'Describe an exhibition or performance with verbs such as représenter, interpréter and mettre en scène.', 'La troupe met en scène une pièce contemporaine.', 'What does mettre en scène mean here?', 'Stage or present a play', 'Translate a poem', 'Close a gallery'],
    ['Learn through proverbs', 'A proverb expresses a familiar lesson, but its relevance depends on context. Ask who uses it and what situation it comments on.', 'Le proverbe résume une expérience partagée.', 'How should a proverb be interpreted?', 'In its particular context', 'As a universal rule', 'Only word for word'],
    ['Ask open cultural questions', 'Use qu’est-ce qui vous a marqué ? and comment cette œuvre a-t-elle été reçue ? to invite explanation without presuming an answer.', 'Qu’est-ce qui vous a marqué dans ce récit ?', 'What kind of answer does an open question invite?', 'A personal explanation', 'Only yes or no', 'A fixed translation'],
    ['Write a cultural review', 'A useful review briefly identifies the work, describes a feature, gives a supported reaction and names its intended audience when appropriate.', 'J’ai apprécié le récit, notamment son point de vue intime.', 'What supports the reviewer’s preference?', 'A specific feature of the work', 'A broad stereotype', 'An unrelated plot'],
    ['Review: culture and perspective', 'Describe the work, identify whose voice is heard, add context and avoid generalising from one story to an entire community.', 'Cette œuvre présente une expérience singulière, pas toutes les expériences.', 'What is the key caution?', 'One work cannot represent everyone', 'Context is never relevant', 'All interpretation is impossible'],
  ],
  'human-rights': [
    ['Name core principles', 'Useful terms include dignité, égalité, liberté, sécurité and protection. Define a principle before using it in an argument.', 'La dignité et l’égalité sont au cœur du débat.', 'Which word means “dignity”?', 'dignité', 'liberté', 'sécurité'],
    ['Distinguish a right and a duty', 'A right is an entitlement or protection; a duty is an obligation. Explain which person or institution has each role.', 'Le droit à l’éducation ; le devoir de respecter autrui.', 'Which phrase names a duty?', 'le devoir de respecter autrui', 'le droit à l’éducation', 'la liberté de réunion'],
    ['Talk about equality', 'Égalité means equality; équité often refers to fairness that accounts for different circumstances. They are related but not identical concepts.', 'L’équité peut demander des mesures adaptées.', 'Which word often refers to fairness that accounts for circumstances?', 'équité', 'égalité', 'liberté'],
    ['Describe discrimination carefully', 'Discrimination refers to unequal treatment connected to a protected or personal characteristic. Describe the reported act and evidence without making unsupported legal conclusions.', 'Le rapport décrit un traitement différent lié à l’origine.', 'What should a careful description focus on?', 'The reported treatment and supporting evidence', 'A guessed motive', 'A legal verdict without facts'],
    ['Discuss accessibility', 'Accessibilité concerns whether spaces, services and information can be used by people with different needs.', 'Le bâtiment prévoit une rampe et des informations en braille.', 'What is the example improving?', 'Access to a building and information', 'Ticket prices only', 'Opening hours only'],
    ['Talk about freedom of expression', 'La liberté d’expression concerns expressing and receiving ideas. A discussion can examine scope, responsibilities and context without reducing it to unlimited permission.', 'Le débat porte sur la liberté d’expression et ses limites.', 'What does the example say is being discussed?', 'Expression and its limits', 'Only freedom of movement', 'A school timetable'],
    ['Describe privacy', 'La vie privée is private life; les données personnelles are personal data. Explain what information is collected and how it is used.', 'Le service collecte des données personnelles.', 'Which phrase means “personal data”?', 'données personnelles', 'vie publique', 'liberté de réunion'],
    ['Explain protection and safety', 'Use protéger contre… to describe protection from a risk. Name the risk and who or what is meant to provide protection.', 'La règle protège les enfants contre certains dangers.', 'Who is described as protected?', 'Children', 'The rule', 'The danger'],
    ['Discuss participation', 'Participation includes the ability to contribute to decisions that affect a person or community. Use prendre part à and être consulté.', 'Les habitants souhaitent prendre part à la décision.', 'What do residents want?', 'To take part in the decision', 'To end the discussion', 'To move the meeting'],
    ['Talk about education rights', 'Discuss access, inclusion and safety in education. Separate the principle from specific policy proposals and measured outcomes.', 'Chaque élève doit pouvoir apprendre dans un cadre sûr.', 'What does the sentence emphasise?', 'A safe learning environment for each pupil', 'One teaching method only', 'A guaranteed exam result'],
    ['Discuss children’s rights', 'Use l’intérêt supérieur de l’enfant when discussing decisions affecting children. Explain whose interests are considered and what evidence informs the decision.', 'La décision doit tenir compte de l’intérêt de l’enfant.', 'Whose interests should the decision consider?', 'The child’s', 'Only the institution’s', 'Only the adults’ convenience'],
    ['Explain a complaint process', 'A complaint describes an issue and asks for review or remedy. State what happened, when, the impact and the response requested.', 'Je souhaite signaler un problème survenu le 12 juin.', 'What is a useful first step in a clear complaint?', 'Describe the issue and when it occurred', 'Add an unverified accusation', 'Leave out the requested action'],
    ['Distinguish evidence and allegation', 'An allegation is a claim that needs investigation; evidence may support, qualify or challenge it. Attribute claims accurately.', 'La plainte affirme… Le document joint indique…', 'What does accurate attribution help you do?', 'Separate a claim from supporting information', 'Treat every claim as proven', 'Avoid reading the evidence'],
    ['Propose a practical measure', 'Use une mesure possible serait… to present a proposal rather than a settled fact. State who could act and what change is intended.', 'Une mesure possible serait de rendre le formulaire accessible.', 'Is this phrasing a fact or a proposal?', 'A proposal', 'A completed action', 'A historical date'],
    ['Disagree respectfully', 'Acknowledge a concern, then explain your position with evidence. Phrases such as je comprends, toutefois and selon les informations keep discussion constructive.', 'Je comprends cette inquiétude ; toutefois, les données montrent…', 'Which word introduces contrast?', 'toutefois', 'selon', 'comprends'],
    ['Review: rights-based argument', 'A careful argument defines the principle, identifies who is affected, cites evidence, explains a possible response and recognises uncertainty.', 'Le principe est l’égalité ; le rapport décrit un obstacle précis.', 'What should come after naming a principle?', 'Evidence about its application', 'An unrelated slogan', 'A broad unsupported claim'],
  ],
  'gastronomy-fashion': [
    ['Read a menu', 'Menu sections may include entrées, plats, desserts and boissons. In France, entrée often means a starter, not the English word “entry”.', 'Entrée : soupe du jour. Plat : poisson grillé.', 'What is the soupe du jour in this menu?', 'A starter', 'A dessert', 'A drink'],
    ['Order with je voudrais', 'Je voudrais is a polite way to order or request something. Add the item and s’il vous plaît.', 'Je voudrais une soupe, s’il vous plaît.', 'Which phrase is a polite request?', 'Je voudrais une soupe.', 'Je suis une soupe.', 'Je fais une soupe.'],
    ['Ask about ingredients', 'Ask Est-ce qu’il y a…? to check an ingredient. For allergies, state the allergy clearly and confirm with staff.', 'Est-ce qu’il y a des arachides dans ce plat ?', 'What is the speaker checking?', 'Whether the dish contains peanuts', 'Whether it is hot', 'Whether it is available tomorrow'],
    ['Describe flavour and texture', 'Adjectives such as sucré, salé, amer, doux and croustillant help describe food. Match adjective agreement to the noun.', 'La soupe est salée ; les légumes sont croquants.', 'Which word describes something salty?', 'salé', 'sucré', 'doux'],
    ['Discuss portions and quantities', 'Use un peu de, beaucoup de and une portion de to discuss amounts. With de after quantity, the article often disappears.', 'Je voudrais un peu de fromage.', 'Complete: beaucoup ___ légumes.', 'de', 'des', 'du'],
    ['Ask for a recommendation', 'Qu’est-ce que vous recommandez ? asks for a recommendation politely. You can mention preferences or dietary needs.', 'Qu’est-ce que vous recommandez sans viande ?', 'What is being requested?', 'A meat-free recommendation', 'The bill', 'A table outside'],
    ['Pay and ask for the bill', 'L’addition is the bill. Ask politely with l’addition, s’il vous plaît; check whether payment methods are accepted if needed.', 'L’addition, s’il vous plaît. Peut-on payer par carte ?', 'What does l’addition mean?', 'The bill', 'The menu', 'The kitchen'],
    ['Describe a recipe', 'A recipe uses ingredients and ordered steps. Imperatives such as ajoutez and mélangez give instructions politely to a group.', 'Ajoutez les tomates, puis mélangez doucement.', 'What does ajoutez tell you to do?', 'Add', 'Remove', 'Serve'],
    ['Ask for a size', 'Use Vous l’avez en taille…? to ask for a garment in a size. Sizes may be shown with numbers or letter labels.', 'Vous l’avez en taille 40 ?', 'What is the shopper asking about?', 'Availability in size 40', 'The price of size 40', 'A different colour'],
    ['Talk about colours', 'Colour adjectives generally agree with the noun: un pantalon noir, une robe noire. Some colour names based on nouns are invariable.', 'Une veste bleue et un pantalon bleu.', 'Which adjective matches une veste?', 'bleue', 'bleu', 'bleus'],
    ['Try on clothes', 'Essayer means “to try on”. Ask Où sont les cabines ? or Je peux l’essayer ? before using a fitting room.', 'Est-ce que je peux essayer cette veste ?', 'What does essayer mean here?', 'Try on', 'Pay for', 'Return'],
    ['Describe fit and comfort', 'Use trop grand, trop petit, bien ajusté and confortable to describe fit. State the garment so your meaning is clear.', 'Ces chaussures sont trop petites.', 'What is the issue with the shoes?', 'They are too small', 'They are too expensive', 'They are too warm'],
    ['Express a style preference', 'Explain a preference with je préfère… parce que… and a concrete reason such as colour, comfort or occasion.', 'Je préfère cette chemise parce que la couleur est discrète.', 'Why does the speaker prefer the shirt?', 'The colour is subtle', 'It is a different size', 'It is on sale'],
    ['Compare products', 'Use plus… que, moins… que and aussi… que to compare price, material, comfort or appearance.', 'Cette veste est moins chère que l’autre.', 'Which item costs less?', 'Cette veste', 'L’autre veste', 'Both are free'],
    ['Talk about materials and care', 'Materials include coton, laine and cuir. Care labels may use instructions such as laver à froid and ne pas sécher en machine.', 'Ce pull est en laine ; lavez-le à froid.', 'How should the sweater be washed?', 'In cold water', 'At a high temperature', 'Only by hand with bleach'],
    ['Review: shop and dine', 'A confident interaction includes a greeting, clear request, relevant question, confirmation and thanks. Clarify ingredients or sizes when they matter.', 'Je voudrais ce plat sans noix. · Vous l’avez en taille moyenne ?', 'Which question asks about size?', 'Vous l’avez en taille moyenne ?', 'Est-ce qu’il y a des noix ?', 'Qu’est-ce que vous recommandez ?'],
  ],
  'science-environment': [
    ['Ask a scientific question', 'A research question identifies what is being investigated. A clear question names the population, condition or outcome when relevant.', 'Cette étude examine l’effet de la lumière sur les plantes.', 'What relationship is being examined?', 'Light and plant growth', 'Water and soil price', 'Wind and transport'],
    ['Describe an experiment', 'An experiment compares conditions and records observations. Identify what changed and what was measured.', 'On compare deux températures et on mesure la croissance.', 'What is measured?', 'Growth', 'The experiment’s title', 'The researchers’ ages'],
    ['Report an observation', 'An observation describes what was recorded; an interpretation explains what it may mean. Keep them distinct.', 'Observation : la température a augmenté de 2 °C.', 'Is the sentence an observation or interpretation?', 'Observation', 'A policy proposal', 'A personal preference'],
    ['Explain a hypothesis', 'Une hypothèse is a testable proposed explanation, not a confirmed result. Use si… alors… to state a prediction.', 'Hypothèse : si la lumière augmente, la croissance changera.', 'Is the hypothesis already proven?', 'No, it is a testable proposal', 'Yes, it is a law', 'It is a measurement'],
    ['Describe data and units', 'Include units and context with numbers: degrés, litres, kilomètres or pour cent. Check what the values measure.', 'La température atteint 18 °C.', 'What does °C measure?', 'Temperature', 'Distance', 'Mass'],
    ['Interpret a graph', 'Read title, axes, units, time range and legend before describing a graph. A rising line means an increase in the measured quantity.', 'Le graphique montre les émissions par année.', 'What should you check first in a graph?', 'Title, axes and units', 'Only the colour', 'The page number'],
    ['Discuss limits in a study', 'Sample size, duration and study design limit what can be concluded. A small or short study may suggest a pattern without proving a general rule.', 'L’étude porte sur 20 personnes pendant un mois.', 'Which limitation is stated?', 'The sample and duration are limited', 'The result is a global law', 'The study lasted ten years'],
    ['Use cautious scientific language', 'Suggérer, sembler and pourrait express qualified findings. Match the strength of the wording to the evidence.', 'Les résultats suggèrent une amélioration possible.', 'Which word signals a cautious inference?', 'suggèrent', 'garantissent', 'interdisent'],
    ['Explain cause and effect', 'Parce que introduces a cause; donc introduces a consequence. A relationship in data needs evidence before it is called causal.', 'Il pleut beaucoup, donc le niveau du fleuve monte.', 'Which word introduces the consequence?', 'donc', 'parce que', 'même si'],
    ['Describe climate and weather', 'Weather refers to short-term conditions; climate describes patterns over longer periods. Avoid using one unusual day as evidence of a climate trend.', 'La météo change aujourd’hui ; le climat s’étudie sur une longue période.', 'Which is studied over a long period?', 'Climate', 'Today’s weather only', 'A single forecast'],
    ['Talk about biodiversity', 'La biodiversité describes variety among living organisms and ecosystems. Discuss specific habitats or species rather than vague claims.', 'La zone humide abrite plusieurs espèces d’oiseaux.', 'What is reported in the example?', 'A wetland habitat supports bird species', 'A lab invented a new material', 'A city changed its bus schedule'],
    ['Discuss energy sources', 'Renewable sources include solar, wind and hydroelectric power. Compare reliability, storage, cost and environmental effects in context.', 'L’énergie solaire dépend de l’ensoleillement et du stockage.', 'What factor does solar production depend on?', 'Sunlight and storage', 'Only river depth', 'The number of roads'],
    ['Explain waste and recycling', 'Reduce, reuse and recycle describe different actions. Recycling does not remove the need to reduce unnecessary material use.', 'Réduire les emballages évite certains déchets à la source.', 'Which action prevents waste at its source?', 'Reducing packaging', 'Sorting more bins after purchase', 'Sending waste farther away'],
    ['Describe an innovation', 'An innovation is designed for a purpose and has trade-offs. Explain its intended benefit and the conditions needed for it to work.', 'Le capteur mesure la qualité de l’air en temps réel.', 'What is the sensor designed to measure?', 'Air quality', 'Water pressure', 'Soil temperature'],
    ['Compare environmental choices', 'Compare alternatives with a shared measure, such as emissions per passenger or energy use per kilometre. State the assumptions.', 'Le train émet moins par passager sur ce trajet.', 'What makes this comparison clearer?', 'A shared measure per passenger', 'A vague claim of being greener', 'Comparing unrelated distances'],
    ['Review: evidence and action', 'A strong science discussion states the question, evidence, limits and possible action. Distinguish findings from recommendations.', 'Les données suggèrent une baisse ; une étude plus longue serait utile.', 'What is recommended?', 'A longer study', 'End all measurements', 'Ignore the data'],
  ],
  'daily-life': [
    ['Tell the time', 'Use il est + hour for clock time. Use à + time to say when an event happens.', 'Il est huit heures. Le rendez-vous est à huit heures.', 'How do you say “It is eight o’clock”?', 'Il est huit heures.', 'C’est huit heure.', 'Il a huit heures.'],
    ['Name days and dates', 'Days of the week are generally lowercase in French. Use lundi prochain or le 12 mai to specify a date.', 'Le rendez-vous est jeudi 12 mai.', 'Which day is named?', 'Thursday', 'Tuesday', 'Saturday'],
    ['Describe your home', 'Use il y a to say what exists in a place. Rooms and furniture vocabulary can help explain what you need.', 'Dans l’appartement, il y a deux chambres.', 'How many bedrooms are there?', 'Two', 'One', 'Three'],
    ['Ask about rent and services', 'Check the monthly cost, what is included and any required documents. Ask combien and est-ce que… politely.', 'Le chauffage est-il compris dans le loyer ?', 'What is the speaker checking?', 'Whether heating is included in rent', 'Where the heater is', 'When the rent is due'],
    ['Shop for groceries', 'Ask for quantities with un kilo de, une bouteille de and une tranche de. Use s’il vous plaît and confirm the amount.', 'Je voudrais un kilo de pommes.', 'What quantity of apples is requested?', 'One kilogram', 'One bottle', 'One slice'],
    ['Use public transport', 'Read the destination, line, direction and stop name together. Un aller-retour is a return ticket; un aller simple is one way.', 'Un aller-retour pour Lyon, s’il vous plaît.', 'What ticket does the speaker request?', 'A return ticket', 'A one-way ticket', 'A monthly pass'],
    ['Ask for directions', 'Où se trouve…? asks where something is. Follow directions with tout droit, à gauche and à droite, and confirm the destination.', 'La pharmacie est à droite, après le feu.', 'Where is the pharmacy?', 'To the right, after the traffic light', 'To the left, before the station', 'Across from the airport'],
    ['Make a phone call', 'Introduce yourself, state why you are calling and ask for the right person or service. Spell names slowly if needed.', 'Bonjour, j’appelle au sujet de mon rendez-vous.', 'Why is the person calling?', 'About an appointment', 'To order dinner', 'To ask for a bus ticket'],
    ['Book an appointment', 'Ask for availability with avez-vous un créneau…? and repeat the agreed day and time to confirm.', 'Auriez-vous un créneau mardi matin ?', 'What is being requested?', 'An appointment slot Tuesday morning', 'A copy of a document', 'A later bus'],
    ['Change or cancel a booking', 'Je voudrais déplacer… means “I would like to reschedule…”. State the original booking and propose an alternative.', 'Je dois déplacer mon rendez-vous à vendredi.', 'What does the speaker want?', 'To reschedule the appointment', 'To confirm the original time', 'To ask for a receipt'],
    ['Describe a health concern', 'State a symptom clearly and when it began. For urgent or serious symptoms, contact an appropriate health professional or emergency service.', 'J’ai mal à la tête depuis hier.', 'When did the headache begin?', 'Yesterday', 'A week ago', 'This morning'],
    ['Ask for help in a service interaction', 'Could you repeat or slow down: Pourriez-vous répéter plus lentement ? Asking for clarification is a useful communication strategy.', 'Pardon, pourriez-vous répéter ?', 'What is the request?', 'Repeat the information', 'Cancel the service', 'Close the office'],
    ['Understand bills and payment', 'Check the total, due date and payment method. Une facture is an invoice/bill; un reçu is a receipt.', 'Puis-je avoir un reçu, s’il vous plaît ?', 'What does the customer ask for?', 'A receipt', 'An appointment', 'A discount'],
    ['Talk about chores', 'Use faire le ménage, faire la vaisselle and sortir les poubelles to describe household tasks.', 'Le samedi, je fais la lessive.', 'Which task is in the example?', 'Doing laundry', 'Cooking breakfast', 'Taking the bus'],
    ['Describe a weekday routine', 'Use frequency and sequence markers to talk about routines: d’habitude, ensuite, parfois and le soir.', 'D’habitude, je travaille le matin ; ensuite, je fais les courses.', 'What happens after work in the example?', 'The speaker shops', 'The speaker goes to bed', 'The speaker travels abroad'],
    ['Review: handle an everyday task', 'A practical exchange combines context, a clear request, a follow-up question and confirmation of important details.', 'Je voudrais un rendez-vous jeudi à 10 h. Pouvez-vous confirmer ?', 'What is being confirmed?', 'The appointment time', 'The speaker’s address', 'A shopping list'],
  ],
  'sport-tourism': [
    ['Plan a simple itinerary', 'An itinerary connects transport, activities, locations and times. Leave realistic travel time between places.', 'Matin : musée. Après-midi : promenade au bord du fleuve.', 'What is an itinerary?', 'A plan for a trip or day', 'A weather forecast', 'A restaurant bill'],
    ['Book accommodation', 'Ask about availability, dates, number of guests and included services. Confirmez les dates before completing a booking.', 'Avez-vous une chambre pour deux nuits ?', 'What is the traveller asking about?', 'A room for two nights', 'A tour for two people', 'A train for two stops'],
    ['Check in and ask for information', 'At reception, state your name or booking and ask about keys, breakfast or check-out time.', 'La réservation est au nom de Diallo.', 'What detail identifies the booking?', 'The name Diallo', 'The departure platform', 'The room price'],
    ['Buy a transport ticket', 'Specify destination, date and direction. Check whether a ticket is one-way, return or valid for a particular time.', 'Un aller simple pour Bordeaux, demain matin.', 'Which ticket is requested?', 'One-way to Bordeaux', 'Return from Bordeaux', 'A city museum pass'],
    ['Understand a station announcement', 'Listen for the line or destination, platform, delay and changed service. Repeat the key detail to confirm it.', 'Le train pour Lille partira de la voie 6.', 'Which platform is announced?', 'Platform 6', 'Platform 3', 'The bus station'],
    ['Ask for tourist information', 'Ask Quels sites recommandez-vous ? and Quand est-ce ouvert ? Specify your interests to get useful recommendations.', 'Quels sites recommandez-vous pour une visite à pied ?', 'What kind of visit is requested?', 'A walking visit', 'A boat tour', 'A ski lesson'],
    ['Visit a museum', 'Check opening days, ticket conditions, guided tour times and photography rules before planning a visit.', 'Le musée est fermé le mardi.', 'When is the museum closed?', 'Tuesday', 'Every day', 'Saturday only'],
    ['Ask about a guided tour', 'Ask whether booking is required, the tour language, duration and meeting point.', 'La visite dure combien de temps ?', 'What information is requested?', 'The tour duration', 'The ticket colour', 'The museum’s address only'],
    ['Talk about the weather', 'Weather vocabulary includes il fait chaud, il pleut and il y a du vent. Use it to adjust plans, not to infer long-term climate.', 'Il pleut ; prenons un imperméable.', 'What is the weather?', 'It is raining', 'It is snowing', 'It is very hot'],
    ['Describe a route outdoors', 'For a hike or city walk, identify distance, difficulty, surface and safety information before setting off.', 'Le sentier est facile, mais il fait huit kilomètres.', 'What is the route length?', 'Eight kilometres', 'Eighteen kilometres', 'Eight hours'],
    ['Talk about sports and equipment', 'Use faire de for many activities and jouer à for many games. Name equipment with avoir besoin de… (to need…).', 'Pour faire du vélo, j’ai besoin d’un casque.', 'What equipment is needed?', 'A helmet', 'A racket', 'A swimming cap'],
    ['Describe a sports routine', 'Talk about frequency, duration and goals with je m’entraîne…, deux fois par semaine and pendant une heure.', 'Je m’entraîne deux fois par semaine.', 'How often does the person train?', 'Twice a week', 'Every day', 'Once a month'],
    ['Make a reservation for an activity', 'Ask about availability, age or equipment restrictions, price and cancellation conditions before confirming.', 'Faut-il réserver pour le cours de kayak ?', 'What does the speaker ask?', 'Whether a booking is needed', 'Whether the river is open all year', 'Whether kayaks are for sale'],
    ['Share a travel memory', 'Use the passé composé for completed events and add a reaction or detail to make a story vivid.', 'Nous avons visité le vieux port ; la promenade était magnifique.', 'What did they visit?', 'The old port', 'A mountain village', 'A science museum'],
    ['Give a recommendation', 'Recommend a place with je vous conseille… and explain why. Consider the listener’s interests and practical needs.', 'Je vous conseille le marché : il est animé le matin.', 'Why is the market recommended?', 'It is lively in the morning', 'It is closed every day', 'It is far from the city'],
    ['Review: plan and describe a trip', 'A complete travel conversation can cover dates, transport, activities, directions, reservations and a short account of what happened.', 'Nous avons réservé une visite et pris le train à 9 h.', 'Which details are included?', 'A reservation and transport time', 'Only a weather forecast', 'A sports result'],
  ],
};

function buildAdditionalLessons(rows) {
  return (rows || []).map((row, index) => {
    const [title, content, example, question, correct, distractorA, distractorB] = row;
    const answer = index % 3;
    const options = [distractorA, distractorB, correct];
    options.splice(answer, 0, options.pop());
    return {
      title,
      content,
      example,
      question,
      options,
      answer,
      explanation: content
    };
  });
}

Object.entries(additionalLessons).forEach(([id, lessons]) => {
  courseContent[id].lessons.push(...buildAdditionalLessons(lessons));
});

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
  const checkpointInterval = 5;
  const units = course.lessons.map((lesson, index) => ({ lessons: [lesson], start: index }));
  const checkpoints = Array.from({ length: Math.ceil(units.length / checkpointInterval) }, (_, index) => {
    const start = index * checkpointInterval;
    return { lessons: course.lessons.slice(start, start + checkpointInterval), start };
  });
  const completedCheckpoints = new Set((savedProgress.checkpoints || []).filter(index =>
    Number.isInteger(index)
    && index >= 0
    && index < checkpoints.length
    && checkpoints[index].lessons.every((_, offset) => completedLessons.has(checkpoints[index].start + offset))
  ));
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
        <p class="path-intro">Complete each focused unit, then pass a review checkpoint every five units to unlock the next stage.</p>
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
      <div><h2>Course complete — très bien !</h2><p>You finished every unit and passed each review checkpoint. Revisit a lesson or choose another learning path.</p></div>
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

  function lessonIsUnlocked(index) {
    if (index === 0 || completedLessons.has(index)) return true;
    if (index % checkpointInterval === 0) return completedCheckpoints.has(index / checkpointInterval - 1);
    return completedLessons.has(index - 1);
  }

  function checkpointIsUnlocked(index) {
    const checkpoint = checkpoints[index];
    return checkpoint.lessons.every((_, offset) => completedLessons.has(checkpoint.start + offset))
      && (index === 0 || completedCheckpoints.has(index - 1));
  }

  function saveProgress() {
    const completed = [...completedLessons];
    const passedCheckpoints = [...completedCheckpoints];
    localStorage.setItem(storageKey, JSON.stringify({ completed, checkpoints: passedCheckpoints, activeLesson }));
    const totalSteps = course.lessons.length + checkpoints.length;
    const doneSteps = completed.length + passedCheckpoints.length;
    const percentage = Math.round(doneSteps / totalSteps * 100);
    progressNumbers.textContent = `${doneSteps} / ${totalSteps} steps`;
    progressBar.style.width = `${percentage}%`;
    app.querySelector('.course-xp').textContent = String(playerProfile.xp || 0);
    app.querySelector('.course-streak').textContent = String(playerProfile.streak || 0);
    completePanel.hidden = completedCheckpoints.size !== checkpoints.length;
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

      if ((unitIndex + 1) % checkpointInterval === 0 || unitIndex === units.length - 1) {
        const checkpointItem = document.createElement('li');
        const checkpointButton = document.createElement('button');
        const checkpointIndex = Math.floor(unitIndex / checkpointInterval);
        checkpointButton.type = 'button';
        checkpointButton.className = 'checkpoint-nav-button';
        checkpointButton.disabled = !checkpointIsUnlocked(checkpointIndex);
        checkpointButton.setAttribute('aria-current', activeView === 'checkpoint' && activeCheckpoint === checkpointIndex ? 'step' : 'false');
        checkpointButton.textContent = `${completedCheckpoints.has(checkpointIndex) ? '✓' : checkpointButton.disabled ? '🔒' : '★'} Units ${checkpointIndex * checkpointInterval + 1}–${Math.min((checkpointIndex + 1) * checkpointInterval, units.length)} review`;
        checkpointButton.addEventListener('click', () => {
          if (!checkpointIsUnlocked(checkpointIndex)) return;
          activeView = 'checkpoint';
          activeCheckpoint = checkpointIndex;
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
    const atCheckpoint = (activeLesson + 1) % checkpointInterval === 0 || activeLesson === course.lessons.length - 1;
    nextButton.textContent = atCheckpoint ? 'Review checkpoint →' : 'Next unit →';
    resetAnswer();
    renderOptions(lesson);
    nextButton.disabled = atCheckpoint
      ? !checkpointIsUnlocked(Math.floor(activeLesson / checkpointInterval))
      : !completedLessons.has(activeLesson) || !lessonIsUnlocked(activeLesson + 1);
    previousButton.disabled = activeLesson === 0;
    renderLessonNavigation();
    saveProgress();
  }

  function renderCheckpoint() {
    const unit = checkpoints[activeCheckpoint];
    const lesson = unit.lessons[checkpointQuestion];
    app.querySelector('.lesson-counter').textContent = `REVIEW · UNITS ${activeCheckpoint * checkpointInterval + 1}–${Math.min((activeCheckpoint + 1) * checkpointInterval, units.length)} · ${checkpointQuestion + 1} / ${unit.lessons.length}`;
    app.querySelector('.lesson-status').textContent = completedCheckpoints.has(activeCheckpoint) ? 'Checkpoint passed ✓' : 'Review your learning';
    app.querySelector('.lesson-title').textContent = `Review: ${unit.lessons[0].title}`;
    app.querySelector('.lesson-content').textContent = 'Answer each review question correctly to prove you are ready for the next unit.';
    app.querySelector('.lesson-example p').textContent = lesson.example;
    app.querySelector('.lesson-question').textContent = lesson.question;
    app.querySelector('.check-kicker').textContent = 'UNIT REVIEW · EARN 20 XP';
    checkButton.textContent = 'Check answer';
    previousButton.textContent = '← Back to lessons';
    nextButton.textContent = activeCheckpoint === checkpoints.length - 1 ? 'Finish course' : 'Continue to next stage →';
    resetAnswer();
    renderOptions(lesson);
    checkButton.disabled = completedCheckpoints.has(activeCheckpoint);
    nextButton.disabled = !completedCheckpoints.has(activeCheckpoint);
    previousButton.disabled = false;
    renderLessonNavigation();
    saveProgress();
  }

  checkButton.addEventListener('click', () => {
    if (selectedAnswer === null || checkedAnswer) return;
    checkedAnswer = true;
    const lesson = activeView === 'checkpoint'
      ? checkpoints[activeCheckpoint].lessons[checkpointQuestion]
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
        if (checkpointQuestion < checkpoints[activeCheckpoint].lessons.length - 1) {
          checkpointQuestion += 1;
          renderCheckpoint();
          return;
        }
        completedCheckpoints.add(activeCheckpoint);
        awardXp(20);
        feedback.textContent = `Checkpoint passed — +20 XP! ${lesson.explanation}`;
        app.querySelector('.lesson-status').textContent = 'Checkpoint passed ✓';
        nextButton.disabled = false;
      } else {
        const firstCompletion = !completedLessons.has(activeLesson);
        if (firstCompletion) {
          completedLessons.add(activeLesson);
          awardXp(10);
        }
        feedback.textContent = firstCompletion
          ? `Correct — +10 XP! ${lesson.explanation}`
          : `Correct — lesson already mastered. ${lesson.explanation}`;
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
      activeLesson = checkpoints[activeCheckpoint].start + checkpoints[activeCheckpoint].lessons.length - 1;
      renderLesson();
      return;
    }
    if (activeLesson === 0) return;
    activeLesson -= 1;
    renderLesson();
  });

  nextButton.addEventListener('click', () => {
    if (activeView === 'checkpoint') {
      if (!completedCheckpoints.has(activeCheckpoint)) return;
      if (activeCheckpoint === checkpoints.length - 1) {
        completePanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      activeView = 'lesson';
      activeLesson = checkpoints[activeCheckpoint + 1].start;
      renderLesson();
      app.querySelector('.lesson-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (!completedLessons.has(activeLesson)) return;
    if ((activeLesson + 1) % checkpointInterval === 0 || activeLesson === course.lessons.length - 1) {
      activeView = 'checkpoint';
      activeCheckpoint = Math.floor(activeLesson / checkpointInterval);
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
