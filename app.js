(() => {
  'use strict';

  const STORAGE_KEY = 'swallow_state_v1';
  const DAILY_GOAL_XP = 50;
  const LANGS = ['uz', 'en', 'ru'];
  const UI = {
    uz: {
      daysShort: 'kun', workspace: 'O‘QUV MAYDONI', navHome: 'Bosh sahifa', navMap: 'O‘quv xaritasi', navMapShort: 'Darslar', navMistakes: 'Xatolar daftari', navMistakesShort: 'Xatolar', navRank: 'Mahalliy reyting', navSettings: 'Sozlamalar', navProfile: 'Profil', sidebarTipTitle: 'Har kuni oz-ozdan.', sidebarTipBody: 'Kichik qadamlar katta natijaga olib boradi.',
      welcome: 'Xush kelibsiz', heroTitle: 'Python’ni o‘zbek tilida o‘rganing.', heroAccent: 'Har kuni bir qadam.', heroText: 'Asoslardan boshlab haqiqiy dasturlash fikrlashigacha. O‘rganing, mashq qiling va o‘z loyihalaringizni yarating.', start: 'Darsni boshlash', openMap: 'Xaritani ko‘rish', learning: '24 ta puxta dars', languages: '3 ta til', theoryFirst: 'Avval nazariya, keyin amaliyot', todayGoal: 'Bugungi maqsad', goalDesc: 'Kunlik 50 XP marrasiga yeting.', goalLeft: 'Bugun yana', xpToGo: 'XP kerak', goalDone: 'Kunlik maqsad bajarildi', quickXp: 'Jami tajriba', quickLessons: 'Tugatilgan darslar', quickMistakes: 'Ko‘rib chiqiladigan xatolar', nextLesson: 'Keyingi dars', nextDesc: 'O‘rganishni davom ettiring.', continue: 'Davom etish', allUnits: 'O‘quv bo‘limlari', allUnitsDesc: '24 dars, 6 bo‘lim. Har bir dars nazariya va 8 ta mashqdan iborat.', viewAll: 'Hammasini ko‘rish', unit: 'Bo‘lim', lesson: 'Dars', lessons: 'dars', completed: 'Tugallangan', active: 'Faol', locked: 'Yopiq', progress: 'Jarayon', mapTitle: 'O‘quv xaritasi', mapDesc: 'Har bir bosqichni ketma-ket o‘ting. Keyingi dars avvalgisini yakunlaganingizdan so‘ng ochiladi.', keyDone: 'Tugallangan', keyActive: 'Hozirgi dars', keyLocked: 'Hali ochilmagan', theory: 'Nazariya', theoryStep: 'Nazariya qadami', mental: 'Mental model', codeWalk: 'Kod tahlili', pitfalls: 'Ko‘p uchraydigan xatolar', syntax: 'Sintaksis qoidasi', example: 'Namuna natijasi', back: 'Orqaga', next: 'Keyingi', startPractice: 'Mashqlarni boshlash', notes: 'Konspekt', practice: 'Amaliyot', question: 'Savol', of: '/', choose: 'To‘g‘ri javobni tanlang', build: 'Kod bloklarini yig‘ing', fix: 'Xatoni tuzating', preview: 'Natijani ko‘rish', previewDesc: 'Python kodini ishga tushiring', check: 'Javobni tekshirish', nextQuestion: 'Keyingi savol', removeToken: 'Tanlangan blokni olib tashlash', output: 'Natija oynasi', outputReady: 'Natija shu yerda ko‘rinadi.', runPython: 'Python ishga tushmoqda…', runtimeNeedsNet: 'Python muhiti birinchi marta yuklanishi uchun internet kerak.', runFailed: 'Kod bajarilmadi', correct: 'To‘g‘ri javob!', incorrect: 'Hali to‘g‘ri emas', explanation: 'Tushuntirish', hearts: 'Jonlar', noHearts: 'Jonlar tugadi. Xatolar daftarini ko‘rib chiqing yoki konspektni qayta o‘qing.', resultTitle: 'Ajoyib natija!', resultDesc: 'Bugungi mashg‘ulot yakunlandi.', earned: 'Olingan XP', accuracy: 'Aniqlik', questions: 'Savollar', backHome: 'Bosh sahifaga', mistakesTitle: 'Xatolar daftari', mistakesDesc: 'Oldin qiyin bo‘lgan savollarni qayta ishlang. Har bir xato — yangi tushuncha uchun imkoniyat.', review: 'Qayta ishlash', emptyMistakes: 'Hozircha xatolar yo‘q', emptyMistakesDesc: 'Mashqlarni bajarganingizda xato savollar shu yerda saqlanadi. O‘rganishni davom ettiring.', goLearn: 'Darslarga o‘tish', localRank: 'Mahalliy reyting', localRankDesc: 'Natijalar faqat shu qurilmada saqlanadi. Bu umumiy internet reytingi emas.', you: 'Siz', points: 'XP', profileTitle: 'Profil va sozlamalar', profileDesc: 'Ilova ko‘rinishi va o‘qish tilini sozlang.', displayName: 'Ismingiz', language: 'Ilova tili', theme: 'Ko‘rinish', light: 'Yorug‘', dark: 'Qorong‘i', save: 'Saqlash', saved: 'Saqlandi', achievements: 'Yutuqlar', badgeFirst: 'Birinchi qadam', badgeFirstDesc: 'Birinchi darsni yakunlang.', badgeStreak: 'Izchillik', badgeStreakDesc: 'Uch kun ketma-ket shug‘ullaning.', badgeXp: 'Tajriba yig‘uvchi', badgeXpDesc: '100 XP to‘plang.', badgeUnit: 'Bo‘lim ustasi', badgeUnitDesc: 'Bitta bo‘limni yakunlang.', unlocked: 'Ochildi', notUnlocked: 'Hali yopiq', notesTitle: 'Dars konspekti', close: 'Yopish', unitDone: 'Bo‘lim yakunlandi', lessonDone: 'Dars yakunlandi', unlockNext: 'Keyingi dars ochildi.', noLesson: 'Dars topilmadi', loading: 'Yuklanmoqda', dayStreak: 'Kunlik seriya', level: 'Daraja', beginner: 'Boshlovchi', developer: 'Dasturchi', reset: 'Mahalliy progressni tozalash', resetConfirm: 'Barcha XP, darslar va xatolar shu qurilmadan o‘chiriladi. Davom etasizmi?', cancel: 'Bekor qilish', confirm: 'Tozalash', previewFallback: 'Namuna natija (Python muhiti hozircha ulanmagan).', code: 'Kod', lessonCount: '8 ta mashq', dailyComplete: 'Maqsad bajarildi', localOnly: 'Qurilmada saqlanadi'
    },
    en: {
      daysShort: 'days', workspace: 'LEARNING SPACE', navHome: 'Home', navMap: 'Learning path', navMapShort: 'Lessons', navMistakes: 'Mistakes notebook', navMistakesShort: 'Mistakes', navRank: 'Local leaderboard', navSettings: 'Settings', navProfile: 'Profile', sidebarTipTitle: 'A little every day.', sidebarTipBody: 'Small steps lead to meaningful progress.',
      welcome: 'Welcome back', heroTitle: 'Learn Python in your language.', heroAccent: 'One step every day.', heroText: 'Start with the fundamentals and grow into real programming thinking. Learn, practise and create your own projects.', start: 'Start learning', openMap: 'View learning path', learning: '24 structured lessons', languages: '3 languages', theoryFirst: 'Theory first, then practice', todayGoal: 'Today’s goal', goalDesc: 'Reach your daily target of 50 XP.', goalLeft: 'Only', xpToGo: 'XP to go', goalDone: 'Daily goal completed', quickXp: 'Total experience', quickLessons: 'Lessons completed', quickMistakes: 'Mistakes to review', nextLesson: 'Continue learning', nextDesc: 'Pick up where you left off.', continue: 'Continue', allUnits: 'Learning units', allUnitsDesc: '24 lessons across 6 units. Each lesson includes theory and 8 exercises.', viewAll: 'View all', unit: 'Unit', lesson: 'Lesson', lessons: 'lessons', completed: 'Completed', active: 'Active', locked: 'Locked', progress: 'Progress', mapTitle: 'Learning path', mapDesc: 'Move through each step in order. The next lesson unlocks after you complete the previous one.', keyDone: 'Completed', keyActive: 'Current lesson', keyLocked: 'Not unlocked', theory: 'Theory', theoryStep: 'Theory step', mental: 'Mental model', codeWalk: 'Code walkthrough', pitfalls: 'Common pitfalls', syntax: 'Syntax rule', example: 'Example output', back: 'Back', next: 'Next', startPractice: 'Start practice', notes: 'Lesson notes', practice: 'Practice', question: 'Question', of: 'of', choose: 'Choose the correct answer', build: 'Assemble the code blocks', fix: 'Fix the code', preview: 'Preview output', previewDesc: 'Run the Python code', check: 'Check answer', nextQuestion: 'Next question', removeToken: 'Remove selected block', output: 'Output preview', outputReady: 'Your output will appear here.', runPython: 'Starting Python…', runtimeNeedsNet: 'An internet connection is required the first time the Python runtime loads.', runFailed: 'Code could not run', correct: 'Correct!', incorrect: 'Not quite', explanation: 'Explanation', hearts: 'Hearts', noHearts: 'You are out of hearts. Review your mistakes or revisit the lesson notes.', resultTitle: 'Great work!', resultDesc: 'Your learning session is complete.', earned: 'XP earned', accuracy: 'Accuracy', questions: 'Questions', backHome: 'Back to home', mistakesTitle: 'Mistakes notebook', mistakesDesc: 'Retry the questions that challenged you. Every mistake is a chance to understand something new.', review: 'Review', emptyMistakes: 'No mistakes yet', emptyMistakesDesc: 'Questions you miss during practice will be saved here. Keep learning.', goLearn: 'Go to lessons', localRank: 'Local leaderboard', localRankDesc: 'Results are stored on this device only. This is not a global online ranking.', you: 'You', points: 'XP', profileTitle: 'Profile and settings', profileDesc: 'Adjust the appearance and learning language.', displayName: 'Your name', language: 'App language', theme: 'Appearance', light: 'Light', dark: 'Dark', save: 'Save', saved: 'Saved', achievements: 'Achievements', badgeFirst: 'First step', badgeFirstDesc: 'Complete your first lesson.', badgeStreak: 'Consistency', badgeStreakDesc: 'Study three days in a row.', badgeXp: 'XP collector', badgeXpDesc: 'Earn 100 XP.', badgeUnit: 'Unit master', badgeUnitDesc: 'Complete one unit.', unlocked: 'Unlocked', notUnlocked: 'Locked', notesTitle: 'Lesson notes', close: 'Close', unitDone: 'Unit completed', lessonDone: 'Lesson completed', unlockNext: 'The next lesson is now unlocked.', noLesson: 'Lesson not found', loading: 'Loading', dayStreak: 'Daily streak', level: 'Level', beginner: 'Beginner', developer: 'Developer', reset: 'Reset local progress', resetConfirm: 'This deletes XP, lessons and mistakes from this device. Continue?', cancel: 'Cancel', confirm: 'Reset', previewFallback: 'Sample output (Python runtime is not connected yet).', code: 'Code', lessonCount: '8 exercises', dailyComplete: 'Goal completed', localOnly: 'Saved on this device'
    },
    ru: {
      daysShort: 'дн.', workspace: 'ОБУЧЕНИЕ', navHome: 'Главная', navMap: 'Карта обучения', navMapShort: 'Уроки', navMistakes: 'Тетрадь ошибок', navMistakesShort: 'Ошибки', navRank: 'Локальный рейтинг', navSettings: 'Настройки', navProfile: 'Профиль', sidebarTipTitle: 'Понемногу каждый день.', sidebarTipBody: 'Маленькие шаги ведут к большому результату.',
      welcome: 'С возвращением', heroTitle: 'Изучайте Python на удобном языке.', heroAccent: 'Один шаг каждый день.', heroText: 'От основ до настоящего алгоритмического мышления. Учитесь, практикуйтесь и создавайте собственные проекты.', start: 'Начать урок', openMap: 'Открыть карту', learning: '24 продуманных урока', languages: '3 языка', theoryFirst: 'Сначала теория, затем практика', todayGoal: 'Цель на сегодня', goalDesc: 'Достигните ежедневной цели — 50 XP.', goalLeft: 'Осталось', xpToGo: 'XP', goalDone: 'Дневная цель выполнена', quickXp: 'Всего опыта', quickLessons: 'Завершено уроков', quickMistakes: 'Ошибки для повторения', nextLesson: 'Следующий урок', nextDesc: 'Продолжайте обучение.', continue: 'Продолжить', allUnits: 'Разделы курса', allUnitsDesc: '24 урока в 6 разделах. В каждом уроке теория и 8 упражнений.', viewAll: 'Все разделы', unit: 'Раздел', lesson: 'Урок', lessons: 'уроков', completed: 'Завершено', active: 'Текущий', locked: 'Закрыт', progress: 'Прогресс', mapTitle: 'Карта обучения', mapDesc: 'Проходите этапы по порядку. Следующий урок откроется после завершения предыдущего.', keyDone: 'Завершён', keyActive: 'Текущий урок', keyLocked: 'Ещё не открыт', theory: 'Теория', theoryStep: 'Шаг теории', mental: 'Модель понимания', codeWalk: 'Разбор кода', pitfalls: 'Частые ошибки', syntax: 'Правило синтаксиса', example: 'Пример результата', back: 'Назад', next: 'Далее', startPractice: 'Начать практику', notes: 'Конспект', practice: 'Практика', question: 'Вопрос', of: 'из', choose: 'Выберите правильный ответ', build: 'Соберите блоки кода', fix: 'Исправьте код', preview: 'Показать результат', previewDesc: 'Запустить код Python', check: 'Проверить ответ', nextQuestion: 'Следующий вопрос', removeToken: 'Убрать выбранный блок', output: 'Результат выполнения', outputReady: 'Результат появится здесь.', runPython: 'Запуск Python…', runtimeNeedsNet: 'При первой загрузке среды Python требуется интернет.', runFailed: 'Не удалось выполнить код', correct: 'Верно!', incorrect: 'Пока неверно', explanation: 'Объяснение', hearts: 'Жизни', noHearts: 'Жизни закончились. Повторите ошибки или перечитайте конспект.', resultTitle: 'Отличная работа!', resultDesc: 'Занятие завершено.', earned: 'Получено XP', accuracy: 'Точность', questions: 'Вопросы', backHome: 'На главную', mistakesTitle: 'Тетрадь ошибок', mistakesDesc: 'Повторите вопросы, которые вызвали трудности. Каждая ошибка помогает лучше понять тему.', review: 'Повторить', emptyMistakes: 'Ошибок пока нет', emptyMistakesDesc: 'Ошибочные ответы будут сохранены здесь. Продолжайте учиться.', goLearn: 'К урокам', localRank: 'Локальный рейтинг', localRankDesc: 'Результаты хранятся только на этом устройстве. Это не общий онлайн-рейтинг.', you: 'Вы', points: 'XP', profileTitle: 'Профиль и настройки', profileDesc: 'Настройте внешний вид и язык обучения.', displayName: 'Ваше имя', language: 'Язык приложения', theme: 'Оформление', light: 'Светлая', dark: 'Тёмная', save: 'Сохранить', saved: 'Сохранено', achievements: 'Достижения', badgeFirst: 'Первый шаг', badgeFirstDesc: 'Завершите первый урок.', badgeStreak: 'Постоянство', badgeStreakDesc: 'Занимайтесь три дня подряд.', badgeXp: 'Коллекционер XP', badgeXpDesc: 'Наберите 100 XP.', badgeUnit: 'Мастер раздела', badgeUnitDesc: 'Завершите один раздел.', unlocked: 'Открыто', notUnlocked: 'Закрыто', notesTitle: 'Конспект урока', close: 'Закрыть', unitDone: 'Раздел завершён', lessonDone: 'Урок завершён', unlockNext: 'Следующий урок открыт.', noLesson: 'Урок не найден', loading: 'Загрузка', dayStreak: 'Серия дней', level: 'Уровень', beginner: 'Новичок', developer: 'Разработчик', reset: 'Сбросить локальный прогресс', resetConfirm: 'XP, уроки и ошибки будут удалены с этого устройства. Продолжить?', cancel: 'Отмена', confirm: 'Сбросить', previewFallback: 'Пример результата (среда Python пока не подключена).', code: 'Код', lessonCount: '8 упражнений', dailyComplete: 'Цель выполнена', localOnly: 'Сохранено на устройстве'
    }
  };

  const DEFAULT_STATE = {
    xp: 0, dailyXp: 0, dailyDate: '', streak: 0, lastStudyDate: '', hearts: 5,
    completedLessons: [], mistakes: [], badges: [], theme: 'light', language: 'uz',
    displayName: 'O‘rganuvchi', lastHeartTick: Date.now(), lastLessonId: 1
  };

  const readState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const merged = { ...DEFAULT_STATE, ...saved };
      if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
      if (!Array.isArray(merged.mistakes)) merged.mistakes = [];
      if (!Array.isArray(merged.badges)) merged.badges = [];
      if (saved.completedUnits && !saved.completedLessons) merged.completedLessons = [];
      return merged;
    } catch {
      return { ...DEFAULT_STATE };
    }
  };

  let state = readState();
  let currentPage = 'home';
  let currentLesson = null;
  let theoryIndex = 0;
  let practiceQuestions = [];
  let questionIndex = 0;
  let sessionCorrect = 0;
  let sessionXp = 0;
  let selectedOption = null;
  let selectedTokens = [];
  let answerChecked = false;
  let previewWorker = null;
  let previewTimer = null;
  let previewId = 0;
  let audioContext = null;

  const $ = (id) => document.getElementById(id);
  const lang = () => LANGS.includes(state.language) ? state.language : 'uz';
  const tr = (value) => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang()] ?? value.uz ?? value.en ?? '';
  };
  const t = (key) => UI[lang()][key] ?? UI.uz[key] ?? key;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const format = (n) => new Intl.NumberFormat(lang()).format(n);
  const localDate = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const dateYesterday = () => {
    const d = new Date(); d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const saveState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { toast('Storage is unavailable'); }
  };
  const allLessons = () => window.SWALLOW_LESSONS || [];
  const getLesson = (id) => allLessons().find((lesson) => lesson.id === Number(id));
  const completed = (id) => state.completedLessons.includes(Number(id));
  const activeLessonId = () => {
    const next = allLessons().find((lesson) => !completed(lesson.id));
    return next ? next.id : 24;
  };
  const isUnlocked = (id) => Number(id) === 1 || completed(Number(id) - 1);
  const unitLessons = (unitId) => allLessons().filter((lesson) => lesson.unit === Number(unitId));
  const completedInUnit = (unitId) => unitLessons(unitId).filter((lesson) => completed(lesson.id)).length;

  function icon(name, size = 20) {
    const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const shapes = {
      home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
      map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15m6-12v15"/>',
      book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 4.5v17M8 6h8m-8 4h8"/>',
      trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1A1.7 1.7 0 0 0 4.2 12H4a1.7 1.7 0 1 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 1 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
      flame: '<path d="M12 22c4.4 0 7-2.9 7-6.6 0-3.2-2-5.2-4.7-8.4.1 2.6-1.1 3.8-2.1 4.3C12 7.4 9.5 4.6 8 3c.2 4.4-3 7.1-3 11.9C5 18.8 7.8 22 12 22Z"/><path d="M12 22c-1.8-1-2.5-2.3-2.5-3.8 0-1.4.7-2.5 2.3-4 0 1.5 1.2 2.1 2 3.2.8 1.2.2 3.4-1.8 4.6Z"/>',
      heart: '<path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/>',
      lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      play: '<path d="m8 5 11 7-11 7Z"/>',
      arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
      chevron: '<path d="m9 18 6-6-6-6"/>',
      back: '<path d="m15 18-6-6 6-6M9 12h11"/>',
      code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>',
      moon: '<path d="M20.5 14.5A8 8 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
      terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
      medal: '<circle cx="12" cy="8" r="5"/><path d="m8.2 12-2 9 5.8-3 5.8 3-2-9"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.4-3"/>',
      bookOpen: '<path d="M12 7v14m0-14C9.5 4.8 6 4 3 5v13c3-1 6.5-.2 9 2m0-13c2.5-2.2 6-3 9-2v13c-3-1-6.5-.2-9 2"/>'
    };
    return `<svg ${common}>${shapes[name] || shapes.star}</svg>`;
  }

  function windowChrome() {
    return '<svg width="48" height="12" viewBox="0 0 48 12" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="#E87979"/><circle cx="24" cy="6" r="4" fill="#EAB85E"/><circle cx="42" cy="6" r="4" fill="#65C98A"/></svg>';
  }

  function getMascotSVG(mood = 'greeting', size = 160) {
    const wing = mood === 'celebrate'
      ? 'M178 291C115 230 83 157 75 103C151 135 220 194 268 259C237 268 205 281 178 291Z'
      : mood === 'encouraging'
        ? 'M177 302C125 256 95 203 85 151C154 171 217 219 264 271C232 281 202 293 177 302Z'
        : 'M178 291C119 242 88 174 78 112C151 142 216 197 267 259C236 270 205 282 178 291Z';
    const eye = mood === 'happy' || mood === 'celebrate'
      ? '<path d="M350 224q10-11 20 0" fill="none" stroke="#0B172B" stroke-width="5" stroke-linecap="round"/>'
      : '<ellipse cx="359" cy="222" rx="6.5" ry="8" fill="#081426"/><circle cx="361" cy="219" r="2.5" fill="#FFFFFF"/>';
    const expression = mood === 'encouraging'
      ? '<path d="M346 207q13-8 25-1" fill="none" stroke="#53657D" stroke-width="3.5" stroke-linecap="round"/>'
      : '';
    const celebration = mood === 'celebrate'
      ? '<path d="M77 118l-16-18m34 3 4-24m332 56 20-13m-4 34 23 2" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>'
      : '';
    return `<svg viewBox="0 0 512 512" width="${size}" height="${size}" role="img" aria-label="SWALLOW ${mood}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sw-body-${mood}" x1="170" y1="220" x2="370" y2="390" gradientUnits="userSpaceOnUse"><stop stop-color="#263F63"/><stop offset="1" stop-color="#0B172B"/></linearGradient>
        <linearGradient id="sw-wing-${mood}" x1="110" y1="130" x2="280" y2="300" gradientUnits="userSpaceOnUse"><stop stop-color="#304D75"/><stop offset="1" stop-color="#101F38"/></linearGradient>
      </defs>
      <path d="M183 337C128 376 91 425 54 478C119 456 172 423 238 374C224 355 205 343 183 337Z" fill="#0B172B" stroke="#263F63" stroke-width="3" stroke-linejoin="round"/>
      <path d="M207 350C190 398 188 439 196 477C232 448 278 416 328 388C278 381 238 368 207 350Z" fill="#172B4A" stroke="#263F63" stroke-width="3" stroke-linejoin="round"/>
      <path d="M126 302C159 244 232 216 301 235C337 245 358 265 385 263C402 262 416 253 434 239C421 276 394 304 354 320C337 361 297 389 249 394C201 399 158 376 135 341C124 325 120 313 126 302Z" fill="url(#sw-body-${mood})" stroke="#30496B" stroke-width="3" stroke-linejoin="round"/>
      <path d="${wing}" fill="url(#sw-wing-${mood})" stroke="#405C82" stroke-width="3" stroke-linejoin="round"/>
      <path d="M286 307C309 292 342 294 360 316C356 351 327 377 291 382C268 378 250 364 241 345C254 326 269 315 286 307Z" fill="#F8FAFC"/>
      <path d="M325 248C342 238 362 244 372 260C363 282 344 295 320 298C326 279 328 262 325 248Z" fill="#B45335"/>
      <path d="M329 190C346 174 371 177 389 194C406 210 408 236 395 255C381 275 355 281 334 270C314 260 305 238 311 217C314 206 320 197 329 190Z" fill="#12223D" stroke="#30496B" stroke-width="3"/>
      <path d="M394 222L465 243L397 267C387 254 386 236 394 222Z" fill="#F59E0B" stroke="#C47A08" stroke-width="3" stroke-linejoin="round"/>
      ${eye}${expression}
      <path d="M292 202L306 158L391 158L408 202Z" fill="#101827" stroke="#DCE6F3" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M286 199H414L421 216H279Z" fill="#080F1C" stroke="#E2E8F0" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M291 209H409" fill="none" stroke="#F8FAFC" stroke-width="2.5"/>
      <path d="M307 207C298 198 301 185 312 182C322 190 320 200 307 207ZM333 204C324 195 327 181 339 178C349 187 346 198 333 204ZM361 204C374 195 371 181 359 178C349 187 352 198 361 204ZM388 207C397 198 394 185 383 182C373 190 375 200 388 207Z" fill="#F8FAFC"/>
      <path d="M300 213l5-5 5 5m23 0 5-5 5 5m23 0 5-5 5 5m23 0 5-5 5 5" fill="none" stroke="#F8FAFC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${celebration}
    </svg>`;
  }

  function toast(message) {
    const region = $('toast-region');
    if (!region) return;
    const item = document.createElement('div');
    item.className = 'toast-message';
    item.textContent = message;
    region.appendChild(item);
    region.classList.add('show');
    setTimeout(() => { item.remove(); if (!region.children.length) region.classList.remove('show'); }, 2600);
  }

  function updateStreak() {
    const today = localDate();
    if (state.lastStudyDate !== today) {
      state.streak = state.lastStudyDate === dateYesterday() ? Math.max(1, state.streak + 1) : 1;
      state.lastStudyDate = today;
    }
    if (state.dailyDate !== today) { state.dailyDate = today; state.dailyXp = 0; }
  }

  function recoverHearts() {
    const now = Date.now();
    const elapsed = Math.floor((now - Number(state.lastHeartTick || now)) / (30 * 60 * 1000));
    if (elapsed > 0 && state.hearts < 5) {
      state.hearts = Math.min(5, state.hearts + elapsed);
      state.lastHeartTick = Number(state.lastHeartTick || now) + elapsed * 30 * 60 * 1000;
      saveState();
    } else if (state.hearts >= 5) state.lastHeartTick = now;
  }

  function updateBadges() {
    const candidates = [
      ['first', state.completedLessons.length >= 1],
      ['streak', state.streak >= 3],
      ['xp', state.xp >= 100],
      ['unit', [1,2,3,4,5,6].some((id) => completedInUnit(id) === 4)]
    ];
    candidates.forEach(([id, condition]) => { if (condition && !state.badges.includes(id)) state.badges.push(id); });
  }

  function updateHeader() {
    recoverHearts();
    if ($('stat-streak')) $('stat-streak').textContent = format(state.streak);
    if ($('stat-xp')) $('stat-xp').textContent = format(state.xp);
    if ($('stat-hearts')) $('stat-hearts').textContent = format(state.hearts);
    if ($('mistake-count')) $('mistake-count').textContent = state.mistakes.length;
    if ($('streak-icon')) $('streak-icon').innerHTML = icon('flame', 17);
    if ($('xp-icon')) $('xp-icon').innerHTML = icon('star', 17);
    if ($('heart-icon')) $('heart-icon').innerHTML = icon('heart', 17);
    if ($('language-icon')) $('language-icon').innerHTML = icon('globe', 15);
    if ($('brand-mark')) $('brand-mark').innerHTML = getMascotSVG('greeting', 44);
    if ($('sidebar-mascot')) $('sidebar-mascot').innerHTML = getMascotSVG('encouraging', 86);
    if ($('language-trigger')) { $('language-trigger').innerHTML = `${lang().toUpperCase()} <span class=\"language-chevron\" aria-hidden=\"true\"></span>`; }
    if ($('theme-toggle')) { $('theme-toggle').innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 19); $('theme-toggle').setAttribute('aria-label', state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
    document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon || 'star', 19); });
    document.body.classList.toggle('theme-dark', state.theme === 'dark');
    document.documentElement.lang = lang();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (UI[lang()][key]) el.textContent = t(key);
    });
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    updateHeader();
    if (currentPage === 'profile') renderProfile();
  }

  function setPage(page) {
    currentPage = page;
    document.querySelectorAll('[data-view]').forEach((button) => {
      button.classList.toggle('active', button.dataset.view === page);
    });
    if (page === 'home') renderHome();
    if (page === 'map') renderMap();
    if (page === 'mistakes') renderMistakes();
    if (page === 'leaderboard') renderLeaderboard();
    if (page === 'profile') renderProfile();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function pageHeading(title, desc, eyebrow = 'SWALLOW / LEARN') {
    return `<div class="page-heading"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></div>`;
  }

  function goalRing() {
    const pct = Math.min(100, Math.round((state.dailyXp / DAILY_GOAL_XP) * 100));
    const circumference = 2 * Math.PI * 39;
    const offset = circumference * (1 - pct / 100);
    return `<div class="goal-ring"><svg viewBox="0 0 100 100" aria-label="${pct}%"><circle class="ring-track" cx="50" cy="50" r="39" fill="none" stroke-width="9"/><circle cx="50" cy="50" r="39" fill="none" stroke="var(--green)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="47" text-anchor="middle" class="ring-number">${pct}%</text><text x="50" y="61" text-anchor="middle" class="ring-label">${format(state.dailyXp)}/${DAILY_GOAL_XP}</text></svg></div>`;
  }

  function renderHome() {
    updateHeader();
    const next = getLesson(activeLessonId());
    const pct = Math.min(100, Math.round((state.dailyXp / DAILY_GOAL_XP) * 100));
    const greeting = state.displayName && state.displayName !== 'SWALLOW learner' ? state.displayName : t('welcome');
    $('main-content').innerHTML = `
      <section class="home-studio" aria-label="SWALLOW learning home">
        <div class="home-studio-copy">
          <span class="home-kicker">SWALLOW · LEARN. CODE. CREATE.</span>
          <p class="home-greeting">${esc(greeting)}</p>
          <h1>${esc(tr(next.title))}</h1>
          <p class="home-subtitle">${esc(tr(next.desc))}</p>
          <button class="btn btn-primary home-continue" type="button" data-lesson="${next.id}">${icon('play',17)} ${esc(t('start'))}</button>
          <div class="home-goal" aria-label="${pct}% ${esc(t('todayGoal'))}">
            <div class="home-goal-head"><span>${esc(t('todayGoal'))}</span><strong>${format(state.dailyXp)} / ${DAILY_GOAL_XP} XP</strong></div>
            <div class="home-goal-track"><span style="width:${pct}%"></span></div>
          </div>
        </div>
        <div class="home-studio-mascot" aria-hidden="true">${getMascotSVG('greeting',250)}</div>
      </section>`;
  }

  function renderMap() {
    updateHeader();
    const units = (window.SWALLOW_UNITS || []).map((unit) => {
      const lessons = unitLessons(unit.id);
      const count = completedInUnit(unit.id);
      const nodes = lessons.map((lesson, i) => {
        const done = completed(lesson.id);
        const unlocked = isUnlocked(lesson.id);
        const cls = done ? 'completed' : unlocked ? 'active' : 'locked';
        const iconName = done ? 'check' : unlocked ? 'play' : 'lock';
        const label = `${t('lesson')} ${lesson.id}: ${tr(lesson.title)}`;
        return `<div class="path-node-wrap"><button class="path-node ${cls}" type="button" data-lesson="${lesson.id}" ${unlocked ? '' : 'disabled'} aria-label="${esc(label)}">${icon(iconName,25)}<span class="node-number">${lesson.id}</span></button><div class="path-caption">${esc(tr(lesson.title))}</div></div>`;
      }).join('');
      const donePath = count === 4 ? 'path-done' : '';
      return `<section class="unit-map-card"><div class="unit-map-head"><span class="unit-map-index">${String(unit.id).padStart(2,'0')}</span><div><h3>${esc(tr(unit.title))}</h3><p>${count}/4 ${esc(t('completed').toLowerCase())}</p></div><div class="unit-map-progress">${Math.round(count/4*100)}%<div class="mini-progress"><span style="width:${count*25}%"></span></div></div></div><div class="path-scroll"><div class="path-canvas"><svg class="path-line" viewBox="0 0 590 156" preserveAspectRatio="none" aria-hidden="true"><path d="M73 89 C130 89 115 43 220 43 S315 115 368 115 S470 57 517 57"/><path class="${donePath}" d="M73 89 C130 89 115 43 220 43 S315 115 368 115 S470 57 517 57"/></svg><div class="path-nodes">${nodes}</div></div></div></section>`;
    }).join('');
    $('main-content').innerHTML = `${pageHeading(t('mapTitle'),t('mapDesc'))}<div class="map-intro-card"><div><strong>${esc(t('progress'))}: ${state.completedLessons.length}/24</strong><p>${esc(t('keyActive'))}: ${esc(tr(getLesson(activeLessonId())?.title || ''))}</p></div><div class="map-key"><span><i class="map-dot"></i>${esc(t('keyDone'))}</span><span><i class="map-dot active"></i>${esc(t('keyActive'))}</span><span><i class="map-dot locked"></i>${esc(t('keyLocked'))}</span></div></div>${units}`;
  }

  function renderBadgeCards() {
    const badges = [
      ['first','medal','badgeFirst','badgeFirstDesc'], ['streak','flame','badgeStreak','badgeStreakDesc'], ['xp','star','badgeXp','badgeXpDesc'], ['unit','trophy','badgeUnit','badgeUnitDesc']
    ];
    return badges.map(([id,ic,title,desc]) => {
      const unlocked = state.badges.includes(id);
      return `<div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}"><div class="achievement-mark">${icon(unlocked ? ic : 'lock',22)}</div><div><strong>${esc(t(title))}</strong><p>${esc(t(desc))}</p><small>${esc(unlocked ? t('unlocked') : t('notUnlocked'))}</small></div></div>`;
    }).join('');
  }

  function theorySteps(lesson) {
    const th = lesson.theory;
    const model = `<span class="theory-kicker">01 · ${esc(t('mental'))}</span><h2>${esc(t('mental'))}</h2><div class="mental-model"><p>${esc(tr(th.mental))}</p></div>`;
    const annotations = th.annotations.map((a, i) => `<div class="annotation-row"><span class="annotation-number">${i+1}</span><p>${esc(tr(a))}</p></div>`).join('');
    const code = `<span class="theory-kicker">02 · ${esc(t('codeWalk'))}</span><h2>${esc(t('codeWalk'))}</h2><div class="annotated-code"><div class="code-panel"><div class="code-panel-head">${windowChrome()}<span>${esc(t('code'))}</span></div><pre><code>${highlightPython(th.code)}</code></pre></div><div class="code-annotations">${annotations}</div></div>`;
    const pitfalls = `<span class="theory-kicker">03 · ${esc(t('pitfalls'))}</span><h2>${esc(t('pitfalls'))}</h2><div class="pitfall-list">${th.pitfalls.map((p) => `<div class="pitfall-item">${icon('target',16)}<span>${esc(tr(p))}</span></div>`).join('')}</div>`;
    const syntax = `<span class="theory-kicker">04 · ${esc(t('syntax'))}</span><h2>${esc(t('syntax'))}</h2><div class="syntax-rule"><small>${esc(t('syntax'))}</small><strong>${esc(tr(th.syntax))}</strong></div><div class="example-output"><span class="eyebrow">${esc(t('example'))}</span><div class="code-panel"><div class="code-panel-head">${windowChrome()}<span>${esc(t('code'))}</span></div><pre><code>${highlightPython(th.exampleCode)}</code></pre></div><div class="output-chip"><strong>OUTPUT</strong><pre>${esc(tr(th.exampleOutput))}</pre></div></div>`;
    return [model,code,pitfalls,syntax];
  }

  function highlightPython(code) {
    const source = String(code ?? '');
    const tokenPattern = /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|class|return|if|elif|else|for|while|in|not|and|or|True|False|None|try|except|finally|with|as|import|from|pass|break|continue)\b|\b(?:print|input|len|range|int|str|float|list|dict|set|tuple|open|type)\b(?=\s*\()|\b\d+(?:\.\d+)?\b)/g;
    let output = '';
    let last = 0;
    for (const match of source.matchAll(tokenPattern)) {
      output += esc(source.slice(last, match.index));
      const token = match[0];
      let cls = 'code-number';
      if (token.startsWith('#')) cls = 'code-comment';
      else if (token.startsWith('"') || token.startsWith("'")) cls = 'code-string';
      else if (/^(print|input|len|range|int|str|float|list|dict|set|tuple|open|type)$/.test(token)) cls = 'code-function';
      else if (/^[A-Za-z_]/.test(token)) cls = 'code-keyword';
      output += `<span class="${cls}">${esc(token)}</span>`;
      last = match.index + token.length;
    }
    return output + esc(source.slice(last));
  }

  function openLesson(id) {
    const lesson = getLesson(id);
    if (!lesson) return toast(t('noLesson'));
    if (!isUnlocked(lesson.id) && !completed(lesson.id)) return toast(t('keyLocked'));
    if (state.hearts <= 0) { toast(t('noHearts')); return; }
    currentLesson = lesson;
    state.lastLessonId = lesson.id;
    updateStreak();
    saveState();
    theoryIndex = 0;
    currentPage = 'theory';
    renderTheory();
  }

  function renderTheory() {
    updateHeader();
    const lesson = currentLesson;
    const steps = theorySteps(lesson);
    const pct = Math.round(((theoryIndex+1)/4)*100);
    const labels = [t('mental'),t('codeWalk'),t('pitfalls'),t('syntax')];
    $('main-content').innerHTML = `<section class="lesson-shell"><div class="lesson-topline"><button class="back-button" type="button" data-action="to-map">${icon('back')}</button><div class="lesson-topline-copy"><strong>${esc(t('unit'))} ${lesson.unit} · ${esc(t('lesson'))} ${lesson.id}</strong><small>${esc(tr(lesson.title))} · ${esc(t('theory'))}</small></div><div class="deck-progress">${steps.map((_,i)=>`<span class="${i<=theoryIndex?'done':''}"></span>`).join('')}</div></div><article class="theory-card"><div class="theory-card-top"><div><span class="eyebrow">${esc(t('theoryStep'))} ${theoryIndex+1}/4</span><h1>${esc(tr(lesson.title))}</h1><p>${esc(tr(lesson.desc))}</p></div>${getMascotSVG('greeting',90)}</div><div class="theory-card-body">${steps[theoryIndex]}</div><div class="theory-card-foot"><div><small>${pct}%</small><div class="mini-progress"><span style="width:${pct}%"></span></div></div><div class="hero-actions"><button class="btn btn-secondary" type="button" data-action="theory-back" ${theoryIndex===0?'disabled':''}>${esc(t('back'))}</button><button class="btn btn-primary" type="button" data-action="theory-next">${theoryIndex===3?esc(t('startPractice')):esc(t('next'))} ${icon('arrow',15)}</button></div></div></article></section>`;
  }

  function startPractice(questions = null, mistakeMode = false) {
    recoverHearts();
    if (state.hearts <= 0) return toast(t('noHearts'));
    practiceQuestions = questions || currentLesson.questions;
    questionIndex = 0;
    sessionCorrect = 0;
    sessionXp = 0;
    currentPage = 'practice';
    state.reviewingMistakes = mistakeMode;
    renderPractice();
  }

  function renderPractice() {
    updateHeader();
    const q = practiceQuestions[questionIndex];
    selectedOption = null;
    selectedTokens = [];
    answerChecked = false;
    if (!q) return finishLesson();
    const progress = Math.round(questionIndex / practiceQuestions.length * 100);
    const typeLabel = q.type === 'mcq' ? t('choose') : q.type === 'build' ? t('build') : t('fix');
    let interaction = '';
    if (q.type === 'mcq') {
      const options = q.options[lang()] || q.options.uz;
      interaction = `<div class="option-grid">${options.map((option,i)=>`<button class="option-button" type="button" data-option="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${esc(option)}</span></button>`).join('')}</div>`;
    } else if (q.type === 'build') {
      const tokenPool = q.tokens.map((text, index) => ({ text, index })).sort(() => Math.random() - .5);
      interaction = `<div class="builder-area"><div class="builder-answer" id="builder-answer"><span class="builder-placeholder">${esc(t('build'))}</span></div><div class="builder-bank">${tokenPool.map((item)=>`<button class="builder-token" type="button" data-token="${item.index}">${esc(item.text)}</button>`).join('')}</div></div>`;
    } else {
      interaction = `<label class="fix-label" for="fix-code">${esc(t('fix'))}</label><textarea class="fix-input" id="fix-code" spellcheck="false" autocapitalize="off">${esc(q.code || '')}</textarea>`;
    }
    $('main-content').innerHTML = `<section class="lesson-shell practice-shell"><div class="practice-progress"><button class="back-button" type="button" data-action="exit-practice">${icon('close')}</button><div class="mini-progress"><span style="width:${progress}%"></span></div><span class="practice-hearts">${icon('heart',15)} ${state.hearts}/5</span></div><article class="practice-card" id="practice-card"><div class="practice-card-head"><span class="question-type">${esc(t('practice'))} · ${esc(typeLabel)}</span><span class="question-number">${questionIndex+1} ${esc(t('of'))} ${practiceQuestions.length}</span></div><div class="practice-card-body"><div class="question-layout"><div><span class="eyebrow">${esc(t('unit'))} ${currentLesson?.unit || ''} · ${esc(t('lesson'))} ${currentLesson?.id || ''}</span><h1>${esc(tr(q.prompt))}</h1></div><div class="question-mascot">${getMascotSVG('greeting',86)}</div></div>${q.code?`<pre class="question-code"><code>${highlightPython(q.code)}</code></pre>`:''}<div id="practice-interaction">${interaction}</div><div class="practice-tools"><div class="practice-tools-left"><button class="btn btn-secondary" type="button" data-action="open-notes">${icon('bookOpen',15)} ${esc(t('notes'))}</button><button class="btn btn-secondary" type="button" data-action="preview">${icon('play',14)} ${esc(t('preview'))}</button></div><small>${esc(t('previewDesc'))}</small></div><div class="preview-output" id="preview-panel"><div class="preview-output-head"><strong>${icon('terminal',15)} ${esc(t('output'))}</strong><small>PYTHON</small></div><pre id="preview-text">${esc(t('outputReady'))}</pre></div><div class="feedback-panel" id="feedback-panel" hidden><strong id="feedback-heading"></strong><p id="feedback-explanation"></p></div></div><div class="practice-bottom"><span>${esc(t('question'))} ${questionIndex+1}/${practiceQuestions.length}</span><button class="btn btn-primary" id="check-answer" type="button" disabled>${esc(t('check'))} ${icon('arrow',15)}</button><button class="btn btn-primary" id="next-question" type="button" hidden>${esc(t('nextQuestion'))} ${icon('arrow',15)}</button></div></article></section>`;
    updateCheckAvailability();
  }

  function updateCheckAvailability() {
    const button = $('check-answer');
    if (!button) return;
    const q = practiceQuestions[questionIndex];
    let ready = false;
    if (q.type === 'mcq') ready = selectedOption !== null;
    if (q.type === 'build') ready = selectedTokens.length > 0;
    if (q.type === 'fix') ready = Boolean($('fix-code')?.value.trim());
    button.disabled = !ready;
  }

  function renderBuilderAnswer() {
    const zone = $('builder-answer');
    if (!zone) return;
    const q = practiceQuestions[questionIndex];
    zone.innerHTML = selectedTokens.length
      ? selectedTokens.map((index, i)=>`<button class="builder-token selected" type="button" data-remove-token="${i}" aria-label="${esc(t('removeToken'))}">${esc(q.tokens[index])}${icon('close',12)}</button>`).join('')
      : `<span class="builder-placeholder">${esc(t('build'))}</span>`;
    updateCheckAvailability();
  }

  function getUserAnswer(q) {
    if (q.type === 'mcq') return selectedOption;
    if (q.type === 'build') return selectedTokens;
    if (q.type === 'fix') return $('fix-code')?.value || '';
    return null;
  }

  function normalizeCode(s) { return String(s).replace(/\r/g,'').split('\n').map((line)=>line.replace(/[ \t]+$/g,'')).join('\n').trim(); }

  function checkAnswer() {
    if (answerChecked) return;
    const q = practiceQuestions[questionIndex];
    let correct = false;
    if (q.type === 'mcq') correct = selectedOption === q.answer;
    if (q.type === 'build') correct = JSON.stringify(selectedTokens) === JSON.stringify(q.answerOrder);
    if (q.type === 'fix') correct = normalizeCode($('fix-code')?.value) === normalizeCode(q.answer);
    answerChecked = true;
    const panel = $('feedback-panel');
    const heading = $('feedback-heading');
    const explanation = $('feedback-explanation');
    panel.hidden = false;
    panel.classList.add(correct ? 'success' : 'error');
    heading.textContent = correct ? t('correct') : t('incorrect');
    explanation.innerHTML = `<b>${esc(t('explanation'))}:</b> ${esc(tr(q.explanation))}`;
    $('check-answer').hidden = true;
    $('next-question').hidden = false;
    if (correct) {
      sessionCorrect++;
      sessionXp += 10;
      updateStreak();
      state.xp += 10;
      state.dailyXp += 10;
      if (state.dailyDate !== localDate()) { state.dailyDate = localDate(); state.dailyXp = 10; }
      state.mistakes = state.mistakes.filter((m) => !(m.lessonId === currentLesson?.id && tr(m.question?.prompt) === tr(q.prompt) && m.question?.type === q.type));
      playTone(true);
      if (questionIndex === practiceQuestions.length - 1) launchConfetti();
    } else {
      state.hearts = Math.max(0, state.hearts - 1);
      state.lastHeartTick = Date.now();
      playTone(false);
      $('practice-card').classList.add('shake');
      const mistake = { lessonId: currentLesson?.id || 0, questionId: questionIndex, question: q, savedAt: Date.now() };
      if (!state.mistakes.some((m) => m.lessonId === mistake.lessonId && m.questionId === mistake.questionId)) state.mistakes.push(mistake);
    }
    saveState();
    updateHeader();
    document.querySelectorAll('.option-button,.builder-token,.fix-input').forEach((el)=>el.disabled = true);
    if (q.type === 'mcq') {
      document.querySelectorAll('.option-button').forEach((el,i)=>{
        if (i === q.answer) el.classList.add('correct-choice');
        else if (i === selectedOption && !correct) el.classList.add('wrong-choice');
      });
    }
  }

  function nextQuestion() {
    questionIndex++;
    if (questionIndex < practiceQuestions.length) renderPractice();
    else finishLesson();
  }

  function finishLesson() {
    const lessonId = currentLesson?.id;
    const isReview = Boolean(state.reviewingMistakes);
    if (!isReview && lessonId && !completed(lessonId)) {
      state.completedLessons.push(lessonId);
      state.xp += 20;
      state.dailyXp += 20;
      sessionXp += 20;
      if (state.dailyDate !== localDate()) { state.dailyDate = localDate(); state.dailyXp = 20; }
    }
    updateBadges();
    saveState();
    renderResult(isReview);
  }

  function renderResult(isReview = false) {
    updateHeader();
    const total = practiceQuestions.length;
    const accuracy = total ? Math.round(sessionCorrect/total*100) : 0;
    $('main-content').innerHTML = `<section class="result-card"><div class="result-mascot">${getMascotSVG('celebrate',170)}</div><span class="eyebrow">SWALLOW · ${esc(t('lessonDone'))}</span><h1>${esc(t('resultTitle'))}</h1><p>${esc(t('resultDesc'))}</p><div class="result-stats"><div class="result-stat"><strong>${format(sessionXp)}</strong><span>${esc(t('earned'))}</span></div><div class="result-stat"><strong>${accuracy}%</strong><span>${esc(t('accuracy'))}</span></div><div class="result-stat"><strong>${sessionCorrect}/${total}</strong><span>${esc(t('questions'))}</span></div></div><div class="result-actions"><button class="btn btn-primary" type="button" data-action="result-home">${esc(t('backHome'))} ${icon('arrow',15)}</button>${!isReview && currentLesson?.id < 24 ? `<button class="btn btn-secondary" type="button" data-lesson="${currentLesson.id+1}">${esc(t('next'))} ${icon('chevron',15)}</button>` : ''}</div></section>`;
    currentPage = 'result';
  }

  function renderMistakes() {
    updateHeader();
    const list = state.mistakes;
    const content = list.length ? `<div class="mistakes-list">${list.map((m,index)=>{
      const lesson = getLesson(m.lessonId);
      const q = m.question || lesson?.questions?.[m.questionId];
      return `<div class="mistake-row"><div class="mistake-symbol">${icon('code',20)}</div><div class="mistake-copy"><strong>${esc(tr(q?.prompt) || t('question'))}</strong><p>${esc(lesson ? `${t('lesson')} ${lesson.id} · ${tr(lesson.title)}` : '')}</p></div><button class="btn btn-secondary" type="button" data-review="${index}">${esc(t('review'))} ${icon('arrow',14)}</button></div>`;
    }).join('')}</div>` : `<div class="empty-state">${getMascotSVG('encouraging',144)}<h2>${esc(t('emptyMistakes'))}</h2><p>${esc(t('emptyMistakesDesc'))}</p><button class="btn btn-primary" type="button" data-view="map">${esc(t('goLearn'))} ${icon('arrow',15)}</button></div>`;
    $('main-content').innerHTML = `${pageHeading(t('mistakesTitle'),t('mistakesDesc'))}${content}`;
  }

  function startMistakeReview(index) {
    const m = state.mistakes[index];
    if (!m) return;
    const lesson = getLesson(m.lessonId);
    if (!lesson) return;
    currentLesson = lesson;
    const list = state.mistakes.filter((entry)=>entry.lessonId === m.lessonId).map((entry)=>entry.question || lesson.questions[entry.questionId]).filter(Boolean);
    startPractice(list.length ? list : [m.question || lesson.questions[m.questionId]], true);
  }

  function renderLeaderboard() {
    updateHeader();
    const rows = [{ name: state.displayName || t('you'), xp: state.xp, you: true }];
    $('main-content').innerHTML = `${pageHeading(t('localRank'),t('localRankDesc'))}<section class="panel panel-pad"><div class="rank-card"><div class="rank-row you"><span class="rank-position">1</span><span class="rank-avatar">${icon('user',18)}</span><span class="rank-name"><strong>${esc(rows[0].name)}</strong><small>${esc(t('you'))} · ${esc(t('localOnly'))}</small></span><strong class="rank-xp">${format(rows[0].xp)} ${esc(t('points'))}</strong></div></div></section>`;
  }

  function renderProfile() {
    updateHeader();
    $('main-content').innerHTML = `${pageHeading(t('profileTitle'),t('profileDesc'))}<div class="settings-grid"><section class="setting-card"><h3>${icon('user',18)} ${esc(t('displayName'))}</h3><input class="setting-input" id="display-name" maxlength="28" value="${esc(state.displayName)}"><button class="btn btn-primary" type="button" data-action="save-profile">${esc(t('save'))}</button></section><section class="setting-card"><h3>${icon('globe',18)} ${esc(t('language'))}</h3><select class="setting-select" id="profile-language"><option value="uz">O‘zbekcha</option><option value="en">English</option><option value="ru">Русский</option></select><p>${esc(t('localOnly'))}</p></section><section class="setting-card"><h3>${icon('moon',18)} ${esc(t('theme'))}</h3><label class="setting-switch"><span>${esc(state.theme === 'dark' ? t('dark') : t('light'))}</span><button class="switch ${state.theme==='dark'?'on':''}" type="button" data-action="theme" aria-checked="${state.theme==='dark'}" role="switch" aria-label="${esc(t('theme'))}"><i></i></button></label></section><section class="setting-card"><h3>${icon('medal',18)} ${esc(t('achievements'))}</h3><p>${state.badges.length}/4 ${esc(t('unlocked').toLowerCase())}</p></section><section class="setting-card"><h3>${icon('refresh',18)} ${esc(t('reset'))}</h3><button class="btn btn-danger" type="button" data-action="reset-progress">${esc(t('reset'))}</button></section></div><div class="section-block"><div class="section-top"><div><h2>${esc(t('achievements'))}</h2></div></div><div class="badge-grid">${renderBadgeCards()}</div></div>`;
    $('profile-language').value = lang();
  }

  function openNotes() {
    if (!currentLesson) return;
    const th = currentLesson.theory;
    const modal = $('modal-root');
    modal.innerHTML = `<div class="modal-root" role="presentation"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="notes-heading"><div class="modal-head"><div><span class="eyebrow">${esc(t('theory'))}</span><h2 id="notes-heading">${esc(t('notesTitle'))} · ${esc(tr(currentLesson.title))}</h2></div><button class="icon-button" type="button" data-action="close-modal" aria-label="${esc(t('close'))}">${icon('close')}</button></div><div class="modal-body"><section class="notes-section"><h3>${esc(t('mental'))}</h3><p>${esc(tr(th.mental))}</p></section><section class="notes-section"><h3>${esc(t('codeWalk'))}</h3><pre class="notes-code">${esc(th.code)}</pre>${th.annotations.map((a)=>`<p>${esc(tr(a))}</p>`).join('')}</section><section class="notes-section"><h3>${esc(t('pitfalls'))}</h3>${th.pitfalls.map((a)=>`<p>${esc(tr(a))}</p>`).join('')}</section><section class="notes-section"><h3>${esc(t('syntax'))}</h3><p>${esc(tr(th.syntax))}</p><pre class="notes-code">${esc(th.exampleCode)}

${esc(tr(th.exampleOutput))}</pre></section></div><div class="modal-head"><button class="btn btn-primary" type="button" data-action="close-modal">${esc(t('close'))}</button></div></section></div>`;
  }

  function closeModal() { $('modal-root').innerHTML = ''; }

  function runPythonPreview() {
    const q = practiceQuestions[questionIndex];
    const panel = $('preview-panel');
    const output = $('preview-text');
    panel.classList.add('visible');
    output.textContent = t('runPython');
    let code = q.code || '';
    if (q.type === 'build') code = selectedTokens.map((i)=>q.tokens[i]).join('');
    if (q.type === 'fix') code = $('fix-code')?.value || '';
    if (!code.trim()) {
      output.textContent = tr(q.previewOutput) || t('outputReady');
      return;
    }
    if (previewWorker) previewWorker.terminate();
    clearTimeout(previewTimer);
    try {
      const worker = new Worker('./python-worker.js');
      previewWorker = worker;
      const id = ++previewId;
      worker.onmessage = (event) => {
        if (id !== previewId) return;
        clearTimeout(previewTimer);
        const data = event.data || {};
        if (data.type === 'ready') { worker.postMessage({ type: 'run', id, code }); return; }
        if (data.type === 'runtime-error') { output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`; worker.terminate(); previewWorker = null; return; }
        if (data.id !== id) return;
        output.textContent = data.error ? `${t('runFailed')}: ${data.error}` : (data.output || '(no output)');
        worker.terminate(); previewWorker = null;
      };
      worker.onerror = () => {
        output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`;
        worker.terminate(); previewWorker = null;
      };
      worker.postMessage({ type: 'init' });
      previewTimer = setTimeout(() => {
        if (previewWorker === worker) {
          output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`;
          worker.terminate(); previewWorker = null;
        }
      }, 45000);
    } catch {
      output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`;
    }
  }

  function playTone(success) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioContext = audioContext || new AudioCtx();
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = 'sine';
      osc.frequency.value = success ? 660 : 220;
      gain.gain.setValueAtTime(.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.065, audioContext.currentTime + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .18);
      osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + .19);
    } catch { /* Audio is optional on unsupported devices. */ }
  }

  function launchConfetti() {
    const host = $('confetti-layer');
    if (!host) return;
    host.innerHTML = Array.from({length:32},(_,i)=>`<i class="confetti-piece" style="--i:${i};--delay:${(i%8)*.04}s;--drift:${(i%2?1:-1)*(30+(i%5)*12)}px"></i>`).join('');
    setTimeout(()=>{ host.innerHTML=''; },1800);
  }

  function openResetModal() {
    $('modal-root').innerHTML = `<div class="modal-root"><section class="modal-card" role="dialog" aria-modal="true"><div class="modal-head"><h2>${esc(t('reset'))}</h2><button class="icon-button" data-action="close-modal" type="button">${icon('close')}</button></div><div class="modal-body"><p>${esc(t('resetConfirm'))}</p></div><div class="modal-head"><button class="btn btn-secondary" data-action="close-modal" type="button">${esc(t('cancel'))}</button><button class="btn btn-danger" data-action="confirm-reset" type="button">${esc(t('confirm'))}</button></div></section></div>`;
  }

  function handleAction(action) {
    if (action === 'continue') openLesson(activeLessonId());
    if (action === 'to-map') setPage('map');
    if (action === 'theory-back') { theoryIndex = Math.max(0,theoryIndex-1); renderTheory(); }
    if (action === 'theory-next') { if (theoryIndex < 3) { theoryIndex++; renderTheory(); } else startPractice(); }
    if (action === 'open-notes') openNotes();
    if (action === 'close-modal') closeModal();
    if (action === 'preview') runPythonPreview();
    if (action === 'exit-practice') setPage('map');
    if (action === 'result-home') setPage('home');
    if (action === 'save-profile') {
      state.displayName = $('display-name').value.trim().slice(0,28) || 'SWALLOW learner';
      if ($('profile-language')) state.language = $('profile-language').value;
      saveState(); updateHeader(); renderProfile(); toast(t('saved'));
    }
    if (action === 'theme') toggleTheme();
    if (action === 'reset-progress') openResetModal();
    if (action === 'confirm-reset') { closeModal(); localStorage.removeItem(STORAGE_KEY); state = { ...DEFAULT_STATE }; saveState(); setPage('home'); toast(t('saved')); }
  }

  document.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]');
    if (action) { handleAction(action.dataset.action); return; }
    const page = event.target.closest('[data-view]');
    if (page) { setPage(page.dataset.view); return; }
    const lesson = event.target.closest('[data-lesson]');
    if (lesson) { openLesson(Number(lesson.dataset.lesson)); return; }
    const unit = event.target.closest('[data-unit]');
    if (unit) { setPage('map'); return; }
    const option = event.target.closest('[data-option]');
    if (option && !answerChecked) {
      selectedOption = Number(option.dataset.option);
      document.querySelectorAll('.option-button').forEach((button)=>button.classList.toggle('selected',button===option));
      updateCheckAvailability(); return;
    }
    const token = event.target.closest('[data-token]');
    if (token && !answerChecked) {
      const index = Number(token.dataset.token);
      if (!selectedTokens.includes(index)) selectedTokens.push(index);
      token.disabled = true; renderBuilderAnswer(); return;
    }
    const remove = event.target.closest('[data-remove-token]');
    if (remove && !answerChecked) {
      selectedTokens.splice(Number(remove.dataset.removeToken),1);
      document.querySelectorAll('.builder-bank [data-token]').forEach((button)=>{ button.disabled = selectedTokens.includes(Number(button.dataset.token)); });
      renderBuilderAnswer(); return;
    }
    const review = event.target.closest('[data-review]');
    if (review) { startMistakeReview(Number(review.dataset.review)); return; }
    if (event.target.closest('#check-answer')) { checkAnswer(); return; }
    if (event.target.closest('#next-question')) { nextQuestion(); return; }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'fix-code') updateCheckAvailability();
  });
  function applyLanguage(language) {
    if (!LANGS.includes(language)) return;
    state.language = language;
    saveState();
    closeLanguageMenu();
    updateHeader();
    if (currentPage === 'home') renderHome();
    else if (currentPage === 'map') renderMap();
    else if (currentPage === 'theory') renderTheory();
    else if (currentPage === 'practice') renderPractice();
    else if (currentPage === 'mistakes') renderMistakes();
    else if (currentPage === 'leaderboard') renderLeaderboard();
    else if (currentPage === 'profile') renderProfile();
    else if (currentPage === 'result') renderResult(Boolean(state.reviewingMistakes));
  }

  function closeLanguageMenu() {
    const menu = $('language-menu');
    const trigger = $('language-trigger');
    if (menu) menu.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }

  function renderLanguageMenu() {
    const menu = $('language-menu');
    if (!menu) return;
    const labels = { uz: 'O‘zbekcha', en: 'English', ru: 'Русский' };
    menu.innerHTML = LANGS.map((language) => `<button class="language-option ${language === lang() ? 'active' : ''}" type="button" role="menuitemradio" aria-checked="${language === lang()}" data-language="${language}"><span class="language-option-code">${language.toUpperCase()}</span><span class="language-option-name">${labels[language]}</span>${language === lang() ? icon('check',16) : '<span class="language-option-spacer"></span>'}</button>`).join('');
  }

  $('language-trigger')?.addEventListener('click', () => {
    const menu = $('language-menu');
    const opening = menu.hidden;
    renderLanguageMenu();
    menu.hidden = !opening;
    $('language-trigger').setAttribute('aria-expanded', String(opening));
  });
  $('language-menu')?.addEventListener('click', (event) => {
    const option = event.target.closest('[data-language]');
    if (option) applyLanguage(option.dataset.language);
  });
  $('theme-toggle')?.addEventListener('click', toggleTheme);
  document.addEventListener('click', (event) => {
    if (!event.target.closest('#language-picker')) closeLanguageMenu();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLanguageMenu(); });

  function init() {
    if (!state.dailyDate || state.dailyDate !== localDate()) { state.dailyDate = localDate(); state.dailyXp = 0; }
    updateBadges();
    updateHeader();
    setPage('home');
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  init();
})();(() => {
  'use strict';

  const STORAGE_KEY = 'swallow_state_v1';
  const DAILY_GOAL_XP = 50;
  const LANGS = ['uz', 'en', 'ru'];
  const UI = {
    uz: {
      daysShort: 'kun', workspace: 'O‘QUV MAYDONI', navHome: 'Bosh sahifa', navMap: 'O‘quv xaritasi', navMapShort: 'Darslar', navMistakes: 'Xatolar daftari', navMistakesShort: 'Xatolar', navRank: 'Mahalliy reyting', navSettings: 'Sozlamalar', navProfile: 'Profil', sidebarTipTitle: 'Har kuni oz-ozdan.', sidebarTipBody: 'Kichik qadamlar katta natijaga olib boradi.',
      welcome: 'Xush kelibsiz', heroTitle: 'Python’ni o‘zbek tilida o‘rganing.', heroAccent: 'Har kuni bir qadam.', heroText: 'Asoslardan boshlab haqiqiy dasturlash fikrlashigacha. O‘rganing, mashq qiling va o‘z loyihalaringizni yarating.', start: 'Darsni boshlash', openMap: 'Xaritani ko‘rish', learning: '24 ta puxta dars', languages: '3 ta til', theoryFirst: 'Avval nazariya, keyin amaliyot', todayGoal: 'Bugungi maqsad', goalDesc: 'Kunlik 50 XP marrasiga yeting.', goalLeft: 'Bugun yana', xpToGo: 'XP kerak', goalDone: 'Kunlik maqsad bajarildi', quickXp: 'Jami tajriba', quickLessons: 'Tugatilgan darslar', quickMistakes: 'Ko‘rib chiqiladigan xatolar', nextLesson: 'Keyingi dars', nextDesc: 'O‘rganishni davom ettiring.', continue: 'Davom etish', allUnits: 'O‘quv bo‘limlari', allUnitsDesc: '24 dars, 6 bo‘lim. Har bir dars nazariya va 8 ta mashqdan iborat.', viewAll: 'Hammasini ko‘rish', unit: 'Bo‘lim', lesson: 'Dars', lessons: 'dars', completed: 'Tugallangan', active: 'Faol', locked: 'Yopiq', progress: 'Jarayon', mapTitle: 'O‘quv xaritasi', mapDesc: 'Har bir bosqichni ketma-ket o‘ting. Keyingi dars avvalgisini yakunlaganingizdan so‘ng ochiladi.', keyDone: 'Tugallangan', keyActive: 'Hozirgi dars', keyLocked: 'Hali ochilmagan', theory: 'Nazariya', theoryStep: 'Nazariya qadami', mental: 'Mental model', codeWalk: 'Kod tahlili', pitfalls: 'Ko‘p uchraydigan xatolar', syntax: 'Sintaksis qoidasi', example: 'Namuna natijasi', back: 'Orqaga', next: 'Keyingi', startPractice: 'Mashqlarni boshlash', notes: 'Konspekt', practice: 'Amaliyot', question: 'Savol', of: '/', choose: 'To‘g‘ri javobni tanlang', build: 'Kod bloklarini yig‘ing', fix: 'Xatoni tuzating', preview: 'Natijani ko‘rish', previewDesc: 'Python kodini ishga tushiring', check: 'Javobni tekshirish', nextQuestion: 'Keyingi savol', removeToken: 'Tanlangan blokni olib tashlash', output: 'Natija oynasi', outputReady: 'Natija shu yerda ko‘rinadi.', runPython: 'Python ishga tushmoqda…', runtimeNeedsNet: 'Python muhiti birinchi marta yuklanishi uchun internet kerak.', runFailed: 'Kod bajarilmadi', correct: 'To‘g‘ri javob!', incorrect: 'Hali to‘g‘ri emas', explanation: 'Tushuntirish', hearts: 'Jonlar', noHearts: 'Jonlar tugadi. Xatolar daftarini ko‘rib chiqing yoki konspektni qayta o‘qing.', resultTitle: 'Ajoyib natija!', resultDesc: 'Bugungi mashg‘ulot yakunlandi.', earned: 'Olingan XP', accuracy: 'Aniqlik', questions: 'Savollar', backHome: 'Bosh sahifaga', mistakesTitle: 'Xatolar daftari', mistakesDesc: 'Oldin qiyin bo‘lgan savollarni qayta ishlang. Har bir xato — yangi tushuncha uchun imkoniyat.', review: 'Qayta ishlash', emptyMistakes: 'Hozircha xatolar yo‘q', emptyMistakesDesc: 'Mashqlarni bajarganingizda xato savollar shu yerda saqlanadi. O‘rganishni davom ettiring.', goLearn: 'Darslarga o‘tish', localRank: 'Mahalliy reyting', localRankDesc: 'Natijalar faqat shu qurilmada saqlanadi. Bu umumiy internet reytingi emas.', you: 'Siz', points: 'XP', profileTitle: 'Profil va sozlamalar', profileDesc: 'Ilova ko‘rinishi va o‘qish tilini sozlang.', displayName: 'Ismingiz', language: 'Ilova tili', theme: 'Ko‘rinish', light: 'Yorug‘', dark: 'Qorong‘i', save: 'Saqlash', saved: 'Saqlandi', achievements: 'Yutuqlar', badgeFirst: 'Birinchi qadam', badgeFirstDesc: 'Birinchi darsni yakunlang.', badgeStreak: 'Izchillik', badgeStreakDesc: 'Uch kun ketma-ket shug‘ullaning.', badgeXp: 'Tajriba yig‘uvchi', badgeXpDesc: '100 XP to‘plang.', badgeUnit: 'Bo‘lim ustasi', badgeUnitDesc: 'Bitta bo‘limni yakunlang.', unlocked: 'Ochildi', notUnlocked: 'Hali yopiq', notesTitle: 'Dars konspekti', close: 'Yopish', unitDone: 'Bo‘lim yakunlandi', lessonDone: 'Dars yakunlandi', unlockNext: 'Keyingi dars ochildi.', noLesson: 'Dars topilmadi', loading: 'Yuklanmoqda', dayStreak: 'Kunlik seriya', level: 'Daraja', beginner: 'Boshlovchi', developer: 'Dasturchi', reset: 'Mahalliy progressni tozalash', resetConfirm: 'Barcha XP, darslar va xatolar shu qurilmadan o‘chiriladi. Davom etasizmi?', cancel: 'Bekor qilish', confirm: 'Tozalash', previewFallback: 'Namuna natija (Python muhiti hozircha ulanmagan).', code: 'Kod', lessonCount: '8 ta mashq', dailyComplete: 'Maqsad bajarildi', localOnly: 'Qurilmada saqlanadi'
    },
    en: {
      daysShort: 'days', workspace: 'LEARNING SPACE', navHome: 'Home', navMap: 'Learning path', navMapShort: 'Lessons', navMistakes: 'Mistakes notebook', navMistakesShort: 'Mistakes', navRank: 'Local leaderboard', navSettings: 'Settings', navProfile: 'Profile', sidebarTipTitle: 'A little every day.', sidebarTipBody: 'Small steps lead to meaningful progress.',
      welcome: 'Welcome back', heroTitle: 'Learn Python in your language.', heroAccent: 'One step every day.', heroText: 'Start with the fundamentals and grow into real programming thinking. Learn, practise and create your own projects.', start: 'Start learning', openMap: 'View learning path', learning: '24 structured lessons', languages: '3 languages', theoryFirst: 'Theory first, then practice', todayGoal: 'Today’s goal', goalDesc: 'Reach your daily target of 50 XP.', goalLeft: 'Only', xpToGo: 'XP to go', goalDone: 'Daily goal completed', quickXp: 'Total experience', quickLessons: 'Lessons completed', quickMistakes: 'Mistakes to review', nextLesson: 'Continue learning', nextDesc: 'Pick up where you left off.', continue: 'Continue', allUnits: 'Learning units', allUnitsDesc: '24 lessons across 6 units. Each lesson includes theory and 8 exercises.', viewAll: 'View all', unit: 'Unit', lesson: 'Lesson', lessons: 'lessons', completed: 'Completed', active: 'Active', locked: 'Locked', progress: 'Progress', mapTitle: 'Learning path', mapDesc: 'Move through each step in order. The next lesson unlocks after you complete the previous one.', keyDone: 'Completed', keyActive: 'Current lesson', keyLocked: 'Not unlocked', theory: 'Theory', theoryStep: 'Theory step', mental: 'Mental model', codeWalk: 'Code walkthrough', pitfalls: 'Common pitfalls', syntax: 'Syntax rule', example: 'Example output', back: 'Back', next: 'Next', startPractice: 'Start practice', notes: 'Lesson notes', practice: 'Practice', question: 'Question', of: 'of', choose: 'Choose the correct answer', build: 'Assemble the code blocks', fix: 'Fix the code', preview: 'Preview output', previewDesc: 'Run the Python code', check: 'Check answer', nextQuestion: 'Next question', removeToken: 'Remove selected block', output: 'Output preview', outputReady: 'Your output will appear here.', runPython: 'Starting Python…', runtimeNeedsNet: 'An internet connection is required the first time the Python runtime loads.', runFailed: 'Code could not run', correct: 'Correct!', incorrect: 'Not quite', explanation: 'Explanation', hearts: 'Hearts', noHearts: 'You are out of hearts. Review your mistakes or revisit the lesson notes.', resultTitle: 'Great work!', resultDesc: 'Your learning session is complete.', earned: 'XP earned', accuracy: 'Accuracy', questions: 'Questions', backHome: 'Back to home', mistakesTitle: 'Mistakes notebook', mistakesDesc: 'Retry the questions that challenged you. Every mistake is a chance to understand something new.', review: 'Review', emptyMistakes: 'No mistakes yet', emptyMistakesDesc: 'Questions you miss during practice will be saved here. Keep learning.', goLearn: 'Go to lessons', localRank: 'Local leaderboard', localRankDesc: 'Results are stored on this device only. This is not a global online ranking.', you: 'You', points: 'XP', profileTitle: 'Profile and settings', profileDesc: 'Adjust the appearance and learning language.', displayName: 'Your name', language: 'App language', theme: 'Appearance', light: 'Light', dark: 'Dark', save: 'Save', saved: 'Saved', achievements: 'Achievements', badgeFirst: 'First step', badgeFirstDesc: 'Complete your first lesson.', badgeStreak: 'Consistency', badgeStreakDesc: 'Study three days in a row.', badgeXp: 'XP collector', badgeXpDesc: 'Earn 100 XP.', badgeUnit: 'Unit master', badgeUnitDesc: 'Complete one unit.', unlocked: 'Unlocked', notUnlocked: 'Locked', notesTitle: 'Lesson notes', close: 'Close', unitDone: 'Unit completed', lessonDone: 'Lesson completed', unlockNext: 'The next lesson is now unlocked.', noLesson: 'Lesson not found', loading: 'Loading', dayStreak: 'Daily streak', level: 'Level', beginner: 'Beginner', developer: 'Developer', reset: 'Reset local progress', resetConfirm: 'This deletes XP, lessons and mistakes from this device. Continue?', cancel: 'Cancel', confirm: 'Reset', previewFallback: 'Sample output (Python runtime is not connected yet).', code: 'Code', lessonCount: '8 exercises', dailyComplete: 'Goal completed', localOnly: 'Saved on this device'
    },
    ru: {
      daysShort: 'дн.', workspace: 'ОБУЧЕНИЕ', navHome: 'Главная', navMap: 'Карта обучения', navMapShort: 'Уроки', navMistakes: 'Тетрадь ошибок', navMistakesShort: 'Ошибки', navRank: 'Локальный рейтинг', navSettings: 'Настройки', navProfile: 'Профиль', sidebarTipTitle: 'Понемногу каждый день.', sidebarTipBody: 'Маленькие шаги ведут к большому результату.',
      welcome: 'С возвращением', heroTitle: 'Изучайте Python на удобном языке.', heroAccent: 'Один шаг каждый день.', heroText: 'От основ до настоящего алгоритмического мышления. Учитесь, практикуйтесь и создавайте собственные проекты.', start: 'Начать урок', openMap: 'Открыть карту', learning: '24 продуманных урока', languages: '3 языка', theoryFirst: 'Сначала теория, затем практика', todayGoal: 'Цель на сегодня', goalDesc: 'Достигните ежедневной цели — 50 XP.', goalLeft: 'Осталось', xpToGo: 'XP', goalDone: 'Дневная цель выполнена', quickXp: 'Всего опыта', quickLessons: 'Завершено уроков', quickMistakes: 'Ошибки для повторения', nextLesson: 'Следующий урок', nextDesc: 'Продолжайте обучение.', continue: 'Продолжить', allUnits: 'Разделы курса', allUnitsDesc: '24 урока в 6 разделах. В каждом уроке теория и 8 упражнений.', viewAll: 'Все разделы', unit: 'Раздел', lesson: 'Урок', lessons: 'уроков', completed: 'Завершено', active: 'Текущий', locked: 'Закрыт', progress: 'Прогресс', mapTitle: 'Карта обучения', mapDesc: 'Проходите этапы по порядку. Следующий урок откроется после завершения предыдущего.', keyDone: 'Завершён', keyActive: 'Текущий урок', keyLocked: 'Ещё не открыт', theory: 'Теория', theoryStep: 'Шаг теории', mental: 'Модель понимания', codeWalk: 'Разбор кода', pitfalls: 'Частые ошибки', syntax: 'Правило синтаксиса', example: 'Пример результата', back: 'Назад', next: 'Далее', startPractice: 'Начать практику', notes: 'Конспект', practice: 'Практика', question: 'Вопрос', of: 'из', choose: 'Выберите правильный ответ', build: 'Соберите блоки кода', fix: 'Исправьте код', preview: 'Показать результат', previewDesc: 'Запустить код Python', check: 'Проверить ответ', nextQuestion: 'Следующий вопрос', removeToken: 'Убрать выбранный блок', output: 'Результат выполнения', outputReady: 'Результат появится здесь.', runPython: 'Запуск Python…', runtimeNeedsNet: 'При первой загрузке среды Python требуется интернет.', runFailed: 'Не удалось выполнить код', correct: 'Верно!', incorrect: 'Пока неверно', explanation: 'Объяснение', hearts: 'Жизни', noHearts: 'Жизни закончились. Повторите ошибки или перечитайте конспект.', resultTitle: 'Отличная работа!', resultDesc: 'Занятие завершено.', earned: 'Получено XP', accuracy: 'Точность', questions: 'Вопросы', backHome: 'На главную', mistakesTitle: 'Тетрадь ошибок', mistakesDesc: 'Повторите вопросы, которые вызвали трудности. Каждая ошибка помогает лучше понять тему.', review: 'Повторить', emptyMistakes: 'Ошибок пока нет', emptyMistakesDesc: 'Ошибочные ответы будут сохранены здесь. Продолжайте учиться.', goLearn: 'К урокам', localRank: 'Локальный рейтинг', localRankDesc: 'Результаты хранятся только на этом устройстве. Это не общий онлайн-рейтинг.', you: 'Вы', points: 'XP', profileTitle: 'Профиль и настройки', profileDesc: 'Настройте внешний вид и язык обучения.', displayName: 'Ваше имя', language: 'Язык приложения', theme: 'Оформление', light: 'Светлая', dark: 'Тёмная', save: 'Сохранить', saved: 'Сохранено', achievements: 'Достижения', badgeFirst: 'Первый шаг', badgeFirstDesc: 'Завершите первый урок.', badgeStreak: 'Постоянство', badgeStreakDesc: 'Занимайтесь три дня подряд.', badgeXp: 'Коллекционер XP', badgeXpDesc: 'Наберите 100 XP.', badgeUnit: 'Мастер раздела', badgeUnitDesc: 'Завершите один раздел.', unlocked: 'Открыто', notUnlocked: 'Закрыто', notesTitle: 'Конспект урока', close: 'Закрыть', unitDone: 'Раздел завершён', lessonDone: 'Урок завершён', unlockNext: 'Следующий урок открыт.', noLesson: 'Урок не найден', loading: 'Загрузка', dayStreak: 'Серия дней', level: 'Уровень', beginner: 'Новичок', developer: 'Разработчик', reset: 'Сбросить локальный прогресс', resetConfirm: 'XP, уроки и ошибки будут удалены с этого устройства. Продолжить?', cancel: 'Отмена', confirm: 'Сбросить', previewFallback: 'Пример результата (среда Python пока не подключена).', code: 'Код', lessonCount: '8 упражнений', dailyComplete: 'Цель выполнена', localOnly: 'Сохранено на устройстве'
    }
  };

  const DEFAULT_STATE = {
    xp: 0, dailyXp: 0, dailyDate: '', streak: 0, lastStudyDate: '', hearts: 5,
    completedLessons: [], mistakes: [], badges: [], theme: 'light', language: 'uz',
    displayName: 'O‘rganuvchi', lastHeartTick: Date.now(), lastLessonId: 1
  };

  const readState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const merged = { ...DEFAULT_STATE, ...saved };
      if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
      if (!Array.isArray(merged.mistakes)) merged.mistakes = [];
      if (!Array.isArray(merged.badges)) merged.badges = [];
      if (saved.completedUnits && !saved.completedLessons) merged.completedLessons = [];
      return merged;
    } catch {
      return { ...DEFAULT_STATE };
    }
  };

  let state = readState();
  let currentPage = 'home';
  let currentLesson = null;
  let theoryIndex = 0;
  let practiceQuestions = [];
  let questionIndex = 0;
  let sessionCorrect = 0;
  let sessionXp = 0;
  let selectedOption = null;
  let selectedTokens = [];
  let answerChecked = false;
  let previewWorker = null;
  let previewTimer = null;
  let previewId = 0;
  let audioContext = null;

  const $ = (id) => document.getElementById(id);
  const lang = () => LANGS.includes(state.language) ? state.language : 'uz';
  const tr = (value) => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang()] ?? value.uz ?? value.en ?? '';
  };
  const t = (key) => UI[lang()][key] ?? UI.uz[key] ?? key;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const format = (n) => new Intl.NumberFormat(lang()).format(n);
  const localDate = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const dateYesterday = () => {
    const d = new Date(); d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const saveState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { toast('Storage is unavailable'); }
  };
  const allLessons = () => window.SWALLOW_LESSONS || [];
  const getLesson = (id) => allLessons().find((lesson) => lesson.id === Number(id));
  const completed = (id) => state.completedLessons.includes(Number(id));
  const activeLessonId = () => {
    const next = allLessons().find((lesson) => !completed(lesson.id));
    return next ? next.id : 24;
  };
  const isUnlocked = (id) => Number(id) === 1 || completed(Number(id) - 1);
  const unitLessons = (unitId) => allLessons().filter((lesson) => lesson.unit === Number(unitId));
  const completedInUnit = (unitId) => unitLessons(unitId).filter((lesson) => completed(lesson.id)).length;

  function icon(name, size = 20) {
    const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const shapes = {
      home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
      map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15m6-12v15"/>',
      book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 4.5v17M8 6h8m-8 4h8"/>',
      trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1A1.7 1.7 0 0 0 4.2 12H4a1.7 1.7 0 1 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 1 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
      flame: '<path d="M12 22c4.4 0 7-2.9 7-6.6 0-3.2-2-5.2-4.7-8.4.1 2.6-1.1 3.8-2.1 4.3C12 7.4 9.5 4.6 8 3c.2 4.4-3 7.1-3 11.9C5 18.8 7.8 22 12 22Z"/><path d="M12 22c-1.8-1-2.5-2.3-2.5-3.8 0-1.4.7-2.5 2.3-4 0 1.5 1.2 2.1 2 3.2.8 1.2.2 3.4-1.8 4.6Z"/>',
      heart: '<path d="M20.8 8.8c0 5-8.8 11-8.8 11s-8.8-6-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z"/>',
      lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      play: '<path d="m8 5 11 7-11 7Z"/>',
      arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
      chevron: '<path d="m9 18 6-6-6-6"/>',
      back: '<path d="m15 18-6-6 6-6M9 12h11"/>',
      code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>',
      moon: '<path d="M20.5 14.5A8 8 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
      terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
      medal: '<circle cx="12" cy="8" r="5"/><path d="m8.2 12-2 9 5.8-3 5.8 3-2-9"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.4-3"/>',
      bookOpen: '<path d="M12 7v14m0-14C9.5 4.8 6 4 3 5v13c3-1 6.5-.2 9 2m0-13c2.5-2.2 6-3 9-2v13c-3-1-6.5-.2-9 2"/>'
    };
    return `<svg ${common}>${shapes[name] || shapes.star}</svg>`;
  }

  function windowChrome() {
    return '<svg width="48" height="12" viewBox="0 0 48 12" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="#E87979"/><circle cx="24" cy="6" r="4" fill="#EAB85E"/><circle cx="42" cy="6" r="4" fill="#65C98A"/></svg>';
  }

  function getMascotSVG(mood = 'greeting', size = 160) {
    const wingPath = mood === 'celebrate'
      ? '<path d="M226 272C170 226 119 153 78 67C163 104 238 167 300 240C275 250 248 265 226 272Z" fill="#1A3524" stroke="#496B50" stroke-width="3" stroke-linejoin="round"/><path d="M216 258C166 215 126 164 94 111C160 151 213 198 267 246" fill="none" stroke="#7A9A7D" stroke-width="5" stroke-linecap="round"/>'
      : mood === 'encouraging'
        ? '<path d="M226 282C171 249 121 192 86 123C164 150 228 199 285 257C265 264 243 275 226 282Z" fill="#193624" stroke="#416349" stroke-width="3" stroke-linejoin="round"/><path d="M216 270C167 238 130 202 103 161" fill="none" stroke="#708F73" stroke-width="5" stroke-linecap="round"/>'
        : '<path d="M226 272C173 230 126 166 86 88C158 119 222 173 281 240C264 249 243 262 226 272Z" fill="#1A3524" stroke="#416349" stroke-width="3" stroke-linejoin="round"/><path d="M217 258C173 223 134 177 104 126C161 160 211 202 260 247" fill="none" stroke="#708F73" stroke-width="5" stroke-linecap="round"/>';
    const eye = mood === 'happy' || mood === 'celebrate'
      ? '<path d="M347 221q11-12 22 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>'
      : '<circle cx="358" cy="222" r="8" fill="#06140C"/><circle cx="361" cy="219" r="3.2" fill="#FFFFFF"/>';
    const brow = mood === 'encouraging'
      ? '<path d="M344 206q13-9 25-2" fill="none" stroke="#A7B6AA" stroke-width="4" stroke-linecap="round"/>'
      : '';
    const celebration = mood === 'celebrate'
      ? '<path d="M72 118 52 94m42 15 7-32m337 67 21-17m-7 38 28 2" fill="none" stroke="#DCFCE7" stroke-width="7" stroke-linecap="round"/>'
      : '';
    return `<svg viewBox="0 0 512 512" width="${size}" height="${size}" role="img" aria-label="SWALLOW ${mood}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sw-body-${mood}" x1="150" y1="230" x2="385" y2="385" gradientUnits="userSpaceOnUse"><stop stop-color="#314E3A"/><stop offset="1" stop-color="#091810"/></linearGradient>
        <clipPath id="sw-body-clip-${mood}"><path d="M126 300C161 244 230 219 291 236C327 246 348 265 376 265C389 265 401 259 420 245C408 276 382 301 348 316C331 354 296 380 253 390C208 400 163 379 139 346C126 329 120 314 126 300Z"/></clipPath>
      </defs>
      <path d="M176 326C122 363 75 422 39 474C102 452 155 413 220 364C218 345 201 332 176 326Z" fill="#07160E" stroke="#203C2A" stroke-width="2" stroke-linejoin="round"/>
      <path d="M199 344C173 392 162 440 166 478C204 448 248 414 302 385C256 377 221 362 199 344Z" fill="#142B1D" stroke="#294633" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="256" cy="296" rx="112" ry="128" transform="rotate(52 256 296)" fill="url(#sw-body-${mood})" clip-path="url(#sw-body-clip-${mood})"/>
      ${wingPath}
      <ellipse cx="332" cy="323" rx="31" ry="43" transform="rotate(18 332 323)" fill="#F0FDF4"/>
      <path d="M327 252C340 245 355 250 363 262C353 279 337 291 317 294C323 278 327 264 327 252Z" fill="#B94D2E"/>
      <path d="M323 192C339 176 365 176 384 191C402 206 407 230 396 250C385 270 362 279 340 271C319 263 307 244 310 223C311 211 315 200 323 192Z" fill="#0D2115"/>
      <path d="M393 223L466 244L396 266C386 254 385 235 393 223Z" fill="#F59E0B" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
      ${eye}${brow}
      <path d="M291 205L307 163L389 163L408 205Z" fill="#111A15" stroke="#DCE4DF" stroke-width="4" stroke-linejoin="round"/>
      <path d="M286 201H413L420 217H279Z" fill="#090F0C" stroke="#CBD5E1" stroke-width="4" stroke-linejoin="round"/>
      <path d="M287 209H412M296 215l5-6 5 6m22 0 5-6 5 6m22 0 5-6 5 6m22 0 5-6 5 6m22 0 5-6 5 6" fill="none" stroke="#F8FAFC" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M307 188C298 180 299 169 309 166C319 172 319 181 307 188ZM333 184C325 175 327 165 338 162C347 170 345 180 333 184ZM365 184C374 175 372 165 361 162C352 170 354 180 365 184ZM391 188C400 180 399 169 389 166C379 172 379 181 391 188Z" fill="#F8FAFC"/>
      <path d="M257 354C245 366 238 379 231 393" fill="none" stroke="#59765F" stroke-width="3" stroke-linecap="round"/>
      ${celebration}
    </svg>`;
  }

  function toast(message) {
    const region = $('toast-region');
    if (!region) return;
    const item = document.createElement('div');
    item.className = 'toast-message';
    item.textContent = message;
    region.appendChild(item);
    region.classList.add('show');
    setTimeout(() => { item.remove(); if (!region.children.length) region.classList.remove('show'); }, 2600);
  }

  function updateStreak() {
    const today = localDate();
    if (state.lastStudyDate !== today) {
      state.streak = state.lastStudyDate === dateYesterday() ? Math.max(1, state.streak + 1) : 1;
      state.lastStudyDate = today;
    }
    if (state.dailyDate !== today) { state.dailyDate = today; state.dailyXp = 0; }
  }

  function recoverHearts() {
    const now = Date.now();
    const elapsed = Math.floor((now - Number(state.lastHeartTick || now)) / (30 * 60 * 1000));
    if (elapsed > 0 && state.hearts < 5) {
      state.hearts = Math.min(5, state.hearts + elapsed);
      state.lastHeartTick = Number(state.lastHeartTick || now) + elapsed * 30 * 60 * 1000;
      saveState();
    } else if (state.hearts >= 5) state.lastHeartTick = now;
  }

  function updateBadges() {
    const candidates = [
      ['first', state.completedLessons.length >= 1],
      ['streak', state.streak >= 3],
      ['xp', state.xp >= 100],
      ['unit', [1,2,3,4,5,6].some((id) => completedInUnit(id) === 4)]
    ];
    candidates.forEach(([id, condition]) => { if (condition && !state.badges.includes(id)) state.badges.push(id); });
  }

  function updateHeader() {
    recoverHearts();
    if ($('stat-streak')) $('stat-streak').textContent = format(state.streak);
    if ($('stat-xp')) $('stat-xp').textContent = format(state.xp);
    if ($('stat-hearts')) $('stat-hearts').textContent = format(state.hearts);
    if ($('mistake-count')) $('mistake-count').textContent = state.mistakes.length;
    if ($('streak-icon')) $('streak-icon').innerHTML = icon('flame', 17);
    if ($('xp-icon')) $('xp-icon').innerHTML = icon('star', 17);
    if ($('heart-icon')) $('heart-icon').innerHTML = icon('heart', 17);
    if ($('language-icon')) $('language-icon').innerHTML = icon('globe', 15);
    if ($('brand-mark')) $('brand-mark').innerHTML = getMascotSVG('greeting', 44);
    if ($('sidebar-mascot')) $('sidebar-mascot').innerHTML = getMascotSVG('encouraging', 86);
    if ($('language-select')) $('language-select').value = lang();
    if ($('theme-toggle')) $('theme-toggle').innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 19);
    document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon || 'star', 19); });
    document.body.classList.toggle('theme-dark', state.theme === 'dark');
    document.documentElement.lang = lang();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (UI[lang()][key]) el.textContent = t(key);
    });
  }

  function setPage(page) {
    currentPage = page;
    document.querySelectorAll('[data-view]').forEach((button) => {
      button.classList.toggle('active', button.dataset.view === page);
    });
    if (page === 'home') renderHome();
    if (page === 'map') renderMap();
    if (page === 'mistakes') renderMistakes();
    if (page === 'leaderboard') renderLeaderboard();
    if (page === 'profile') renderProfile();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function pageHeading(title, desc, eyebrow = 'SWALLOW / LEARN') {
    return `<div class="page-heading"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></div>`;
  }

  function goalRing() {
    const pct = Math.min(100, Math.round((state.dailyXp / DAILY_GOAL_XP) * 100));
    const circumference = 2 * Math.PI * 39;
    const offset = circumference * (1 - pct / 100);
    return `<div class="goal-ring"><svg viewBox="0 0 100 100" aria-label="${pct}%"><circle class="ring-track" cx="50" cy="50" r="39" fill="none" stroke-width="9"/><circle cx="50" cy="50" r="39" fill="none" stroke="var(--green)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="47" text-anchor="middle" class="ring-number">${pct}%</text><text x="50" y="61" text-anchor="middle" class="ring-label">${format(state.dailyXp)}/${DAILY_GOAL_XP}</text></svg></div>`;
  }

  function renderHome() {
    updateHeader();
    const next = getLesson(activeLessonId());
    const progress = Math.round((state.completedLessons.length / 24) * 100);
    const goalRemaining = Math.max(0, DAILY_GOAL_XP - state.dailyXp);
    const units = (window.SWALLOW_UNITS || []).map((unit) => {
      const count = completedInUnit(unit.id);
      return `<button class="unit-preview" type="button" data-unit="${unit.id}"><span class="unit-number">${String(unit.id).padStart(2,'0')}</span><strong>${esc(tr(unit.title))}</strong><small>${count}/4 ${esc(t('lessons'))}</small><div class="mini-progress"><span style="width:${count*25}%"></span></div></button>`;
    }).join('');
    $('main-content').innerHTML = `
      <section class="hero-card">
        <div class="hero-copy">
          <span class="eyebrow">${esc(t('welcome'))} · SWALLOW</span>
          <h1>${esc(t('heroTitle'))} <span>${esc(t('heroAccent'))}</span></h1>
          <p>${esc(t('heroText'))}</p>
          <div class="hero-actions"><button class="btn btn-primary" type="button" data-action="continue">${icon('play',17)} ${esc(t('start'))}</button><button class="btn btn-secondary" type="button" data-view="map">${icon('map',16)} ${esc(t('openMap'))}</button></div>
          <div class="hero-meta"><span>${icon('book',14)} ${esc(t('learning'))}</span><span>${icon('globe',14)} ${esc(t('languages'))}</span><span>${icon('check',14)} ${esc(t('theoryFirst'))}</span></div>
        </div>
        <div class="hero-art" aria-label="SWALLOW mascot">${getMascotSVG('greeting',260)}</div>
      </section>
      <div class="dashboard-grid">
        <section class="panel panel-pad goal-panel">${goalRing()}<div class="goal-info"><span class="eyebrow">${esc(t('todayGoal'))}</span><h3>${esc(t('goalDesc'))}</h3><p>${goalRemaining ? `${esc(t('goalLeft'))} <strong>${goalRemaining} ${esc(t('xpToGo'))}</strong>` : `<strong>${esc(t('goalDone'))}</strong>`}</p><div class="mini-progress"><span style="width:${Math.min(100, state.dailyXp/DAILY_GOAL_XP*100)}%"></span></div></div></section>
        <section class="panel panel-pad"><div class="panel-heading"><h3>${esc(t('progress'))}</h3><span class="eyebrow">${progress}%</span></div><div class="quick-stats"><div class="quick-stat"><span class="quick-icon">${icon('star')}</span><strong>${format(state.xp)}</strong><span>${esc(t('quickXp'))}</span></div><div class="quick-stat"><span class="quick-icon">${icon('book')}</span><strong>${format(state.completedLessons.length)}</strong><span>${esc(t('quickLessons'))}</span></div><div class="quick-stat"><span class="quick-icon">${icon('refresh')}</span><strong>${format(state.mistakes.length)}</strong><span>${esc(t('quickMistakes'))}</span></div></div></section>
      </div>
      <section class="panel panel-pad next-lesson-panel" style="margin-top:14px"><div class="next-lesson-mark">${icon('code',27)}</div><div class="next-lesson-copy"><span class="eyebrow">${esc(t('nextLesson'))}</span><h3>${esc(tr(next.title))}</h3><p>${esc(tr(next.desc))} · ${esc(t('lessonCount'))}</p></div><button class="btn btn-primary" type="button" data-lesson="${next.id}">${esc(t('continue'))} ${icon('arrow',15)}</button></section>
      <section class="section-block"><div class="section-top"><div><h2>${esc(t('allUnits'))}</h2><p>${esc(t('allUnitsDesc'))}</p></div><button class="text-link" type="button" data-view="map">${esc(t('viewAll'))} ${icon('arrow',14)}</button></div><div class="unit-preview-grid">${units}</div></section>
      <div class="section-block"><div class="section-top"><div><h2>${esc(t('achievements'))}</h2><p>${state.badges.length}/4 ${esc(t('unlocked').toLowerCase())}</p></div><button class="text-link" type="button" data-view="profile">${esc(t('viewAll'))} ${icon('arrow',14)}</button></div><div class="badge-grid">${renderBadgeCards()}</div></div>`;
  }

  function renderMap() {
    updateHeader();
    const units = (window.SWALLOW_UNITS || []).map((unit) => {
      const lessons = unitLessons(unit.id);
      const count = completedInUnit(unit.id);
      const nodes = lessons.map((lesson, i) => {
        const done = completed(lesson.id);
        const unlocked = isUnlocked(lesson.id);
        const cls = done ? 'completed' : unlocked ? 'active' : 'locked';
        const iconName = done ? 'check' : unlocked ? 'play' : 'lock';
        const label = `${t('lesson')} ${lesson.id}: ${tr(lesson.title)}`;
        return `<div class="path-node-wrap"><button class="path-node ${cls}" type="button" data-lesson="${lesson.id}" ${unlocked ? '' : 'disabled'} aria-label="${esc(label)}">${icon(iconName,25)}<span class="node-number">${lesson.id}</span></button><div class="path-caption">${esc(tr(lesson.title))}</div></div>`;
      }).join('');
      const donePath = count === 4 ? 'path-done' : '';
      return `<section class="unit-map-card"><div class="unit-map-head"><span class="unit-map-index">${String(unit.id).padStart(2,'0')}</span><div><h3>${esc(tr(unit.title))}</h3><p>${count}/4 ${esc(t('completed').toLowerCase())}</p></div><div class="unit-map-progress">${Math.round(count/4*100)}%<div class="mini-progress"><span style="width:${count*25}%"></span></div></div></div><div class="path-scroll"><div class="path-canvas"><svg class="path-line" viewBox="0 0 590 156" preserveAspectRatio="none" aria-hidden="true"><path d="M73 89 C130 89 115 43 220 43 S315 115 368 115 S470 57 517 57"/><path class="${donePath}" d="M73 89 C130 89 115 43 220 43 S315 115 368 115 S470 57 517 57"/></svg><div class="path-nodes">${nodes}</div></div></div></section>`;
    }).join('');
    $('main-content').innerHTML = `${pageHeading(t('mapTitle'),t('mapDesc'))}<div class="map-intro-card"><div><strong>${esc(t('progress'))}: ${state.completedLessons.length}/24</strong><p>${esc(t('keyActive'))}: ${esc(tr(getLesson(activeLessonId())?.title || ''))}</p></div><div class="map-key"><span><i class="map-dot"></i>${esc(t('keyDone'))}</span><span><i class="map-dot active"></i>${esc(t('keyActive'))}</span><span><i class="map-dot locked"></i>${esc(t('keyLocked'))}</span></div></div>${units}`;
  }

  function renderBadgeCards() {
    const badges = [
      ['first','medal','badgeFirst','badgeFirstDesc'], ['streak','flame','badgeStreak','badgeStreakDesc'], ['xp','star','badgeXp','badgeXpDesc'], ['unit','trophy','badgeUnit','badgeUnitDesc']
    ];
    return badges.map(([id,ic,title,desc]) => {
      const unlocked = state.badges.includes(id);
      return `<div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}"><div class="achievement-mark">${icon(unlocked ? ic : 'lock',22)}</div><div><strong>${esc(t(title))}</strong><p>${esc(t(desc))}</p><small>${esc(unlocked ? t('unlocked') : t('notUnlocked'))}</small></div></div>`;
    }).join('');
  }

  function theorySteps(lesson) {
    const th = lesson.theory;
    const model = `<span class="theory-kicker">01 · ${esc(t('mental'))}</span><h2>${esc(t('mental'))}</h2><div class="mental-model"><p>${esc(tr(th.mental))}</p></div>`;
    const annotations = th.annotations.map((a, i) => `<div class="annotation-row"><span class="annotation-number">${i+1}</span><p>${esc(tr(a))}</p></div>`).join('');
    const code = `<span class="theory-kicker">02 · ${esc(t('codeWalk'))}</span><h2>${esc(t('codeWalk'))}</h2><div class="annotated-code"><div class="code-panel"><div class="code-panel-head">${windowChrome()}<span>${esc(t('code'))}</span></div><pre><code>${highlightPython(th.code)}</code></pre></div><div class="code-annotations">${annotations}</div></div>`;
    const pitfalls = `<span class="theory-kicker">03 · ${esc(t('pitfalls'))}</span><h2>${esc(t('pitfalls'))}</h2><div class="pitfall-list">${th.pitfalls.map((p) => `<div class="pitfall-item">${icon('target',16)}<span>${esc(tr(p))}</span></div>`).join('')}</div>`;
    const syntax = `<span class="theory-kicker">04 · ${esc(t('syntax'))}</span><h2>${esc(t('syntax'))}</h2><div class="syntax-rule"><small>${esc(t('syntax'))}</small><strong>${esc(tr(th.syntax))}</strong></div><div class="example-output"><span class="eyebrow">${esc(t('example'))}</span><div class="code-panel"><div class="code-panel-head">${windowChrome()}<span>${esc(t('code'))}</span></div><pre><code>${highlightPython(th.exampleCode)}</code></pre></div><div class="output-chip"><strong>OUTPUT</strong><pre>${esc(tr(th.exampleOutput))}</pre></div></div>`;
    return [model,code,pitfalls,syntax];
  }

  function highlightPython(code) {
    const escaped = esc(code);
    return escaped.split('\n').map((line) => {
      let safe = line;
      safe = safe.replace(/(#[^&]*$)/g, '<span class="code-comment">$1</span>');
      safe = safe.replace(/(&quot;.*?&quot;|&#39;.*?&#39;)/g, '<span class="code-string">$1</span>');
      safe = safe.replace(/\b(def|class|return|if|elif|else|for|while|in|not|and|or|True|False|None|try|except|finally|with|as|import|from|pass|break|continue)\b/g, '<span class="code-keyword">$1</span>');
      safe = safe.replace(/\b(print|input|len|range|int|str|float|list|dict|set|tuple|open|type)\b(?=\s*\()/g, '<span class="code-function">$1</span>');
      safe = safe.replace(/\b\d+(?:\.\d+)?\b/g, '<span class="code-number">$&</span>');
      return safe;
    }).join('\n');
  }

  function openLesson(id) {
    const lesson = getLesson(id);
    if (!lesson) return toast(t('noLesson'));
    if (!isUnlocked(lesson.id) && !completed(lesson.id)) return toast(t('keyLocked'));
    if (state.hearts <= 0) { toast(t('noHearts')); return; }
    currentLesson = lesson;
    state.lastLessonId = lesson.id;
    updateStreak();
    saveState();
    theoryIndex = 0;
    currentPage = 'theory';
    renderTheory();
  }

  function renderTheory() {
    updateHeader();
    const lesson = currentLesson;
    const steps = theorySteps(lesson);
    const pct = Math.round(((theoryIndex+1)/4)*100);
    const labels = [t('mental'),t('codeWalk'),t('pitfalls'),t('syntax')];
    $('main-content').innerHTML = `<section class="lesson-shell"><div class="lesson-topline"><button class="back-button" type="button" data-action="to-map">${icon('back')}</button><div class="lesson-topline-copy"><strong>${esc(t('unit'))} ${lesson.unit} · ${esc(t('lesson'))} ${lesson.id}</strong><small>${esc(tr(lesson.title))} · ${esc(t('theory'))}</small></div><div class="deck-progress">${steps.map((_,i)=>`<span class="${i<=theoryIndex?'done':''}"></span>`).join('')}</div></div><article class="theory-card"><div class="theory-card-top"><div><span class="eyebrow">${esc(t('theoryStep'))} ${theoryIndex+1}/4</span><h1>${esc(tr(lesson.title))}</h1><p>${esc(tr(lesson.desc))}</p></div>${getMascotSVG('greeting',90)}</div><div class="theory-card-body">${steps[theoryIndex]}</div><div class="theory-card-foot"><div><small>${pct}%</small><div class="mini-progress"><span style="width:${pct}%"></span></div></div><div class="hero-actions"><button class="btn btn-secondary" type="button" data-action="theory-back" ${theoryIndex===0?'disabled':''}>${esc(t('back'))}</button><button class="btn btn-primary" type="button" data-action="theory-next">${theoryIndex===3?esc(t('startPractice')):esc(t('next'))} ${icon('arrow',15)}</button></div></div></article></section>`;
  }

  function startPractice(questions = null, mistakeMode = false) {
    recoverHearts();
    if (state.hearts <= 0) return toast(t('noHearts'));
    practiceQuestions = questions || currentLesson.questions;
    questionIndex = 0;
    sessionCorrect = 0;
    sessionXp = 0;
    currentPage = 'practice';
    state.reviewingMistakes = mistakeMode;
    renderPractice();
  }

  function renderPractice() {
    updateHeader();
    const q = practiceQuestions[questionIndex];
    selectedOption = null;
    selectedTokens = [];
    answerChecked = false;
    if (!q) return finishLesson();
    const progress = Math.round(questionIndex / practiceQuestions.length * 100);
    const typeLabel = q.type === 'mcq' ? t('choose') : q.type === 'build' ? t('build') : t('fix');
    let interaction = '';
    if (q.type === 'mcq') {
      const options = q.options[lang()] || q.options.uz;
      interaction = `<div class="option-grid">${options.map((option,i)=>`<button class="option-button" type="button" data-option="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${esc(option)}</span></button>`).join('')}</div>`;
    } else if (q.type === 'build') {
      const tokenPool = q.tokens.map((text, index) => ({ text, index })).sort(() => Math.random() - .5);
      interaction = `<div class="builder-area"><div class="builder-answer" id="builder-answer"><span class="builder-placeholder">${esc(t('build'))}</span></div><div class="builder-bank">${tokenPool.map((item)=>`<button class="builder-token" type="button" data-token="${item.index}">${esc(item.text)}</button>`).join('')}</div></div>`;
    } else {
      interaction = `<label class="fix-label" for="fix-code">${esc(t('fix'))}</label><textarea class="fix-input" id="fix-code" spellcheck="false" autocapitalize="off">${esc(q.code || '')}</textarea>`;
    }
    $('main-content').innerHTML = `<section class="lesson-shell practice-shell"><div class="practice-progress"><button class="back-button" type="button" data-action="exit-practice">${icon('close')}</button><div class="mini-progress"><span style="width:${progress}%"></span></div><span class="practice-hearts">${icon('heart',15)} ${state.hearts}/5</span></div><article class="practice-card" id="practice-card"><div class="practice-card-head"><span class="question-type">${esc(t('practice'))} · ${esc(typeLabel)}</span><span class="question-number">${questionIndex+1} ${esc(t('of'))} ${practiceQuestions.length}</span></div><div class="practice-card-body"><div class="question-layout"><div><span class="eyebrow">${esc(t('unit'))} ${currentLesson?.unit || ''} · ${esc(t('lesson'))} ${currentLesson?.id || ''}</span><h1>${esc(tr(q.prompt))}</h1></div><div class="question-mascot">${getMascotSVG('greeting',86)}</div></div>${q.code?`<pre class="question-code"><code>${highlightPython(q.code)}</code></pre>`:''}<div id="practice-interaction">${interaction}</div><div class="practice-tools"><div class="practice-tools-left"><button class="btn btn-secondary" type="button" data-action="open-notes">${icon('bookOpen',15)} ${esc(t('notes'))}</button><button class="btn btn-secondary" type="button" data-action="preview">${icon('play',14)} ${esc(t('preview'))}</button></div><small>${esc(t('previewDesc'))}</small></div><div class="preview-output" id="preview-panel"><div class="preview-output-head"><strong>${icon('terminal',15)} ${esc(t('output'))}</strong><small>PYTHON</small></div><pre id="preview-text">${esc(t('outputReady'))}</pre></div><div class="feedback-panel" id="feedback-panel" hidden><strong id="feedback-heading"></strong><p id="feedback-explanation"></p></div></div><div class="practice-bottom"><span>${esc(t('question'))} ${questionIndex+1}/${practiceQuestions.length}</span><button class="btn btn-primary" id="check-answer" type="button" disabled>${esc(t('check'))} ${icon('arrow',15)}</button><button class="btn btn-primary" id="next-question" type="button" hidden>${esc(t('nextQuestion'))} ${icon('arrow',15)}</button></div></article></section>`;
    updateCheckAvailability();
  }

  function updateCheckAvailability() {
    const button = $('check-answer');
    if (!button) return;
    const q = practiceQuestions[questionIndex];
    let ready = false;
    if (q.type === 'mcq') ready = selectedOption !== null;
    if (q.type === 'build') ready = selectedTokens.length > 0;
    if (q.type === 'fix') ready = Boolean($('fix-code')?.value.trim());
    button.disabled = !ready;
  }

  function renderBuilderAnswer() {
    const zone = $('builder-answer');
    if (!zone) return;
    const q = practiceQuestions[questionIndex];
    zone.innerHTML = selectedTokens.length
      ? selectedTokens.map((index, i)=>`<button class="builder-token selected" type="button" data-remove-token="${i}" aria-label="${esc(t('removeToken'))}">${esc(q.tokens[index])}${icon('close',12)}</button>`).join('')
      : `<span class="builder-placeholder">${esc(t('build'))}</span>`;
    updateCheckAvailability();
  }

  function getUserAnswer(q) {
    if (q.type === 'mcq') return selectedOption;
    if (q.type === 'build') return selectedTokens;
    if (q.type === 'fix') return $('fix-code')?.value || '';
    return null;
  }

  function normalizeCode(s) { return String(s).replace(/\r/g,'').split('\n').map((line)=>line.replace(/[ \t]+$/g,'')).join('\n').trim(); }

  function checkAnswer() {
    if (answerChecked) return;
    const q = practiceQuestions[questionIndex];
    let correct = false;
    if (q.type === 'mcq') correct = selectedOption === q.answer;
    if (q.type === 'build') correct = JSON.stringify(selectedTokens) === JSON.stringify(q.answerOrder);
    if (q.type === 'fix') correct = normalizeCode($('fix-code')?.value) === normalizeCode(q.answer);
    answerChecked = true;
    const panel = $('feedback-panel');
    const heading = $('feedback-heading');
    const explanation = $('feedback-explanation');
    panel.hidden = false;
    panel.classList.add(correct ? 'success' : 'error');
    heading.textContent = correct ? t('correct') : t('incorrect');
    explanation.innerHTML = `<b>${esc(t('explanation'))}:</b> ${esc(tr(q.explanation))}`;
    $('check-answer').hidden = true;
    $('next-question').hidden = false;
    if (correct) {
      sessionCorrect++;
      sessionXp += 10;
      updateStreak();
      state.xp += 10;
      state.dailyXp += 10;
      if (state.dailyDate !== localDate()) { state.dailyDate = localDate(); state.dailyXp = 10; }
      state.mistakes = state.mistakes.filter((m) => !(m.lessonId === currentLesson?.id && tr(m.question?.prompt) === tr(q.prompt) && m.question?.type === q.type));
      playTone(true);
      if (questionIndex === practiceQuestions.length - 1) launchConfetti();
    } else {
      state.hearts = Math.max(0, state.hearts - 1);
      state.lastHeartTick = Date.now();
      playTone(false);
      $('practice-card').classList.add('shake');
      const mistake = { lessonId: currentLesson?.id || 0, questionId: questionIndex, question: q, savedAt: Date.now() };
      if (!state.mistakes.some((m) => m.lessonId === mistake.lessonId && m.questionId === mistake.questionId)) state.mistakes.push(mistake);
    }
    saveState();
    updateHeader();
    document.querySelectorAll('.option-button,.builder-token,.fix-input').forEach((el)=>el.disabled = true);
    if (q.type === 'mcq') {
      document.querySelectorAll('.option-button').forEach((el,i)=>{
        if (i === q.answer) el.classList.add('correct-choice');
        else if (i === selectedOption && !correct) el.classList.add('wrong-choice');
      });
    }
  }

  function nextQuestion() {
    questionIndex++;
    if (questionIndex < practiceQuestions.length) renderPractice();
    else finishLesson();
  }

  function finishLesson() {
    const lessonId = currentLesson?.id;
    const isReview = Boolean(state.reviewingMistakes);
    if (!isReview && lessonId && !completed(lessonId)) {
      state.completedLessons.push(lessonId);
      state.xp += 20;
      state.dailyXp += 20;
      sessionXp += 20;
      if (state.dailyDate !== localDate()) { state.dailyDate = localDate(); state.dailyXp = 20; }
    }
    updateBadges();
    saveState();
    renderResult(isReview);
  }

  function renderResult(isReview = false) {
    updateHeader();
    const total = practiceQuestions.length;
    const accuracy = total ? Math.round(sessionCorrect/total*100) : 0;
    $('main-content').innerHTML = `<section class="result-card"><div class="result-mascot">${getMascotSVG('celebrate',170)}</div><span class="eyebrow">SWALLOW · ${esc(t('lessonDone'))}</span><h1>${esc(t('resultTitle'))}</h1><p>${esc(t('resultDesc'))}</p><div class="result-stats"><div class="result-stat"><strong>${format(sessionXp)}</strong><span>${esc(t('earned'))}</span></div><div class="result-stat"><strong>${accuracy}%</strong><span>${esc(t('accuracy'))}</span></div><div class="result-stat"><strong>${sessionCorrect}/${total}</strong><span>${esc(t('questions'))}</span></div></div><div class="result-actions"><button class="btn btn-primary" type="button" data-action="result-home">${esc(t('backHome'))} ${icon('arrow',15)}</button>${!isReview && currentLesson?.id < 24 ? `<button class="btn btn-secondary" type="button" data-lesson="${currentLesson.id+1}">${esc(t('next'))} ${icon('chevron',15)}</button>` : ''}</div></section>`;
    currentPage = 'result';
  }

  function renderMistakes() {
    updateHeader();
    const list = state.mistakes;
    const content = list.length ? `<div class="mistakes-list">${list.map((m,index)=>{
      const lesson = getLesson(m.lessonId);
      const q = m.question || lesson?.questions?.[m.questionId];
      return `<div class="mistake-row"><div class="mistake-symbol">${icon('code',20)}</div><div class="mistake-copy"><strong>${esc(tr(q?.prompt) || t('question'))}</strong><p>${esc(lesson ? `${t('lesson')} ${lesson.id} · ${tr(lesson.title)}` : '')}</p></div><button class="btn btn-secondary" type="button" data-review="${index}">${esc(t('review'))} ${icon('arrow',14)}</button></div>`;
    }).join('')}</div>` : `<div class="empty-state">${getMascotSVG('encouraging',144)}<h2>${esc(t('emptyMistakes'))}</h2><p>${esc(t('emptyMistakesDesc'))}</p><button class="btn btn-primary" type="button" data-view="map">${esc(t('goLearn'))} ${icon('arrow',15)}</button></div>`;
    $('main-content').innerHTML = `${pageHeading(t('mistakesTitle'),t('mistakesDesc'))}${content}`;
  }

  function startMistakeReview(index) {
    const m = state.mistakes[index];
    if (!m) return;
    const lesson = getLesson(m.lessonId);
    if (!lesson) return;
    currentLesson = lesson;
    const list = state.mistakes.filter((entry)=>entry.lessonId === m.lessonId).map((entry)=>entry.question || lesson.questions[entry.questionId]).filter(Boolean);
    startPractice(list.length ? list : [m.question || lesson.questions[m.questionId]], true);
  }

  function renderLeaderboard() {
    updateHeader();
    const rows = [{ name: state.displayName || t('you'), xp: state.xp, you: true }];
    $('main-content').innerHTML = `${pageHeading(t('localRank'),t('localRankDesc'))}<section class="panel panel-pad"><div class="rank-card"><div class="rank-row you"><span class="rank-position">1</span><span class="rank-avatar">${icon('user',18)}</span><span class="rank-name"><strong>${esc(rows[0].name)}</strong><small>${esc(t('you'))} · ${esc(t('localOnly'))}</small></span><strong class="rank-xp">${format(rows[0].xp)} ${esc(t('points'))}</strong></div></div></section>`;
  }

  function renderProfile() {
    updateHeader();
    $('main-content').innerHTML = `${pageHeading(t('profileTitle'),t('profileDesc'))}<div class="settings-grid"><section class="setting-card"><h3>${icon('user',18)} ${esc(t('displayName'))}</h3><input class="setting-input" id="display-name" maxlength="28" value="${esc(state.displayName)}"><button class="btn btn-primary" type="button" data-action="save-profile">${esc(t('save'))}</button></section><section class="setting-card"><h3>${icon('globe',18)} ${esc(t('language'))}</h3><select class="setting-select" id="profile-language"><option value="uz">O‘zbekcha</option><option value="en">English</option><option value="ru">Русский</option></select><p>${esc(t('localOnly'))}</p></section><section class="setting-card"><h3>${icon('moon',18)} ${esc(t('theme'))}</h3><label class="setting-switch"><span>${esc(state.theme === 'dark' ? t('dark') : t('light'))}</span><button class="switch ${state.theme==='dark'?'on':''}" type="button" data-action="theme" aria-checked="${state.theme==='dark'}" role="switch" aria-label="${esc(t('theme'))}"><i></i></button></label></section><section class="setting-card"><h3>${icon('medal',18)} ${esc(t('achievements'))}</h3><p>${state.badges.length}/4 ${esc(t('unlocked').toLowerCase())}</p></section><section class="setting-card"><h3>${icon('refresh',18)} ${esc(t('reset'))}</h3><button class="btn btn-danger" type="button" data-action="reset-progress">${esc(t('reset'))}</button></section></div><div class="section-block"><div class="section-top"><div><h2>${esc(t('achievements'))}</h2></div></div><div class="badge-grid">${renderBadgeCards()}</div></div>`;
    $('profile-language').value = lang();
  }

  function openNotes() {
    if (!currentLesson) return;
    const th = currentLesson.theory;
    const modal = $('modal-root');
    modal.innerHTML = `<div class="modal-root" role="presentation"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="notes-heading"><div class="modal-head"><div><span class="eyebrow">${esc(t('theory'))}</span><h2 id="notes-heading">${esc(t('notesTitle'))} · ${esc(tr(currentLesson.title))}</h2></div><button class="icon-button" type="button" data-action="close-modal" aria-label="${esc(t('close'))}">${icon('close')}</button></div><div class="modal-body"><section class="notes-section"><h3>${esc(t('mental'))}</h3><p>${esc(tr(th.mental))}</p></section><section class="notes-section"><h3>${esc(t('codeWalk'))}</h3><pre class="notes-code">${esc(th.code)}</pre>${th.annotations.map((a)=>`<p>${esc(tr(a))}</p>`).join('')}</section><section class="notes-section"><h3>${esc(t('pitfalls'))}</h3>${th.pitfalls.map((a)=>`<p>${esc(tr(a))}</p>`).join('')}</section><section class="notes-section"><h3>${esc(t('syntax'))}</h3><p>${esc(tr(th.syntax))}</p><pre class="notes-code">${esc(th.exampleCode)}

${esc(tr(th.exampleOutput))}</pre></section></div><div class="modal-head"><button class="btn btn-primary" type="button" data-action="close-modal">${esc(t('close'))}</button></div></section></div>`;
  }

  function closeModal() { $('modal-root').innerHTML = ''; }

  function runPythonPreview() {
    const q = practiceQuestions[questionIndex];
    const panel = $('preview-panel');
    const output = $('preview-text');
    panel.classList.add('visible');
    output.textContent = t('runPython');
    let code = q.code || '';
    if (q.type === 'build') code = selectedTokens.map((i)=>q.tokens[i]).join('');
    if (q.type === 'fix') code = $('fix-code')?.value || '';
    if (!code.trim()) {
      output.textContent = tr(q.previewOutput) || t('outputReady');
      return;
    }
    if (previewWorker) previewWorker.terminate();
    clearTimeout(previewTimer);
    try {
      const worker = new Worker('./python-worker.js');
      previewWorker = worker;
      const id = ++previewId;
      worker.onmessage = (event) => {
        if (id !== previewId) return;
        clearTimeout(previewTimer);
        const data = event.data || {};
        if (data.type === 'ready') { worker.postMessage({ type: 'run', id, code }); return; }
        if (data.type === 'runtime-error') { output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`; worker.terminate(); previewWorker = null; return; }
        if (data.id !== id) return;
        output.textContent = data.error ? `${t('runFailed')}: ${data.error}` : (data.output || '(no output)');
        worker.terminate(); previewWorker = null;
      };
      worker.onerror = () => {
        output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`;
        worker.terminate(); previewWorker = null;
      };
      worker.postMessage({ type: 'init' });
      previewTimer = setTimeout(() => {
        if (previewWorker === worker) {
          output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`;
          worker.terminate(); previewWorker = null;
        }
      }, 45000);
    } catch {
      output.textContent = `${t('runtimeNeedsNet')}\n${t('previewFallback')}\n${tr(q.previewOutput) || ''}`;
    }
  }

  function playTone(success) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioContext = audioContext || new AudioCtx();
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = 'sine';
      osc.frequency.value = success ? 660 : 220;
      gain.gain.setValueAtTime(.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.065, audioContext.currentTime + .025);
      gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + .18);
      osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + .19);
    } catch { /* Audio is optional on unsupported devices. */ }
  }

  function launchConfetti() {
    const host = $('confetti-layer');
    if (!host) return;
    host.innerHTML = Array.from({length:32},(_,i)=>`<i class="confetti-piece" style="--i:${i};--delay:${(i%8)*.04}s;--drift:${(i%2?1:-1)*(30+(i%5)*12)}px"></i>`).join('');
    setTimeout(()=>{ host.innerHTML=''; },1800);
  }

  function openResetModal() {
    $('modal-root').innerHTML = `<div class="modal-root"><section class="modal-card" role="dialog" aria-modal="true"><div class="modal-head"><h2>${esc(t('reset'))}</h2><button class="icon-button" data-action="close-modal" type="button">${icon('close')}</button></div><div class="modal-body"><p>${esc(t('resetConfirm'))}</p></div><div class="modal-head"><button class="btn btn-secondary" data-action="close-modal" type="button">${esc(t('cancel'))}</button><button class="btn btn-danger" data-action="confirm-reset" type="button">${esc(t('confirm'))}</button></div></section></div>`;
  }

  function handleAction(action) {
    if (action === 'continue') openLesson(activeLessonId());
    if (action === 'to-map') setPage('map');
    if (action === 'theory-back') { theoryIndex = Math.max(0,theoryIndex-1); renderTheory(); }
    if (action === 'theory-next') { if (theoryIndex < 3) { theoryIndex++; renderTheory(); } else startPractice(); }
    if (action === 'open-notes') openNotes();
    if (action === 'close-modal') closeModal();
    if (action === 'preview') runPythonPreview();
    if (action === 'exit-practice') setPage('map');
    if (action === 'result-home') setPage('home');
    if (action === 'save-profile') {
      state.displayName = $('display-name').value.trim().slice(0,28) || 'SWALLOW learner';
      if ($('profile-language')) state.language = $('profile-language').value;
      saveState(); updateHeader(); renderProfile(); toast(t('saved'));
    }
    if (action === 'theme') { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); updateHeader(); if (currentPage === 'profile') renderProfile(); }
    if (action === 'reset-progress') openResetModal();
    if (action === 'confirm-reset') { closeModal(); localStorage.removeItem(STORAGE_KEY); state = { ...DEFAULT_STATE }; saveState(); setPage('home'); toast(t('saved')); }
  }

  document.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]');
    if (action) { handleAction(action.dataset.action); return; }
    const page = event.target.closest('[data-view]');
    if (page) { setPage(page.dataset.view); return; }
    const lesson = event.target.closest('[data-lesson]');
    if (lesson) { openLesson(Number(lesson.dataset.lesson)); return; }
    const unit = event.target.closest('[data-unit]');
    if (unit) { setPage('map'); return; }
    const option = event.target.closest('[data-option]');
    if (option && !answerChecked) {
      selectedOption = Number(option.dataset.option);
      document.querySelectorAll('.option-button').forEach((button)=>button.classList.toggle('selected',button===option));
      updateCheckAvailability(); return;
    }
    const token = event.target.closest('[data-token]');
    if (token && !answerChecked) {
      const index = Number(token.dataset.token);
      if (!selectedTokens.includes(index)) selectedTokens.push(index);
      token.disabled = true; renderBuilderAnswer(); return;
    }
    const remove = event.target.closest('[data-remove-token]');
    if (remove && !answerChecked) {
      selectedTokens.splice(Number(remove.dataset.removeToken),1);
      document.querySelectorAll('.builder-bank [data-token]').forEach((button)=>{ button.disabled = selectedTokens.includes(Number(button.dataset.token)); });
      renderBuilderAnswer(); return;
    }
    const review = event.target.closest('[data-review]');
    if (review) { startMistakeReview(Number(review.dataset.review)); return; }
    if (event.target.closest('#check-answer')) { checkAnswer(); return; }
    if (event.target.closest('#next-question')) { nextQuestion(); return; }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'fix-code') updateCheckAvailability();
  });
  $('language-select')?.addEventListener('change', (event) => {
    state.language = event.target.value;
    saveState(); updateHeader();
    if (currentPage === 'home') renderHome();
    else if (currentPage === 'map') renderMap();
    else if (currentPage === 'theory') renderTheory();
    else if (currentPage === 'practice') renderPractice();
    else if (currentPage === 'mistakes') renderMistakes();
    else if (currentPage === 'leaderboard') renderLeaderboard();
    else if (currentPage === 'profile') renderProfile();
    else if (currentPage === 'result') renderResult(Boolean(state.reviewingMistakes));
  });

  function init() {
    if (!state.dailyDate || state.dailyDate !== localDate()) { state.dailyDate = localDate(); state.dailyXp = 0; }
    updateBadges();
    updateHeader();
    setPage('home');
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  init();
})();
