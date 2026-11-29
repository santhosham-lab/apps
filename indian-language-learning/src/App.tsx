import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, ChevronRight, Flame, GraduationCap, Headphones, Home, Languages, Menu, Sparkles, Target, Trophy, X } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import AuthPanel from './components/AuthPanel';
import { supabase } from './lib/supabase';

type Language = { code: string; name: string; native: string; script: string; flag: string; status: 'preview' | 'planned' };
type Question = { type?: 'multiple_choice' | 'word_order'; prompt: string; options: string[]; answer: string; hint: string; explanation: string };
const languages: Language[] = [
  { code: 'te', name: 'Telugu', native: 'తెలుగు', script: 'Telugu script', flag: 'ఆ', status: 'preview' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', script: 'Devanagari', flag: 'हि', status: 'preview' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', script: 'Tamil script', flag: 'த', status: 'planned' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', script: 'Kannada script', flag: 'ಕ', status: 'planned' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', script: 'Malayalam script', flag: 'മ', status: 'planned' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', script: 'Devanagari', flag: 'म', status: 'planned' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', script: 'Eastern Nagari', flag: 'অ', status: 'planned' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', script: 'Odia script', flag: 'ଓ', status: 'planned' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', flag: 'ਪ', status: 'planned' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', script: 'Gujarati script', flag: 'ગ', status: 'planned' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', script: 'Bengali script', flag: 'ব', status: 'planned' },
];
const lessons: Record<string, Question[]> = {
  te: [
    { prompt: 'What does “నమస్కారం” mean?', options: ['Thank you', 'Hello / Greetings', 'Good night', 'Please'], answer: 'Hello / Greetings', hint: 'A polite greeting used when meeting someone.', explanation: 'నమస్కారం (namaskāram) is a respectful way to greet someone.' },
    { prompt: 'Choose the Telugu for “My name is …”', options: ['మీరు ఎలా ఉన్నారు?', 'నా పేరు …', 'ధన్యవాదాలు', 'వెళ్ళండి'], answer: 'నా పేరు …', hint: 'It begins with “nā pēru”.', explanation: 'నా పేరు (nā pēru) means “my name”. Add your name after it.' },
    { prompt: 'What does “ధన్యవాదాలు” mean?', options: ['Welcome', 'Sorry', 'Thank you', 'Good morning'], answer: 'Thank you', hint: 'Use it to express gratitude.', explanation: 'ధన్యవాదాలు (dhanyavādālu) means “thank you”.' },
    { type: 'word_order', prompt: 'Arrange the words to say “My name is Ravi.”', options: ['రవి', 'నా', 'పేరు'], answer: 'నా పేరు రవి', hint: 'Start with “నా” (my), then “పేరు” (name).', explanation: 'నా పేరు రవి (nā pēru Ravi) means “My name is Ravi”.' },
  ],
  hi: [
    { prompt: 'What does “नमस्ते” mean?', options: ['Thank you', 'Hello / Greetings', 'Good night', 'Please'], answer: 'Hello / Greetings', hint: 'A polite greeting used when meeting someone.', explanation: 'नमस्ते (namaste) is a common respectful greeting.' },
    { prompt: 'Choose the Hindi for “My name is …”', options: ['आप कैसे हैं?', 'मेरा नाम … है', 'धन्यवाद', 'फिर मिलेंगे'], answer: 'मेरा नाम … है', hint: 'It begins with “merā nām”.', explanation: 'मेरा नाम … है (merā nām … hai) means “my name is …”.' },
    { prompt: 'What does “धन्यवाद” mean?', options: ['Welcome', 'Sorry', 'Thank you', 'Good morning'], answer: 'Thank you', hint: 'Use it to express gratitude.', explanation: 'धन्यवाद (dhanyavaad) means “thank you”.' },
    { type: 'word_order', prompt: 'Arrange the words to say “My name is Ravi.”', options: ['रवि', 'मेरा', 'है', 'नाम'], answer: 'मेरा नाम रवि है', hint: 'Begin with “मेरा” (my), followed by “नाम” (name).', explanation: 'मेरा नाम रवि है (merā nām Ravi hai) means “My name is Ravi”.' },
  ],
};
type View = 'home' | 'learn' | 'languages' | 'profile';
const readNumber = (key: string) => { try { return Number(localStorage.getItem(key) || 0); } catch { return 0; } };

export default function App() {
  const [language, setLanguage] = useState(() => { try { return localStorage.getItem('bhasha-language') || 'te'; } catch { return 'te'; } });
  const [view, setView] = useState<View>('home');
  const [lessonOpen, setLessonOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [choice, setChoice] = useState('');
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState(() => readNumber('bhasha-completed'));
  const [xp, setXp] = useState(() => readNumber('bhasha-xp'));
  const [mobileMenu, setMobileMenu] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => { if (active) setSession(data.session); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  const selected = languages.find(item => item.code === language) || languages[0];
  const course = lessons[language];
  const question = course?.[questionIndex];
  const correct = checked && (question?.type === 'word_order' ? selectedWords.join(' ') === question.answer : choice === question?.answer);
  const progress = Math.min(100, completed * 10);
  const totalQuestions = course?.length ?? 1;
  const chooseLanguage = (code: string) => {
    setLanguage(code);
    try { localStorage.setItem('bhasha-language', code); } catch { /* storage may be unavailable */ }
    setView('home');
  };
  const startLesson = () => { setQuestionIndex(0); setChoice(''); setSelectedWords([]); setChecked(false); setLessonOpen(true); };
  const nextQuestion = () => {
    if (!course) return;
    if (questionIndex < course.length - 1) { setQuestionIndex(value => value + 1); setChoice(''); setSelectedWords([]); setChecked(false); }
    else {
      const nextCompleted = completed + 1; const nextXp = xp + 30;
      setCompleted(nextCompleted); setXp(nextXp);
      try { localStorage.setItem('bhasha-completed', String(nextCompleted)); localStorage.setItem('bhasha-xp', String(nextXp)); } catch { /* storage may be unavailable */ }
      setLessonOpen(false); setView('home');
    }
  };
  const nav = [{ id: 'home' as View, label: 'Home', icon: Home }, { id: 'learn' as View, label: 'Learning path', icon: BookOpen }, { id: 'languages' as View, label: 'Languages', icon: Languages }, { id: 'profile' as View, label: 'My progress', icon: GraduationCap }];
  const greeting = useMemo(() => new Intl.DateTimeFormat('en', { weekday: 'long' }).format(new Date()), []);
  return (
    <div className="app-shell">
      <aside className={mobileMenu ? 'sidebar open' : 'sidebar'}>
        <div className="brand"><div className="brand-mark">भा</div><span>bhasha<span className="brand-dot">.</span></span><button className="close-menu" onClick={() => setMobileMenu(false)} aria-label="Close menu"><X size={18}/></button></div>
        <div className="side-label">LEARN</div>
        <nav>{nav.map(item => <button key={item.id} className={view === item.id ? 'nav-item active' : 'nav-item'} onClick={() => { setView(item.id); setMobileMenu(false); }}><item.icon size={19}/><span>{item.label}</span>{item.id === 'learn' && <ChevronRight className="nav-arrow" size={16}/>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="mini-streak"><div className="streak-icon"><Flame size={18}/></div><div><strong>Build your streak</strong><small>One lesson a day adds up.</small></div></div><div className="side-footer">Made for curious minds.<br/>Learn at your own pace.</div></div>
      </aside>
      {mobileMenu && <button className="scrim" onClick={() => setMobileMenu(false)} aria-label="Close navigation"/>}
      <main className="main-area">
        <header className="topbar"><button className="menu-button" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu/></button><div className="breadcrumb">Your learning space <span>/</span> <strong>{nav.find(item => item.id === view)?.label}</strong></div><div className="top-stats"><div className="stat-pill"><Flame size={17}/><b>0</b><span>day streak</span></div><div className="stat-pill xp"><Sparkles size={17}/><b>{xp}</b><span>XP</span></div><button className="account-button" onClick={() => setAuthOpen(true)}>{session ? (session.user.email?.split('@')[0] || 'Account') : 'Sign in'}</button></div></header>
        <div className="page-wrap">
          {view === 'home' && <section className="dashboard">
            <div className="welcome-row"><div><p className="eyebrow">{greeting.toUpperCase()} · YOUR NEXT CHAPTER</p><h1>A little learning.<br/><span>A lot of possibility.</span></h1><p className="intro">Build real-world confidence in Indian languages, one short lesson at a time.</p></div><div className="hero-art"><div className="sun-shape"/><div className="speech speech-one">నమస్తే</div><div className="speech speech-two">வணக்கம்</div><div className="speech speech-three">নমস্কার</div><div className="hero-book"><BookOpen size={42}/></div></div></div>
            <div className="section-heading"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Your learning journey</h2></div><button className="text-link" onClick={() => setView('learn')}>View path <ChevronRight size={16}/></button></div>
            <div className="journey-card"><div className="journey-left"><div className="course-icon">{selected.flag}</div><div><div className="course-kicker">LEARNING {selected.name.toUpperCase()}</div><h3>{selected.name} foundations</h3><p>Greetings, introductions and everyday essentials</p><div className="progress-line"><span style={{width: progress + '%'}}/></div><small>{completed} of 10 lessons completed</small></div></div><div className="journey-right"><span className="level-tag">BEGINNER · UNIT 1</span>{course ? <button className="primary-button" onClick={startLesson}>{completed ? 'Continue learning' : 'Start first lesson'} <ChevronRight size={17}/></button> : <button className="primary-button" onClick={() => setView('languages')}>Explore course status <ChevronRight size={17}/></button>}</div></div>
            <div className="lower-grid"><div className="section-card"><div className="section-heading compact"><div><p className="eyebrow">YOUR DAILY PRACTICE</p><h2>Small steps count</h2></div><div className="target-icon"><Target size={20}/></div></div><p className="muted">A few focused minutes each day can help you remember more and speak with greater confidence.</p><div className="daily-goal"><div><strong>Daily goal</strong><small>One short lesson</small></div><span className="goal-count">{completed > 0 ? 'On your way' : 'Not started'}</span></div></div><div className="section-card xp-card"><div className="trophy-art"><Trophy size={28}/></div><p className="eyebrow">YOUR LEARNING POINTS</p><div className="big-number">{xp} <small>XP</small></div><p className="muted">Earn 30 XP each time you finish a lesson.</p></div></div>
          </section>}
          {view === 'learn' && <section><p className="eyebrow">YOUR COURSE MAP</p><h1 className="page-title">Learning path</h1><p className="intro">A structured route from first words to confident everyday conversations.</p><div className="path-card"><div className="path-head"><div className="course-icon">{selected.flag}</div><div><span className="course-kicker">{selected.name.toUpperCase()} · BEGINNER</span><h2>Start with the essentials</h2></div></div>{['Greetings and introductions','People and everyday phrases','Food, shopping and directions','Build your first conversations'].map((name,i)=><div className="path-unit" key={name}><div className={i===0?'unit-number current':'unit-number'}>{i===0?'01':String(i+1).padStart(2,'0')}</div><div className="unit-copy"><strong>{name}</strong><small>{i===0 ? '10 short lessons · First steps' : 'Course content planned'}</small></div>{i===0 && course ? <button className="outline-button" onClick={startLesson}>Start <ChevronRight size={15}/></button> : <span className="locked-label">{i===0 ? 'In preparation' : 'Coming later'}</span>}</div>)}</div></section>}
          {view === 'languages' && <section><p className="eyebrow">11 LANGUAGES · ONE PLACE TO BEGIN</p><h1 className="page-title">Choose your language</h1><p className="intro">Select the language you want to learn. Each course will be taught through clear English explanations.</p><div className="language-grid">{languages.map(item=><button key={item.code} className={language===item.code?'language-card selected':'language-card'} onClick={()=>chooseLanguage(item.code)}><span className="language-glyph">{item.flag}</span><span className="language-name">{item.name}</span><span className="native-name">{item.native}</span><span className={item.status==='preview'?'status-pill preview':'status-pill'}>{item.status==='preview'?'Interactive preview':'Course planned'}</span>{language===item.code && <span className="selected-check"><Check size={14}/></span>}</button>)}</div><p className="note-line">Course availability is shown honestly: Telugu and Hindi have starter demo lessons in this build. The remaining course content is planned, not yet published.</p></section>}
          {view === 'profile' && <section><p className="eyebrow">YOUR PROGRESS</p><h1 className="page-title">Every lesson moves you forward.</h1><p className="intro">{session ? `Signed in as ${session.user.email}. Lesson progress is still stored locally until cloud progress sync is enabled.` : 'Your practice progress is saved on this device for this early preview. Sign in will become available after the Supabase project is connected.'}</p><div className="profile-stats"><div className="section-card"><span className="eyebrow">LESSONS COMPLETED</span><div className="big-number">{completed}</div></div><div className="section-card"><span className="eyebrow">TOTAL XP EARNED</span><div className="big-number">{xp}</div></div><div className="section-card"><span className="eyebrow">CURRENT COURSE</span><div className="profile-language">{selected.native} <small>{selected.name}</small></div></div></div><div className="section-card privacy-note"><strong>About this preview</strong><p className="muted">Progress is stored in this browser only. Accounts, cloud sync and cross-device progress will be added when the backend is connected.</p></div></section>}
          <footer className="page-footer">Bhasha <span>·</span> Learn with curiosity. Speak with confidence.</footer>
        </div>
      </main>
      {authOpen && <AuthPanel session={session} onClose={() => setAuthOpen(false)} />}
      {lessonOpen && question && <div className="modal-backdrop"><div className="lesson-modal"><div className="lesson-top"><button className="icon-button" onClick={()=>setLessonOpen(false)} aria-label="Close lesson"><X/></button><div className="lesson-progress"><span style={{width: ((questionIndex+1)/totalQuestions*100)+'%'}}/></div><span className="question-count">{questionIndex+1}/{totalQuestions}</span></div><div className="lesson-content"><span className="lesson-label">UNIT 1 · WORDS AND GREETINGS</span><h2>{question.prompt}</h2><p className="lesson-hint"><Headphones size={16}/> {question.hint}</p>{question.type === 'word_order' ? <div className="word-order-area"><div className="word-answer" aria-live="polite">{selectedWords.length ? selectedWords.join(' ') : 'Tap the words in the correct order'}</div><div className="word-bank">{question.options.map(word=><button key={word} disabled={checked || selectedWords.includes(word)} className={selectedWords.includes(word)?'word-chip used':'word-chip'} onClick={()=>setSelectedWords(current=>[...current,word])}>{word}</button>)}</div><button className="reset-words" disabled={checked || selectedWords.length===0} onClick={()=>setSelectedWords([])}>Clear answer</button></div> : <div className="answer-list">{question.options.map(option=><button key={option} disabled={checked} className={checked && option===question.answer?'answer-option right':checked && option===choice?'answer-option wrong':'answer-option'} onClick={()=>setChoice(option)}><span className="answer-radio">{checked && option===question.answer ? <Check size={15}/> : String.fromCharCode(65+question.options.indexOf(option))}</span>{option}</button>)}</div>}{checked && <div className={correct?'feedback correct':'feedback incorrect'}><strong>{correct?'That’s right.':'Not quite.'}</strong><p>{question.explanation}</p></div>}</div><div className="lesson-bottom">{!checked ? <button className="primary-button full" disabled={question.type === 'word_order' ? selectedWords.length !== question.options.length : !choice} onClick={()=>setChecked(true)}>Check answer</button> : <button className="primary-button full" onClick={nextQuestion}>{questionIndex===totalQuestions-1?'Finish lesson':'Continue'} <ChevronRight size={17}/></button>}</div></div></div>}
    </div>
  );
}
