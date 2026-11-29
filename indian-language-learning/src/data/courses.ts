export type Question = {
  type?: 'multiple_choice' | 'word_order';
  prompt: string;
  options: string[];
  answer: string;
  hint: string;
  explanation: string;
};

export type Lesson = {
  title: string;
  questions: Question[];
};

type Phrase = { script: string; transliteration: string; meaning: string };

const coursePhrases: Record<string, Phrase[][]> = {
  te: [
    [
      { script: 'నమస్కారం', transliteration: 'namaskāram', meaning: 'Hello / greetings' },
      { script: 'మీరు ఎలా ఉన్నారు?', transliteration: 'mīru elā unnāru?', meaning: 'How are you?' },
    ],
    [
      { script: 'నా పేరు ...', transliteration: 'nā pēru ...', meaning: 'My name is ...' },
      { script: 'నేను ... నుంచి వచ్చాను', transliteration: 'nēnu ... nun̄ci vaccānu', meaning: 'I am from ...' },
    ],
    [
      { script: 'ధన్యవాదాలు', transliteration: 'dhanyavādālu', meaning: 'Thank you' },
      { script: 'దయచేసి', transliteration: 'dayacēsi', meaning: 'Please' },
    ],
    [
      { script: 'నాకు నీళ్లు కావాలి', transliteration: 'nāku nīḷḷu kāvāli', meaning: 'I want water' },
      { script: '... ఎక్కడ ఉంది?', transliteration: '... ekkaḍa undi?', meaning: 'Where is ...?' },
    ],
  ],
  hi: [
    [
      { script: 'नमस्ते', transliteration: 'namaste', meaning: 'Hello / greetings' },
      { script: 'आप कैसे हैं?', transliteration: 'āp kaise haiṁ?', meaning: 'How are you?' },
    ],
    [
      { script: 'मेरा नाम ... है', transliteration: 'merā nām ... hai', meaning: 'My name is ...' },
      { script: 'मैं ... से हूँ', transliteration: 'maiṁ ... se hūṁ', meaning: 'I am from ...' },
    ],
    [
      { script: 'धन्यवाद', transliteration: 'dhanyavād', meaning: 'Thank you' },
      { script: 'कृपया', transliteration: 'kṛpayā', meaning: 'Please' },
    ],
    [
      { script: 'मुझे पानी चाहिए', transliteration: 'mujhe pānī cāhiye', meaning: 'I want water' },
      { script: '... कहाँ है?', transliteration: '... kahāṁ hai?', meaning: 'Where is ...?' },
    ],
  ],
  ta: [
    [
      { script: 'வணக்கம்', transliteration: 'vaṇakkam', meaning: 'Hello / greetings' },
      { script: 'நீங்கள் எப்படி இருக்கிறீர்கள்?', transliteration: 'nīṅkaḷ eppaṭi irukkiṟīrkaḷ?', meaning: 'How are you?' },
    ],
    [
      { script: 'என் பெயர் ...', transliteration: 'eṉ peyar ...', meaning: 'My name is ...' },
      { script: 'நான் ... இருந்து வருகிறேன்', transliteration: 'nāṉ ... iruntu varukiṟēṉ', meaning: 'I am from ...' },
    ],
    [
      { script: 'நன்றி', transliteration: 'naṉṟi', meaning: 'Thank you' },
      { script: 'தயவுசெய்து', transliteration: 'tayavuceytu', meaning: 'Please' },
    ],
    [
      { script: 'எனக்கு தண்ணீர் வேண்டும்', transliteration: 'eṉakku taṇṇīr vēṇṭum', meaning: 'I want water' },
      { script: '... எங்கே இருக்கிறது?', transliteration: '... eṅkē irukkiṟatu?', meaning: 'Where is ...?' },
    ],
  ],
  kn: [
    [
      { script: 'ನಮಸ್ಕಾರ', transliteration: 'namaskāra', meaning: 'Hello / greetings' },
      { script: 'ನೀವು ಹೇಗಿದ್ದೀರಾ?', transliteration: 'nīvu hēgiddīrā?', meaning: 'How are you?' },
    ],
    [
      { script: 'ನನ್ನ ಹೆಸರು ...', transliteration: 'nanna hesaru ...', meaning: 'My name is ...' },
      { script: 'ನಾನು ... ಇಂದ ಬಂದಿದ್ದೇನೆ', transliteration: 'nānu ... inda bandiddēne', meaning: 'I am from ...' },
    ],
    [
      { script: 'ಧನ್ಯವಾದಗಳು', transliteration: 'dhanyavādagaḷu', meaning: 'Thank you' },
      { script: 'ದಯವಿಟ್ಟು', transliteration: 'dayaviṭṭu', meaning: 'Please' },
    ],
    [
      { script: 'ನನಗೆ ನೀರು ಬೇಕು', transliteration: 'nanage nīru bēku', meaning: 'I want water' },
      { script: '... ಎಲ್ಲಿದೆ?', transliteration: '... ellide?', meaning: 'Where is ...?' },
    ],
  ],
  ml: [
    [
      { script: 'നമസ്കാരം', transliteration: 'namaskāram', meaning: 'Hello / greetings' },
      { script: 'സുഖമാണോ?', transliteration: 'sukhamāṇō?', meaning: 'How are you?' },
    ],
    [
      { script: 'എന്റെ പേര് ...', transliteration: 'ente pēru ...', meaning: 'My name is ...' },
      { script: 'ഞാൻ ... നിന്നാണ്', transliteration: 'ñān ... ninnāṇ', meaning: 'I am from ...' },
    ],
    [
      { script: 'നന്ദി', transliteration: 'nandi', meaning: 'Thank you' },
      { script: 'ദയവായി', transliteration: 'dayavāyi', meaning: 'Please' },
    ],
    [
      { script: 'എനിക്ക് വെള്ളം വേണം', transliteration: 'enikk veḷḷam vēṇam', meaning: 'I want water' },
      { script: '... എവിടെയാണ്?', transliteration: '... eviṭeyāṇ?', meaning: 'Where is ...?' },
    ],
  ],
  mr: [
    [
      { script: 'नमस्कार', transliteration: 'namaskār', meaning: 'Hello / greetings' },
      { script: 'तुम्ही कसे आहात?', transliteration: 'tumhī kase āhāt?', meaning: 'How are you?' },
    ],
    [
      { script: 'माझे नाव ... आहे', transliteration: 'mājhe nāv ... āhe', meaning: 'My name is ...' },
      { script: 'मी ... येथून आहे', transliteration: 'mī ... yethūn āhe', meaning: 'I am from ...' },
    ],
    [
      { script: 'धन्यवाद', transliteration: 'dhanyavād', meaning: 'Thank you' },
      { script: 'कृपया', transliteration: 'kṛpayā', meaning: 'Please' },
    ],
    [
      { script: 'मला पाणी हवे आहे', transliteration: 'malā pāṇī have āhe', meaning: 'I want water' },
      { script: '... कुठे आहे?', transliteration: '... kuṭhe āhe?', meaning: 'Where is ...?' },
    ],
  ],
  as: [
    [
      { script: 'নমস্কাৰ', transliteration: 'nomoskar', meaning: 'Hello / greetings' },
      { script: 'আপুনি কেনে আছে?', transliteration: 'apuni kene ase?', meaning: 'How are you?' },
    ],
    [
      { script: 'মোৰ নাম ...', transliteration: 'mur nam ...', meaning: 'My name is ...' },
      { script: 'মই ... পৰা আহিছোঁ', transliteration: 'moi ... pora ahisũ', meaning: 'I am from ...' },
    ],
    [
      { script: 'ধন্যবাদ', transliteration: 'dhonyobad', meaning: 'Thank you' },
      { script: 'অনুগ্ৰহ কৰি', transliteration: 'onugroho kori', meaning: 'Please' },
    ],
    [
      { script: 'মোক পানী লাগে', transliteration: 'muk pani lage', meaning: 'I want water' },
      { script: '... ক’ত আছে?', transliteration: '... kot ase?', meaning: 'Where is ...?' },
    ],
  ],
  or: [
    [
      { script: 'ନମସ୍କାର', transliteration: 'namaskāra', meaning: 'Hello / greetings' },
      { script: 'ଆପଣ କେମିତି ଅଛନ୍ତି?', transliteration: 'āpaṇa kemiti achhanti?', meaning: 'How are you?' },
    ],
    [
      { script: 'ମୋ ନାମ ...', transliteration: 'mo nāma ...', meaning: 'My name is ...' },
      { script: 'ମୁଁ ... ରୁ ଆସିଛି', transliteration: 'mũ ... ru āsichhi', meaning: 'I am from ...' },
    ],
    [
      { script: 'ଧନ୍ୟବାଦ', transliteration: 'dhanyabāda', meaning: 'Thank you' },
      { script: 'ଦୟାକରି', transliteration: 'dayākari', meaning: 'Please' },
    ],
    [
      { script: 'ମୋତେ ପାଣି ଦରକାର', transliteration: 'mote pāṇi darkāra', meaning: 'I want water' },
      { script: '... କେଉଁଠି ଅଛି?', transliteration: '... keũṭhi achhi?', meaning: 'Where is ...?' },
    ],
  ],
  pa: [
    [
      { script: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', transliteration: 'sat srī akāl', meaning: 'Hello / greetings' },
      { script: 'ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?', transliteration: 'tusīṁ kivēṁ hō?', meaning: 'How are you?' },
    ],
    [
      { script: 'ਮੇਰਾ ਨਾਮ ... ਹੈ', transliteration: 'merā nām ... hai', meaning: 'My name is ...' },
      { script: 'ਮੈਂ ... ਤੋਂ ਹਾਂ', transliteration: 'maiṁ ... tōṁ hāṁ', meaning: 'I am from ...' },
    ],
    [
      { script: 'ਧੰਨਵਾਦ', transliteration: 'dhanvād', meaning: 'Thank you' },
      { script: 'ਕਿਰਪਾ ਕਰਕੇ', transliteration: 'kirpā karke', meaning: 'Please' },
    ],
    [
      { script: 'ਮੈਨੂੰ ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ', transliteration: 'mainū pāṇī cāhīdā hai', meaning: 'I want water' },
      { script: '... ਕਿੱਥੇ ਹੈ?', transliteration: '... kitthē hai?', meaning: 'Where is ...?' },
    ],
  ],
  gu: [
    [
      { script: 'નમસ્તે', transliteration: 'namaste', meaning: 'Hello / greetings' },
      { script: 'તમે કેમ છો?', transliteration: 'tame kem cho?', meaning: 'How are you?' },
    ],
    [
      { script: 'મારું નામ ... છે', transliteration: 'māruṁ nām ... chhe', meaning: 'My name is ...' },
      { script: 'હું ... થી છું', transliteration: 'huṁ ... thī chuṁ', meaning: 'I am from ...' },
    ],
    [
      { script: 'આભાર', transliteration: 'ābhār', meaning: 'Thank you' },
      { script: 'કૃપા કરીને', transliteration: 'kṛpā karīne', meaning: 'Please' },
    ],
    [
      { script: 'મને પાણી જોઈએ છે', transliteration: 'mane pāṇī joīe chhe', meaning: 'I want water' },
      { script: '... ક્યાં છે?', transliteration: '... kyāṁ chhe?', meaning: 'Where is ...?' },
    ],
  ],
  bn: [
    [
      { script: 'নমস্কার', transliteration: 'nomoshkar', meaning: 'Hello / greetings' },
      { script: 'আপনি কেমন আছেন?', transliteration: 'apni kemon achhen?', meaning: 'How are you?' },
    ],
    [
      { script: 'আমার নাম ...', transliteration: 'amar nam ...', meaning: 'My name is ...' },
      { script: 'আমি ... থেকে এসেছি', transliteration: 'ami ... theke eshechi', meaning: 'I am from ...' },
    ],
    [
      { script: 'ধন্যবাদ', transliteration: 'dhonnobad', meaning: 'Thank you' },
      { script: 'দয়া করে', transliteration: 'doya kore', meaning: 'Please' },
    ],
    [
      { script: 'আমি জল চাই', transliteration: 'ami jol chai', meaning: 'I want water' },
      { script: '... কোথায়?', transliteration: '... kothay?', meaning: 'Where is ...?' },
    ],
  ],
};

const lessonTitles = [
  'Greetings and first words',
  'Introducing yourself',
  'Polite everyday expressions',
  'Simple everyday needs',
];

const allMeanings = [
  'Hello / greetings',
  'How are you?',
  'My name is ...',
  'I am from ...',
  'Thank you',
  'Please',
  'I want water',
  'Where is ...?',
];

function makeMeaningQuestion(phrase: Phrase, allPhrases: Phrase[]): Question {
  const distractors = allMeanings.filter((meaning) => meaning !== phrase.meaning);
  const options = [phrase.meaning, ...distractors].slice(0, 4);
  const shift = allPhrases.indexOf(phrase) % options.length;
  const orderedOptions = options.slice(shift).concat(options.slice(0, shift));
  return {
    prompt: 'What does “' + phrase.script + '” mean?',
    options: orderedOptions,
    answer: phrase.meaning,
    hint: 'Read the phrase in its native script. Use the transliteration as a pronunciation guide: ' + phrase.transliteration,
    explanation: phrase.script + ' (' + phrase.transliteration + ') means “' + phrase.meaning + '”.',
  };
}

function makePhraseQuestion(phrase: Phrase, allPhrases: Phrase[]): Question {
  const otherPhrases = allPhrases.filter((item) => item.script !== phrase.script);
  const options = [phrase.script, otherPhrases[0].script, otherPhrases[1].script, otherPhrases[2].script];
  const shift = allPhrases.indexOf(phrase) % options.length;
  const orderedOptions = options.slice(shift).concat(options.slice(0, shift));
  return {
    prompt: 'Choose the phrase that means “' + phrase.meaning + '”.',
    options: orderedOptions,
    answer: phrase.script,
    hint: 'Look for the phrase you just learned.',
    explanation: phrase.script + ' (' + phrase.transliteration + ') means “' + phrase.meaning + '”.',
  };
}

export const lessonsByLanguage: Record<string, Lesson[]> = Object.fromEntries(
  Object.entries(coursePhrases).map(([code, groups]) => {
    const allPhrases = groups.flat();
    return [
      code,
      groups.map((pair, index) => ({
        title: lessonTitles[index],
        questions: [
          makeMeaningQuestion(pair[0], allPhrases),
          makeMeaningQuestion(pair[1], allPhrases),
          makePhraseQuestion(pair[0], allPhrases),
        ],
      })),
    ];
  }),
);
