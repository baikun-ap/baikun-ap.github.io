import type { ReactNode } from 'react';
import { ALL_CALCULUS, CALC_MIDTERM_CHAPTERS, CALCULUS, CALCULUS_EXAM_SIZE } from '../content/calculus';
import type { MicroQ } from '../content/micro';
import { shuffle } from './exercises';
import { fmtMath, MathText } from './MathText';
import { MicroPart } from './Micro';
import { useCourseCtx } from './ui';
import { Runner } from './Write';
import { t } from '../i18n';

/**
 * Calculus (Varberg, Purcell, Rigdon, 9th ed., chapters 1–5): each section
 * with notes, a quiz and problems with worked solutions; a midterm mock
 * (chapters 1–3), a final mock (1–5), problems only, and the questions last
 * missed. Results are kept with the other quiz results in the synced
 * progress (ids "ca-…").
 */

const slug = (code: string) => code.replace('.', '-');
const chapterOf = (code: string) => Number(code.split('.')[0]);

export default function Calculus({ part, sub }: { part?: string; sub?: string }) {
  const { state } = useCourseCtx();
  const all = ALL_CALCULUS();
  const mid = CALCULUS.filter((s) => CALC_MIDTERM_CHAPTERS.includes(chapterOf(s.code))).flatMap((s) => s.questions);
  const m = (id: string) => state.micro?.[id]?.ok;
  const run = (title: string, make: () => MicroQ[], back = '#/calculus') => (
    <Shell title={title} back={back}>
      <Runner key={`${part}/${sub}`} make={make} backHref={back} backLabel={t('Назад', 'Back')}
        run={(items, done, start, onAt) => <MicroPart items={items} onFinish={done} start={start} onAt={onAt} fmt={fmtMath} />} />
    </Shell>
  );
  const isProblem = (q: MicroQ) => !q.options?.length;

  if (part === 'midterm') return run(t(`Пробный мидтерм · главы 1–3 · ${CALCULUS_EXAM_SIZE} заданий`, `Mock midterm · chapters 1–3 · ${CALCULUS_EXAM_SIZE} tasks`), () => shuffle(mid).slice(0, CALCULUS_EXAM_SIZE));
  if (part === 'final') return run(t(`Пробный файнал · главы 1–5 · ${CALCULUS_EXAM_SIZE} заданий`, `Mock final · chapters 1–5 · ${CALCULUS_EXAM_SIZE} tasks`), () => shuffle(all).slice(0, CALCULUS_EXAM_SIZE));
  if (part === 'problems') return run(t('Только задачи с решением', 'Worked problems only'), () => shuffle(all.filter(isProblem)));
  if (part === 'mistakes') return run(t('Мои ошибки', 'My mistakes'), () => shuffle(all.filter((q) => m(q.id) === 0)));
  const sec = CALCULUS.find((s) => slug(s.code) === part);
  if (sec && sub === 'quiz') return run(`§${sec.code} ${sec.title}`, () => sec.questions, `#/calculus/${part}`);
  if (sec) {
    return (
      <Shell title={`§${sec.code} ${sec.title}`} back="#/calculus">
        <p className="muted small">{t(sec.ru, sec.title)} · Varberg, p. {sec.page}</p>
        <ul className="cul-facts la-notes">{sec.notes.map((x, k) => <li key={k}><MathText s={t(x.ru, x.en)} /></li>)}</ul>
        <div className="row cul-go">
          <a className="btn primary lg" href={`#/calculus/${part}/quiz`}>{t(`Тест и задачи · ${sec.questions.length}`, `Quiz and problems · ${sec.questions.length}`)}</a>
        </div>
      </Shell>
    );
  }

  const known = all.filter((q) => m(q.id) === 1).length;
  const wrong = all.filter((q) => m(q.id) === 0).length;
  const chapters = [1, 2, 3, 4, 5].map((ch) => ({ ch, list: CALCULUS.filter((s) => chapterOf(s.code) === ch) })).filter((x) => x.list.length);
  const names: Record<number, [string, string]> = {
    1: ['Пределы', 'Limits'], 2: ['Производная', 'The Derivative'], 3: ['Применения производной', 'Applications of the Derivative'],
    4: ['Определённый интеграл', 'The Definite Integral'], 5: ['Применения интеграла', 'Applications of the Integral'],
  };
  return (
    <div className="page mt micro">
      <a className="back" href="#/exams">← {t('Экзамены', 'Exams')}</a>
      <span className="eyebrow">{t('微积分 · КАЛЬКУЛУС', '微积分 · CALCULUS')}</span>
      <h1 className="serif h1">{t('Калькулус', 'Calculus')}</h1>
      <p className="muted lead">{t(
        'Мидтерм 14 декабря, файнал 4 января (2026IET-2). По учебнику курса (Varberg, Purcell, Rigdon, «Calculus», 9-е изд., главы 1–5): в каждом параграфе конспект, тест и задачи с решением по шагам. Задачи того же типа, что в упражнениях и Sample Test Problems книги, но со своими числами — все ответы проверены. Какие главы будут на мидтерме, уточни у преподавателя: пробный мидтерм здесь — главы 1–3.',
        'Midterm on 14 December, final on 4 January (2026IET-2). Built on the course book (Varberg, Purcell, Rigdon, Calculus, 9th ed., chapters 1–5): each section has notes, a quiz and problems with step-by-step solutions. The problems follow the book’s exercises and Sample Test Problems with fresh numbers — every answer is checked. Ask the teacher which chapters the midterm covers: the mock midterm here uses chapters 1–3.')}</p>
      <section className="stats">
        <div className="stat"><b>{all.length}</b><span>{t('заданий', 'tasks')}</span></div>
        <div className="stat"><b>{known}</b><span>{t('верно', 'right')}</span></div>
        <div className="stat"><b>{wrong}</b><span>{t('с ошибкой', 'missed')}</span></div>
        <div className="stat"><b>{CALCULUS.length}</b><span>{t('параграфов', 'sections')}</span></div>
      </section>
      <div className="row">
        <a className="btn primary lg" href="#/calculus/midterm">{t('Пробный мидтерм: главы 1–3', 'Mock midterm: chapters 1–3')}</a>
        <a className="btn lg" href="#/calculus/final">{t('Пробный файнал: главы 1–5', 'Mock final: chapters 1–5')}</a>
        <a className="btn lg" href="#/calculus/problems">{t('Только задачи', 'Problems only')}</a>
        {wrong > 0 && <a className="btn lg" href="#/calculus/mistakes">{t(`Ошибки · ${wrong}`, `Mistakes · ${wrong}`)}</a>}
      </div>
      {chapters.map(({ ch, list }) => (
        <section key={ch}>
          <h2 className="h3 la-ch">{t(`Глава ${ch}. ${names[ch][0]}`, `Chapter ${ch}. ${names[ch][1]}`)}</h2>
          <div className="mt-parts">
            {list.map((s) => {
              const ok = s.questions.filter((q) => m(q.id) === 1).length;
              return (
                <a key={s.code} className="panel mt-part" href={`#/calculus/${slug(s.code)}`}>
                  <span className="mt-zh">{s.code}</span>
                  <div><h3>{s.title}</h3>
                    <p className="muted small">{t(s.ru, `Varberg p. ${s.page}`)} · {t(`верно ${ok} из ${s.questions.length}`, `${ok} of ${s.questions.length} right`)}</p>
                    <span className="bar micro-bar"><span style={{ width: `${(ok / s.questions.length) * 100}%` }} /></span></div>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function Shell({ title, back, children }: { title: string; back: string; children: ReactNode }) {
  return (
    <div className="page narrow mt micro">
      <a className="back" href={back}>← {t('Назад', 'Back')}</a>
      <h1 className="serif h2">{title}</h1>
      {children}
    </div>
  );
}
