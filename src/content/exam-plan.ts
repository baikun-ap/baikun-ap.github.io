/**
 * The winter-session revision plan for 2026IET-2, Chinese group A1, built on
 * the official 2026–2027-1 exam timetable. Each day lists its tasks with a
 * link to the part of the site that trains them; the ticks are kept in
 * CourseState.plan and synced like the rest of the progress.
 */

export type Subj = 'la' | 'ca' | 'li' | 'zh' | 'cu' | 'mi' | 'rest';

export const SUBJ: Record<Subj, { zh: string; ru: string; en: string }> = {
  la: { zh: '线', ru: 'Линейная алгебра', en: 'Linear Algebra' },
  ca: { zh: '积', ru: 'Калькулус', en: 'Calculus' },
  li: { zh: '听', ru: 'Аудирование', en: 'Listening' },
  zh: { zh: '综', ru: 'Комплексный китайский', en: 'Comprehensive Chinese' },
  cu: { zh: '文', ru: 'Китайская культура', en: 'Chinese Culture' },
  mi: { zh: '经', ru: 'Микроэкономика', en: 'Microeconomics' },
  rest: { zh: '休', ru: 'Режим', en: 'Routine' },
};

/** The exams of 2026IET-2 (A1) from the timetable, in order. */
export const MY_EXAMS: { subj: Subj; date: string; time: string; room: string; zhName: string }[] = [
  { subj: 'la', date: '2026-12-14', time: '19:00–21:00', room: 'F3-a101', zhName: '线性代数与解析几何' },
  { subj: 'li', date: '2026-12-30', time: '14:00–16:00', room: 'F3-d308', zhName: '汉语听力（一）- A1' },
  { subj: 'ca', date: '2027-01-04', time: '9:00–11:00', room: 'F3-d201 / F3-d209', zhName: '微积分（一）' },
  { subj: 'zh', date: '2027-01-07', time: '9:00–11:00', room: 'F3-d409', zhName: '综合汉语（一）- A1' },
  { subj: 'cu', date: '2027-01-08', time: '15:00–17:00', room: 'F3a-111', zhName: '中国文化概况' },
  { subj: 'mi', date: '2027-01-11', time: '9:00–11:00', room: 'F3a-111', zhName: '微观经济学' },
];

export interface PlanTask { id: string; subj: Subj; ru: string; en: string; href?: string; exam?: boolean }
export interface PlanDay { date: string; tasks: PlanTask[] }
export interface Phase { ru: string; en: string; noteRu: string; noteEn: string; days: PlanDay[] }

type Raw = [Subj, string, string, string?, boolean?];
const day = (date: string, ...raw: Raw[]): PlanDay => ({
  date,
  tasks: raw.map(([subj, ru, en, href, exam], i) => ({ id: `${date}:${i}`, subj, ru, en, href, exam })),
});

const la = (codes: string[], ru = '', en = ''): Raw =>
  ['la', `§ ${codes.join(', ')}: конспект → тест → 3 задачи${ru}`, `§ ${codes.join(', ')}: notes → quiz → 3 problems${en}`, `#/linear/${codes[0].replace('.', '-')}`];
const ca = (from: string, to: string): Raw =>
  ['ca', `§ ${from}–${to}: конспект, тест, задачи с решением`, `§ ${from}–${to}: notes, quiz, worked problems`, `#/calculus/${from.replace('.', '-')}`];
const cu = (id: string, ru: string, en: string): Raw =>
  ['cu', `Тема «${ru}»: конспект, термины, тест`, `Topic “${en}”: notes, terms, quiz`, `#/culture/${id}`];

export const PHASES: Phase[] = [
  {
    ru: 'Этап 1 · Линейная алгебра', en: 'Stage 1 · Linear Algebra',
    noteRu: '2–14 декабря. Главное — линейная алгебра (19 разделов за 9 дней, потом 3 пробных экзамена). Параллельно 40 минут в день калькулус гл. 1–3 к мидтерму.',
    noteEn: '2–14 December. The focus is linear algebra (19 sections in 9 days, then 3 mock exams). Alongside, 40 minutes a day of calculus chapters 1–3 for the midterm.',
    days: [
      day('2026-12-02', la(['1.3', '1.4']), ca('1.1', '1.3')),
      day('2026-12-03', la(['1.5', '1.7']), ca('1.4', '1.6'), ['rest', 'Написать старшим (2025IET) про прошлые билеты; спросить преподавателей формат экзаменов и дату мидтерма по калькулусу', 'Message the year above (2025IET) for past papers; ask teachers about exam formats and the calculus midterm date']),
      day('2026-12-04', la(['2.1', '2.2']), ca('2.1', '2.3')),
      day('2026-12-05', la(['2.8', '2.9']), ['la', 'Задачи глав 1–2 без подсказок', 'Chapters 1–2 problems, no hints', '#/linear/problems'], ca('2.4', '2.6')),
      day('2026-12-06', la(['3.1', '3.2', '3.3']), ca('2.7', '2.9'), ['zh', 'Повтор уроков китайского этой недели + новые слова в карточки', 'Review this week’s Chinese lessons + add new words to cards', '#/course']),
      day('2026-12-07', la(['4.1', '4.2']), ca('3.1', '3.3')),
      day('2026-12-08', la(['4.3', '4.4']), ca('3.4', '3.6')),
      day('2026-12-09', la(['4.5'], ' + все ошибки', ' + all mistakes'), ['la', 'Работа над ошибками', 'Go through mistakes', '#/linear/mistakes'], ca('3.7', '3.9')),
      day('2026-12-10', la(['5.1', '5.2']), ['ca', 'Пробный мидтерм гл. 1–3 и разбор', 'Mock midterm ch. 1–3 and review', '#/calculus/midterm']),
      day('2026-12-11', ['la', 'Пробный экзамен №1 и разбор каждой ошибки', 'Mock exam #1, review every mistake', '#/linear/exam'], ['ca', 'Ошибки калькулуса', 'Calculus mistakes', '#/calculus/mistakes']),
      day('2026-12-12', ['la', 'Слабые разделы: перечитать конспект, решить заново', 'Weak sections: reread notes, solve again', '#/linear/mistakes'], ['la', 'Пробный экзамен №2 строго на время: 2 часа', 'Mock exam #2 strictly timed: 2 hours', '#/linear/exam'], ['ca', 'Пробный мидтерм №2', 'Mock midterm #2', '#/calculus/midterm']),
      day('2026-12-13', ['la', 'Лист формул от руки: RREF, A⁻¹ для 2×2, det и его свойства, Крамер, rank + nullity = n, собственные числа', 'Formula sheet by hand: RREF, 2×2 inverse, det and its properties, Cramer, rank + nullity = n, eigenvalues', '#/linear'], ['la', 'Пробный экзамен №3', 'Mock exam #3', '#/linear/exam'], ['rest', 'Сон до 23:00 — память закрепляется ночью', 'Asleep by 23:00 — memory settles overnight']),
      day('2026-12-14', ['la', 'Днём только лёгкий повтор листа формул, без новых тем', 'Daytime: light look at the formula sheet only, nothing new', '#/linear'], ['la', 'ЭКЗАМЕН 19:00–21:00 · F3-a101', 'EXAM 19:00–21:00 · F3-a101', undefined, true]),
    ],
  },
  {
    ru: 'Этап 2 · Калькулус, аудирование, культура, микро', en: 'Stage 2 · Calculus, listening, culture, micro',
    noteRu: '15–30 декабря. Калькулус гл. 4–5 и пробные финалы; аудирование по урокам 1–15 к 30 декабря; одна тема культуры в день (13 тем); микро — по одному заданию через день.',
    noteEn: '15–30 December. Calculus ch. 4–5 and mock finals; listening lessons 1–15 by 30 December; one culture topic a day (13 topics); micro — one assignment every other day.',
    days: [
      day('2026-12-15', ca('4.1', '4.2'), cu('clothing', 'Одежда', 'Clothing')),
      day('2026-12-16', ca('4.3', '4.4'), cu('geo', 'Земля и люди', 'Land and people'), ['mi', 'Задание 1: все 20 вопросов', 'Assignment 1: all 20 questions', '#/micro/a1']),
      day('2026-12-17', ca('4.5', '4.6'), cu('history', 'История и династии', 'History and dynasties'), ['li', 'Аудирование: уроки 1–3', 'Listening: lessons 1–3', '#/exams/listen']),
      day('2026-12-18', ca('5.1', '5.2'), cu('thought', 'Философия', 'Thought'), ['mi', 'Задание 2', 'Assignment 2', '#/micro/a2']),
      day('2026-12-19', ca('5.3', '5.4'), cu('lang', 'Язык и иероглифы', 'Language and characters'), ['li', 'Аудирование: уроки 4–6', 'Listening: lessons 4–6', '#/exams/listen'], ['zh', 'Комплексный китайский: уроки 1–5 (слова + грамматика)', 'Comprehensive Chinese: lessons 1–5 (words + grammar)', '#/course']),
      day('2026-12-20', ['ca', 'Пробный финал №1 (гл. 1–5) и разбор', 'Mock final #1 (ch. 1–5) and review', '#/calculus/final'], cu('lit', 'Литература', 'Literature'), ['mi', 'Задание 3', 'Assignment 3', '#/micro/a3']),
      day('2026-12-21', ['li', 'Аудирование: уроки 7–9 + диктант', 'Listening: lessons 7–9 + dictation', '#/exams/listen'], cu('arts', 'Искусство', 'Arts'), ['ca', 'Задачи гл. 1–2', 'Problems ch. 1–2', '#/calculus/problems']),
      day('2026-12-22', ['li', 'Аудирование: уроки 10–12', 'Listening: lessons 10–12', '#/exams/listen'], cu('sci', 'Изобретения и медицина', 'Inventions and medicine'), ['mi', 'Задание 4', 'Assignment 4', '#/micro/a4']),
      day('2026-12-23', ['li', 'Аудирование: уроки 13–15', 'Listening: lessons 13–15', '#/exams/listen'], cu('fest', 'Праздники и календарь', 'Festivals and the calendar'), ['ca', 'Задачи гл. 3', 'Problems ch. 3', '#/calculus/problems']),
      day('2026-12-24', ['li', 'Всё подряд: тоны, слоги, вопросы, диалоги, диктант', 'All in a row: tones, syllables, questions, dialogues, dictation', '#/exams/listen/all'], cu('food', 'Еда и чай', 'Food and tea'), ['mi', 'Ошибки микро по всем заданиям', 'Micro mistakes across all assignments', '#/micro/mistakes']),
      day('2026-12-25', ['ca', 'Задачи гл. 4–5', 'Problems ch. 4–5', '#/calculus/problems'], cu('arch', 'Архитектура', 'Architecture'), ['zh', 'Комплексный китайский: уроки 6–10', 'Comprehensive Chinese: lessons 6–10', '#/course']),
      day('2026-12-26', ['mi', 'Пробный экзамен: 50 вопросов', 'Mock exam: 50 questions', '#/micro/exam'], cu('custom', 'Обычаи и этикет', 'Customs and etiquette'), ['ca', 'Пробный финал №2', 'Mock final #2', '#/calculus/final']),
      day('2026-12-27', cu('modern', 'Современный Китай', 'Modern China'), ['li', 'Всё подряд №2', 'All in a row #2', '#/exams/listen/all'], ['zh', 'Комплексный китайский: уроки 11–15', 'Comprehensive Chinese: lessons 11–15', '#/course']),
      day('2026-12-28', ['li', 'Слабые уроки аудирования + тоны', 'Weak listening lessons + tones', '#/exams/listen'], ['cu', 'Пробный тест №1 по всем 13 темам', 'Mock test #1 on all 13 topics', '#/culture/exam'], ['ca', 'Ошибки калькулуса', 'Calculus mistakes', '#/calculus/mistakes']),
      day('2026-12-29', ['li', 'Всё подряд №3, переслушать ошибки', 'All in a row #3, replay mistakes', '#/exams/listen/all'], ['ca', 'Пробный финал №3', 'Mock final #3', '#/calculus/final'], ['rest', 'Сон до 23:00', 'Asleep by 23:00']),
      day('2026-12-30', ['li', 'Утром 30 минут: тоны и диктант, чтобы «включить ухо»', 'Morning, 30 min: tones and dictation to warm up the ear', '#/exams/listen'], ['li', 'ЭКЗАМЕН 14:00–16:00 · F3-d308', 'EXAM 14:00–16:00 · F3-d308', undefined, true], ['ca', 'Вечер: лист формул — производные, первообразные, площади, объёмы, длина дуги', 'Evening: formula sheet — derivatives, antiderivatives, areas, volumes, arc length', '#/calculus']),
    ],
  },
  {
    ru: 'Этап 3 · Пять экзаменов за восемь дней', en: 'Stage 3 · Five exams in eight days',
    noteRu: '31 декабря – 11 января. Перед каждым экзаменом — только его предмет, пробник на время и сон. Калькулус у IET-2 уже 4 января, а не 13-го, как у других групп.',
    noteEn: '31 December – 11 January. Before each exam: only its subject, a timed mock and sleep. IET-2 sits calculus on 4 January, not the 13th like the other groups.',
    days: [
      day('2026-12-31', ['ca', 'Пробный финал №4 строго на время (2 ч) и разбор', 'Mock final #4 strictly timed (2 h) and review', '#/calculus/final'], ['rest', 'Вечер свободен — Новый год', 'Evening off — New Year']),
      day('2027-01-01', ['ca', 'Слабые разделы: конспект + задачи заново', 'Weak sections: notes + problems again', '#/calculus/mistakes'], ['zh', 'Карточки и 20 иероглифов письмом', 'Flashcards and 20 characters by hand', '#/write']),
      day('2027-01-02', ['ca', 'Пробный финал №5', 'Mock final #5', '#/calculus/final'], ['mi', 'Задания 1–2: только вопросы с ошибками', 'Assignments 1–2: only the missed questions', '#/micro/mistakes']),
      day('2027-01-03', ['ca', 'Только лист формул и ошибки, без новых задач', 'Formula sheet and mistakes only, no new problems', '#/calculus'], ['rest', 'Проверить, в какой ты аудитории: F3-d201 или F3-d209. Сон до 23:00', 'Check your room: F3-d201 or F3-d209. Asleep by 23:00']),
      day('2027-01-04', ['ca', 'ЭКЗАМЕН 9:00–11:00 · F3-d201 / F3-d209', 'EXAM 9:00–11:00 · F3-d201 / F3-d209', undefined, true], ['zh', 'Вечер: комплексный китайский, уроки 1–5', 'Evening: Comprehensive Chinese, lessons 1–5', '#/course']),
      day('2027-01-05', ['zh', 'Уроки 6–10: слова, грамматика, тексты', 'Lessons 6–10: words, grammar, texts', '#/course'], ['zh', 'Иероглифы письмом по урокам 1–15', 'Characters by hand, lessons 1–15', '#/write'], ['cu', 'Культура: повтор 4 тем, где больше всего ошибок', 'Culture: review the 4 topics with the most mistakes', '#/culture/mistakes']),
      day('2027-01-06', ['zh', 'Уроки 11–15', 'Lessons 11–15', '#/course'], ['zh', 'Пробная работа по формату мидтерма', 'Mock paper in the midterm format', '#/midterm/paper'], ['cu', 'Пробный тест №2', 'Mock test #2', '#/culture/exam']),
      day('2027-01-07', ['zh', 'ЭКЗАМЕН 9:00–11:00 · F3-d409', 'EXAM 9:00–11:00 · F3-d409', undefined, true], ['cu', 'После обеда: термины (иероглиф + пиньинь) и пробный тест №3', 'Afternoon: terms (character + pinyin) and mock test #3', '#/culture/exam']),
      day('2027-01-08', ['cu', 'Утром: ошибки культуры', 'Morning: culture mistakes', '#/culture/mistakes'], ['cu', 'ЭКЗАМЕН 15:00–17:00 · F3a-111', 'EXAM 15:00–17:00 · F3a-111', undefined, true], ['rest', 'Вечер — отдых', 'Evening — rest']),
      day('2027-01-09', ['mi', 'Задания 1–2 заново + ошибки', 'Assignments 1–2 again + mistakes', '#/micro/a1'], ['mi', 'Пробный экзамен №2 (50 вопросов)', 'Mock exam #2 (50 questions)', '#/micro/exam']),
      day('2027-01-10', ['mi', 'Задания 3–4 заново', 'Assignments 3–4 again', '#/micro/a3'], ['mi', 'Пробный экзамен №3, разбор каждой ошибки', 'Mock exam #3, review every mistake', '#/micro/exam'], ['rest', 'Сон до 23:00', 'Asleep by 23:00']),
      day('2027-01-11', ['mi', 'ЭКЗАМЕН 9:00–11:00 · F3a-111 — последний!', 'EXAM 9:00–11:00 · F3a-111 — the last one!', undefined, true]),
    ],
  },
];

export const ALL_TASKS = (): PlanTask[] => PHASES.flatMap((p) => p.days.flatMap((d) => d.tasks));
