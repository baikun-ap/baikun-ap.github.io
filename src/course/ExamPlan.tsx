import { useEffect } from 'react';
import { ALL_TASKS, MY_EXAMS, PHASES, SUBJ, type PlanDay, type PlanTask } from '../content/exam-plan';
import { daysBetween, today } from '../lib/date';
import { plural, t } from '../i18n';
import { useCourseCtx } from './ui';

/**
 * #/exams/plan — the day-by-day revision plan to the end of the winter
 * session: today's tasks first, then every day with ticks that sync.
 */

const fmt = (iso: string, long = false) => new Date(`${iso}T12:00:00`).toLocaleDateString(t('ru-RU', 'en-GB'),
  long ? { day: 'numeric', month: 'long', weekday: 'long' } : { day: 'numeric', month: 'short', weekday: 'short' });

function Task({ x, done, onTick }: { x: PlanTask; done: boolean; onTick: (v: boolean) => void }) {
  const s = SUBJ[x.subj];
  return (
    <li className={`plan-task${done ? ' done' : ''}${x.exam ? ' exam' : ''}`} data-subj={x.subj}>
      <label>
        <input type="checkbox" checked={done} onChange={(e) => onTick(e.target.checked)} />
        <span className="plan-subj zh" title={t(s.ru, s.en)}>{s.zh}</span>
        <span className="plan-text"><b>{t(s.ru, s.en)}.</b> {t(x.ru, x.en)}</span>
      </label>
      {x.href && <a className="plan-go" href={x.href}>{t('Открыть', 'Open')} →</a>}
    </li>
  );
}

function Day({ d, now, isDone, tick }: { d: PlanDay; now: string; isDone: (id: string) => boolean; tick: (id: string, v: boolean) => void }) {
  const all = d.tasks.every((x) => isDone(x.id));
  const state = d.date === now ? 'today' : d.date < now ? 'past' : 'future';
  return (
    <section id={`d-${d.date}`} className={`panel plan-day ${state}${all ? ' complete' : ''}`}>
      <h3 className="plan-date">
        {fmt(d.date)}
        {state === 'today' && <span className="exam-kind">{t('сегодня', 'today')}</span>}
        {d.tasks.some((x) => x.exam) && <span className="exam-kind plan-exam-tag">{t('экзамен', 'exam')}</span>}
        {all && <span className="plan-check" aria-label={t('всё сделано', 'all done')}>✓</span>}
      </h3>
      <ul className="plan-tasks">
        {d.tasks.map((x) => <Task key={x.id} x={x} done={isDone(x.id)} onTick={(v) => tick(x.id, v)} />)}
      </ul>
    </section>
  );
}

export default function ExamPlan() {
  const { state, actions } = useCourseCtx();
  const now = today();
  const isDone = (id: string) => state?.plan?.[id]?.ok === 1;
  const tasks = ALL_TASKS();
  const done = tasks.filter((x) => isDone(x.id)).length;
  const days = PHASES.flatMap((p) => p.days);
  const todayDay = days.find((d) => d.date === now);
  const next = days.find((d) => d.date > now);
  const overdue = days.filter((d) => d.date < now).flatMap((d) => d.tasks).filter((x) => !x.exam && !isDone(x.id)).length;

  useEffect(() => {
    const el = document.getElementById(`d-${now}`);
    if (el && location.hash.endsWith('/today')) el.scrollIntoView({ block: 'start' });
  }, [now]);

  return (
    <div className="page mt exams plan">
      <a className="back" href="#/exams">← {t('Экзамены', 'Exams')}</a>
      <span className="eyebrow">{t('计划 · ПЛАН', '计划 · PLAN')}</span>
      <h1 className="serif h1">{t('План подготовки к сессии', 'Exam revision plan')}</h1>
      <p className="muted lead">{t(
        '2026IET-2, китайский A1. По официальному расписанию 2026–2027-1: шесть экзаменов с 14 декабря по 11 января. Каждый день — 2–4 задачи со ссылкой на нужный раздел сайта.',
        '2026IET-2, Chinese A1. From the official 2026–2027-1 timetable: six exams from 14 December to 11 January. Each day has 2–4 tasks linking to the right part of the site.')}</p>

      <div className="plan-exams">
        {MY_EXAMS.map((x) => {
          const n = daysBetween(now, x.date);
          const s = SUBJ[x.subj];
          return (
            <a key={x.subj} className={`panel plan-exam${n < 0 ? ' past' : ''}`} href={`#/exams/plan#d-${x.date}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(`d-${x.date}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
              <span className="mt-zh zh">{s.zh}</span>
              <span>
                <b>{t(s.ru, s.en)}</b> <span className="zh muted small">{x.zhName}</span><br />
                {fmt(x.date)} · {x.time} · <b>{x.room}</b><br />
                <span className={n >= 0 && n <= 7 ? 'exam-soon' : 'muted'}>
                  {n > 0 ? t(`через ${n} ${plural(n, 'день', 'дня', 'дней')}`, `in ${n} day${n === 1 ? '' : 's'}`) : n === 0 ? t('сегодня!', 'today!') : t('прошёл', 'done')}
                </span>
              </span>
            </a>
          );
        })}
      </div>

      <div className="panel plan-sum">
        <div className="plan-bar" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={done}>
          <span style={{ width: `${Math.round((done / tasks.length) * 100)}%` }} />
        </div>
        <p className="small">{t(`Сделано ${done} из ${tasks.length} задач.`, `${done} of ${tasks.length} tasks done.`)}
          {overdue > 0 && <> {t(`Не отмечено за прошлые дни: ${overdue} — сделай их сегодня первыми или в выходной.`, `Unticked from past days: ${overdue} — do them first today or at the weekend.`)}</>}</p>
      </div>

      {todayDay
        ? <><h2 className="serif h2">{t('Сегодня', 'Today')} · {fmt(now, true)}</h2><Day d={todayDay} now={now} isDone={isDone} tick={actions.markPlan} /></>
        : next && <p className="muted">{t('Ближайший день плана', 'Next day of the plan')}: <a href={`#/exams/plan`} onClick={(e) => { e.preventDefault(); document.getElementById(`d-${next.date}`)?.scrollIntoView({ behavior: 'smooth' }); }}>{fmt(next.date, true)}</a></p>}

      <div className="panel plan-rules">
        <h2 className="serif h3">{t('Правила, чтобы сдать на отлично', 'Rules for top marks')}</h2>
        <ol>
          <li>{t('Каждый день 20 минут карточек китайского — даже в дни экзаменов по математике. Слова забываются быстрее всего.', 'Every day, 20 minutes of Chinese flashcards — even on maths exam days. Words fade fastest.')} <a href="#/cards">{t('Карточки', 'Cards')} →</a></li>
          <li>{t('Сначала вспомни, потом смотри: тест и задачи без подсказок, конспект — только после ошибки.', 'Recall first, look second: quizzes and problems without hints, notes only after a mistake.')}</li>
          <li>{t('Каждая ошибка — в «Ошибки» и решить заново через 1–2 дня. Пробник без разбора ничего не даёт.', 'Every mistake goes to “Mistakes” and gets solved again 1–2 days later. A mock without review is wasted.')}</li>
          <li>{t('Пробные экзамены — строго на время, как настоящие: 2 часа, телефон в другой комнате.', 'Mock exams are strictly timed like the real ones: 2 hours, phone in another room.')}</li>
          <li>{t('Блоки по 50 минут, 10 минут перерыв. Сон 7–8 часов, особенно накануне экзамена: в ночь перед экзаменом не учить.', '50-minute blocks, 10-minute breaks. 7–8 hours of sleep, above all before an exam: no all-nighters.')}</li>
          <li>{t('Спроси преподавателей формат: какие главы, сколько заданий, можно ли калькулятор. Особенно — даты мидтерма по калькулусу.', 'Ask the teachers about the format: which chapters, how many tasks, calculator or not. Above all, the calculus midterm date.')}</li>
          <li>{t('Достань прошлые билеты у старших курсов (2025IET) и спроси у преподавателя, что будет. Задачи сайта — тренировка, а настоящий формат знает только кафедра.', 'Get past papers from the year above (2025IET) and ask the teacher what is coming. The site’s tasks are training; only the department knows the real format.')}</li>
          <li>{t('Математику решай ручкой на бумаге, как на экзамене, и вперемешку: в пробнике задачи из разных глав, чтобы учиться узнавать, какой метод нужен.', 'Do maths with a pen on paper, as in the exam, and mixed: a mock mixes chapters so you learn to spot which method a task needs.')}</li>
          <li>{t('Объясняй вслух: после раздела расскажи его «другу» за 2 минуты без конспекта. Где запнулся — там и дыра.', 'Explain out loud: after a section, tell it to a “friend” in 2 minutes without notes. Where you stumble is the gap.')}</li>
          <li>{t('На экзамене: сначала пролистать весь билет, начать с лёгкого, поделить время по баллам, за 10 минут до конца — проверка.', 'In the exam: skim the whole paper first, start with the easy tasks, split time by marks, check in the last 10 minutes.')}</li>
          <li>{t('В день экзамена: студенческий, 2 ручки, карандаш, ластик; прийти за 20 минут; проверить аудиторию накануне.', 'On exam day: student ID, 2 pens, pencil, eraser; arrive 20 minutes early; check the room the day before.')}</li>
        </ol>
      </div>

      <details className="panel plan-why">
        <summary className="serif h3">{t('Гайд: откуда эта стратегия и почему она работает', 'Guide: where this strategy comes from and why it works')}</summary>
        <p>{t(
          'Гарантии на 100% не даёт ни один план: результат зависит от того, сделаешь ли ты задачи, и от того, совпадёт ли материал с билетом. Но план собран только из приёмов, у которых в исследованиях памяти и обучения самые сильные доказательства. В большом обзоре Dunlosky и коллег (2013) из десяти популярных приёмов «высокую пользу» получили всего два: самопроверка и распределённое повторение. Перечитывание и выделение маркером оказались малополезными.',
          'No plan can promise 100%: the result depends on doing the tasks and on how well the material matches the paper. But this plan uses only the techniques with the strongest evidence in research on memory and learning. In the large review by Dunlosky and colleagues (2013), only two of ten popular techniques were rated high utility: practice testing and distributed practice. Rereading and highlighting rated low.')}</p>
        <ul className="plan-why-list">
          <li><b>{t('Самопроверка вместо перечитывания', 'Testing instead of rereading')}</b> — {t('тесты, задачи без подсказок, пробники. Через неделю студенты, которые проверяли себя, помнили заметно больше тех, кто перечитывал.', 'quizzes, problems without hints, mocks. A week later, students who tested themselves remembered clearly more than those who reread.')} <span className="muted">Roediger &amp; Karpicke, 2006, Psychological Science 17(3).</span></li>
          <li><b>{t('Распределённое повторение', 'Spacing')}</b> — {t('каждая тема возвращается через 1–2 дня, потом через неделю; карточки китайского — каждый день по интервалам. Это лучше, чем учить всё за одну ночь.', 'each topic returns after 1–2 days, then after a week; Chinese cards daily at intervals. It beats cramming everything in one night.')} <span className="muted">Cepeda et al., 2006, Psychological Bulletin 132(3).</span></li>
          <li><b>{t('Чередование задач', 'Interleaving')}</b> — {t('пробники мешают главы. В математике это заметно улучшало результат на итоговом тесте по сравнению с задачами «блоком» по одной теме.', 'mocks mix chapters. In maths this clearly improved final-test scores compared with blocks of one topic.')} <span className="muted">Rohrer &amp; Taylor, 2007, Instructional Science 35.</span></li>
          <li><b>{t('Объяснение себе', 'Self-explanation')}</b> — {t('проговаривать, почему решение верно, помогает понять, а не только запомнить.', 'saying why a solution works builds understanding, not just recall.')} <span className="muted">Chi et al., 1994, Cognitive Science 18.</span></li>
          <li><b>{t('Сон', 'Sleep')}</b> — {t('во сне выученное закрепляется. Бессонная ночь перед экзаменом отнимает больше, чем даёт.', 'sleep consolidates what you learned. An all-nighter before an exam costs more than it gives.')} <span className="muted">Diekelmann &amp; Born, 2010, Nature Reviews Neuroscience 11.</span></li>
          <li><b>{t('Конкретный план «когда и что»', 'A concrete when-and-what plan')}</b> — {t('заранее решённое «в среду делаю § 1.5 и 1.7» выполняют чаще, чем «надо бы позаниматься».', 'a decided “on Wednesday I do § 1.5 and 1.7” gets done more often than “I should study”.')} <span className="muted">Gollwitzer, 1999, American Psychologist 54(7).</span></li>
        </ul>
        <p>{t(
          'Порядок предметов взят из расписания: сначала то, что раньше, а перед каждым экзаменом — дни только на него. Объём на день посчитан по числу разделов на сайте. Если отстал — не бросай план: перенеси пропущенное на выходной и вычеркни повторы, а не новые темы.',
          'The order of subjects follows the timetable: earliest first, with days for only that subject before each exam. The daily load comes from the number of sections on the site. If you fall behind, don’t drop the plan: move missed tasks to the weekend and cut repeats, not new topics.')}</p>
      </details>

      {PHASES.map((p) => (
        <div key={p.ru} className="plan-phase">
          <h2 className="serif h2">{t(p.ru, p.en)}</h2>
          <p className="muted">{t(p.noteRu, p.noteEn)}</p>
          <div className="plan-days">
            {p.days.map((d) => <Day key={d.date} d={d} now={now} isDone={isDone} tick={actions.markPlan} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
