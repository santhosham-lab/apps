import { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronRight, Flame, GraduationCap, Headphones, Home, Languages, Menu, Sparkles, Target, Trophy, X } from 'lucide-react';
import { lessonsByLanguage } from './data/courses';

type Language = { code: string; name: string; native: string; script: string; flag: string; status: 'preview' };
const languages: Language[] = [
  { code: 'te', name: 'Telugu', native: 'తెలుగు', script: 'Telugu script', flag: 'ఆ', status: 'preview' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', script: 'Devanagari', flag: 'हि', status: 'preview' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', script: 'Tamil script', flag: 'த', status: 'preview' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', script: 'Kannada script', flag: 'ಕ', status: 'preview' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', script: 'Malayalam script', flag: 'മ', status: 'preview' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', script: 'Devanagari', flag: 'म', status: 'preview' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', script: 'Eastern Nagari', flag: 'অ', status: 'preview' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', script: 'Odia script', flag: 'ଓ', status: 'preview' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', flag: 'ਪ', status: 'preview' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', script: 'Gujarati script', flag: 'ગ', status: 'preview' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', script: 'Bengali script', flag: 'ব', status: 'preview' },
];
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
  const [completed, setCompleted] = useState(() => { let code = 'te'; try { code = localStorage.getItem('bhasha-language') || 'te'; } catch { /* storage may be unavailable */ } return readNumber('bhasha-completed-' + code) || (code === 'te' ? readNumber('bhasha-completed') : 0); });
  const [lessonIndex, setLessonIndex] = useState(0);
  const [xp, setXp] = useState(() => readNumber('bhasha-xp'));
  const [mobileMenu, setMobileMenu] = useState(false);
  const selected = languages.find(item => item.code === language) || languages[0];
  const course = lessonsByLanguage[language] || [];
  const lesson = course[lessonIndex];
  const questions = lesson?.questions || [];
  const question = questions[questionIndex];
  const correct = checked && (question?.type === 'word_order' ? selectedWords.join(' ') === question.answer : choice === question?.answer);
  const progress = Math.min(100, completed * 25);
  const totalQuestions = questions.length || 1;
  const chooseLanguage = (code: string) => {
    setLanguage(code);
    setCompleted(readNumber('bhasha-completed-' + code));
    setLessonIndex(0);
    try { localStorage.setItem('bhasha-language', code); } catch { /* storage may be unavailable */ }
    setView('home');
  };
  const startLesson = (index = 0) => { setLessonIndex(index); setQuestionIndex(0); setChoice(''); setSelectedWords([]); setChecked(false); setLessonOpen(true); };
  const nextQuestion = () => {
    if (!lesson) return;
    if (questionIndex < questions.length - 1) { setQuestionIndex(value => value + 1); setChoice(''); setSelectedWords([]); setChecked(false); }
    else {
      const nextCompleted = Math.max(completed, lessonIndex + 1); const nextXp = xp + 30;
      setCompleted(nextCompleted); setXp(nextXp);
      try { localStorage.setItem('bhasha-completed-' + language, String(nextCompleted)); localStorage.setItem('bhasha-xp', String(nextXp)); } catch { /* storage may be unavailable */ }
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
        <header className="topbar"><button className="menu-button" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu/></button><div className="breadcrumb">Your learning space <span>/</span> <strong>{nav.find(item => item.id === view)?.label}</strong></div><div className="top-stats"><div className="stat-pill"><Flame size={17}/><b>0</b><span>day streak</span></div><div className="stat-pill xp"><Sparkles size={17}/><b>{xp}</b><span>XP</span></div><span className="local-save-label">Saved on this device</span></div></header>
        <div className="page-wrap">
          {view === 'home' && <section className="dashboard">
            <div className="welcome-row"><div><p className="eyebrow">{greeting.toUpperCase()} · YOUR NEXT CHAPTER</p><h1>A little learning.<br/><span>A lot of possibility.</span></h1><p className="intro">Build real-world confidence in Indian languages, one short lesson at a time.</p></div><div className="hero-art"><div className="sun-shape"/><div className="speech speech-one">నమస్తే</div><div className="speech speech-two">வணக்கம்</div><div className="speech speech-three">নমস্কার</div><div className="hero-book"><BookOpen size={42}/></div></div></div>
            <div className="section-heading"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Your learning journey</h2></div><button className="text-link" onClick={() => setView('learn')}>View path <ChevronRight size={16}/></button></div>
            <div className="journey-card"><div className="journey-left"><div className="course-icon">{selected.flag}</div><div><div className="course-kicker">LEARNING {selected.name.toUpperCase()}</div><h3>{selected.name} foundations</h3><p>Greetings, introductions and everyday essentials</p><div className="progress-line"><span style={{width: progress + '%'}}/></div><small>{completed} of 4 lessons completed</small></div></div><div className="journey-right"><span className="level-tag">BEGINNER · UNIT 1</span>{course ? <button className="primary-button" onClick={() => startLesson(Math.min(completed, course.length - 1))}>{completed ? 'Continue learning' : 'Start first lesson'} <ChevronRight size={17}/></button> : <button className="primary-button" onClick={() => setView('languages')}>Explore course status <ChevronRight size={17}/></button>}</div></div>
            <div className="lower-grid"><div className="section-card"><div className="section-heading compact"><div><p className="eyebrow">YOUR DAILY PRACTICE</p><h2>Small steps count</h2></div><div className="target-icon"><Target size={20}/></div></div><p className="muted">A few focused minutes each day can help you remember more and speak with greater confidence.</p><div className="daily-goal"><div><strong>Daily goal</strong><small>One short lesson</small></div><span className="goal-count">{completed > 0 ? 'On your way' : 'Not started'}</span></div></div><div className="section-card xp-card"><div className="trophy-art"><Trophy size={28}/></div><p className="eyebrow">YOUR LEARNING POINTS</p><div className="big-number">{xp} <small>XP</small></div><p className="muted">Earn 30 XP each time you finish a lesson.</p></div></div>
          </section>}
          {view === 'learn' && <section><p className="eyebrow">YOUR COURSE MAP</p><h1 className="page-title">Learning path</h1><p className="intro">A structured route from first words to confident everyday conversations.</p><div className="path-card"><div className="path-head"><div className="course-icon">{selected.flag}</div><div><span className="course-kicker">{selected.name.toUpperCase()} · BEGINNER</span><h2>Start with the essentials</h2></div></div>{course.map((item,i)=><div className="path-unit" key={item.title}><div className={i===0?'unit-number current':'unit-number'}>{String(i+1).padStart(2,'0')}</div><div className="unit-copy"><strong>{item.title}</strong><small>3 quick exercises · about 3–5 minutes</small></div><button className="outline-button" onClick={()=>startLesson(i)}>{i < completed ? 'Review' : 'Start'} <ChevronRight size={15}/></button></div>)}</div></section>}
          {view === 'languages' && <section><p className="eyebrow">11 LANGUAGES · ONE PLACE TO BEGIN</p><h1 className="page-title">Choose your language</h1><p className="intro">Select the language you want to learn. Each course will be taught through clear English explanations.</p><div className="language-grid">{languages.map(item=><button key={item.code} className={language===item.code?'language-card selected':'language-card'} onClick={()=>chooseLanguage(item.code)}><span className="language-glyph">{item.flag}</span><span className="language-name">{item.name}</span><span className="native-name">{item.native}</span><span className={item.status==='preview'?'status-pill preview':'status-pill'}>4 beginner lessons</span>{language===item.code && <span className="selected-check"><Check size={14}/></span>}</button>)}</div><p className="note-line">Each language now includes four beginner lessons with native script, a pronunciation guide and English meaning. The first content pass needs review by fluent speakers, especially for regional usage and transliteration.</p></section>}
          {view === 'profile' && <section><p className="eyebrow">YOUR PROGRESS</p><h1 className="page-title">Every lesson moves you forward.</h1><p className="intro">Your lesson progress and XP are saved in this browser on this device.</p><div className="profile-stats"><div className="section-card"><span className="eyebrow">LESSONS COMPLETED</span><div className="big-number">{completed}</div></div><div className="section-card"><span className="eyebrow">TOTAL XP EARNED</span><div className="big-number">{xp}</div></div><div className="section-card"><span className="eyebrow">CURRENT COURSE</span><div className="profile-language">{selected.native} <small>{selected.name}</small></div></div></div><div className="section-card privacy-note"><strong>About this preview</strong><p className="muted">Progress is stored in this browser only. Accounts, cloud sync and cross-device progress will be added when the backend is connected.</p></div></section>}
          <footer className="page-footer">Bhasha <span>·</span> Learn with curiosity. Speak with confidence.</footer>
        </div>
      </main>
      
      {lessonOpen && question && <div className="modal-backdrop"><div className="lesson-modal"><div className="lesson-top"><button className="icon-button" onClick={()=>setLessonOpen(false)} aria-label="Close lesson"><X/></button><div className="lesson-progress"><span style={{width: ((questionIndex+1)/totalQuestions*100)+'%'}}/></div><span className="question-count">{questionIndex+1}/{totalQuestions}</span></div><div className="lesson-content"><span className="lesson-label">LESSON {lessonIndex + 1} · {lesson?.title.toUpperCase()}</span><h2>{question.prompt}</h2><p className="lesson-hint"><Headphones size={16}/> {question.hint}</p>{question.type === 'word_order' ? <div className="word-order-area"><div className="word-answer" aria-live="polite">{selectedWords.length ? selectedWords.join(' ') : 'Tap the words in the correct order'}</div><div className="word-bank">{question.options.map(word=><button key={word} disabled={checked || selectedWords.includes(word)} className={selectedWords.includes(word)?'word-chip used':'word-chip'} onClick={()=>setSelectedWords(current=>[...current,word])}>{word}</button>)}</div><button className="reset-words" disabled={checked || selectedWords.length===0} onClick={()=>setSelectedWords([])}>Clear answer</button></div> : <div className="answer-list">{question.options.map(option=><button key={option} disabled={checked} className={checked && option===question.answer?'answer-option right':checked && option===choice?'answer-option wrong':'answer-option'} onClick={()=>setChoice(option)}><span className="answer-radio">{checked && option===question.answer ? <Check size={15}/> : String.fromCharCode(65+question.options.indexOf(option))}</span>{option}</button>)}</div>}{checked && <div className={correct?'feedback correct':'feedback incorrect'}><strong>{correct?'That’s right.':'Not quite.'}</strong><p>{question.explanation}</p></div>}</div><div className="lesson-bottom">{!checked ? <button className="primary-button full" disabled={question.type === 'word_order' ? selectedWords.length !== question.options.length : !choice} onClick={()=>setChecked(true)}>Check answer</button> : <button className="primary-button full" onClick={nextQuestion}>{questionIndex===totalQuestions-1?'Finish lesson':'Continue'} <ChevronRight size={17}/></button>}</div></div></div>}
    </div>
  );
}
