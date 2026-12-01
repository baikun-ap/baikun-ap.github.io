import Listening from './Listening';
import { plural, t } from '../i18n';

/**
 * The exam calendar of the semester: each exam with its date, days left and
 * the section of the site that prepares for it. Listening practice for the
 * final lives here too (#/exams/listen).
 */

interface Exam { key: string; zh: string; ru: string; en: string; kind: 'final' | 'midterm'; date?: string; when?: { ru: string; en: string }; href?: string; note: { ru: string; en: string } }

const EXAMS: Exam[] = [
  { key: 'linear', zh: '线', ru: 'Линейная алгебра', en: 'Linear Algebra', kind: 'final', date: '2026-12-14', href: '#/linear',
    note: { ru: 'Lay, «Linear Algebra and Its Applications»: конспекты и задачи по слайдам курса.', en: 'Lay, Linear Algebra and Its Applications: notes and problems from the course slides.' } },
  { key: 'calc-mid', zh: '微', ru: 'Калькулус', en: 'Calculus', kind: 'midterm', date: '2026-12-14', href: '#/calculus',
    note: { ru: 'Varberg, Purcell, Rigdon, «Calculus»: главы 1–3 — пределы, производная, её применения. Конспект, тест, задачи с решением.', en: 'Varberg, Purcell, Rigdon, Calculus: chapters 1–3 — limits, the derivative, its applications. Notes, quizzes, worked problems.' } },
  { key: 'culture', zh: '文', ru: 'Китайская культура', en: 'Chinese Culture', kind: 'final', date: '2027-01-08', href: '#/culture',
    note: { ru: 'Курс 中国文化概况: 13 тем (одежда — по слайдам), конспекты, термины, тесты и пробный тест.', en: 'The 中国文化概况 course: 13 topics (clothing from the slides), notes, terms, quizzes and a mock test.' } },
  { key: 'micro', zh: '经', ru: 'Микроэкономика', en: 'Microeconomics', kind: 'final', date: '2027-01-11', href: '#/micro',
    note: { ru: '4 задания × 20 вопросов, на экзамене 50 из них.', en: '4 assignments × 20 questions, 50 of them on the exam.' } },
  { key: 'listen', zh: '听', ru: 'Китайский: аудирование', en: 'Chinese Listening', kind: 'final', href: '#/exams/listen', when: { ru: 'дата уточняется', en: 'date to be confirmed' },
    note: { ru: '《汉语听力教程》 том 1, уроки 1–15: вопросы, диалоги, диктант, тоны.', en: '《汉语听力教程》 Book 1, lessons 1–15: questions, dialogues, dictation, tones.' } },
  { key: 'calc-final', zh: '积', ru: 'Калькулус', en: 'Calculus', kind: 'final', href: '#/calculus', when: { ru: 'январь, дата уточняется', en: 'January, date to be confirmed' },
    note: { ru: 'Главы 1–5: ещё определённый интеграл и его применения (площади, объёмы, длина дуги).', en: 'Chapters 1–5: adds the definite integral and its applications (areas, volumes, arc length).' } },
];

const DAY = 86_400_000;
const daysLeft = (iso: string) => {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - today) / DAY);
};
const fmt = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString(t('ru-RU', 'en-GB'), { day: 'numeric', month: 'long', weekday: 'short' });

export default function Exams({ part, sub }: { part?: string; sub?: string }) {
  if (part === 'listen') return <Listening mode="final" sub={sub} />;
  const list = [...EXAMS].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
  return (
    <div className="page mt exams">
      <span className="eyebrow">{t('考试 · ЭКЗАМЕНЫ', '考试 · EXAMS')}</span>
      <h1 className="serif h1">{t('Экзамены семестра', 'This semester’s exams')}</h1>
      <p className="muted lead">{t('Даты, сколько дней осталось и где готовиться.', 'Dates, days left and where to prepare.')}</p>
      <div className="exam-list">
        {list.map((x) => {
          const n = x.date ? daysLeft(x.date) : undefined;
          const left = n === undefined ? (x.when ? t(x.when.ru, x.when.en) : '')
            : n > 0 ? t(`через ${n} ${plural(n, 'день', 'дня', 'дней')}`, `in ${n} day${n === 1 ? '' : 's'}`)
            : n === 0 ? t('сегодня!', 'today!') : t('прошёл', 'done');
          const body = (
            <>
              <span className="mt-zh zh">{x.zh}</span>
              <div>
                <h3>{t(x.ru, x.en)} <span className="exam-kind">{x.kind === 'final' ? t('файнал', 'final') : t('мидтерм', 'midterm')}</span></h3>
                <p className="exam-when"><b>{x.date ? fmt(x.date) : t('Дата', 'Date')}</b> · <span className={n !== undefined && n >= 0 && n <= 14 ? 'exam-soon' : ''}>{left}</span></p>
                <p className="muted small">{t(x.note.ru, x.note.en)}</p>
              </div>
            </>
          );
          return x.href
            ? <a key={x.key} className="panel mt-part exam-card" href={x.href}>{body}</a>
            : <div key={x.key} className="panel mt-part exam-card micro-off">{body}</div>;
        })}
      </div>
    </div>
  );
}
