import type { ReactNode } from 'react';
import { ALL_LINEAR, LINEAR, LINEAR_EXAM_SIZE } from '../content/linear';
import { LA_ABC } from '../content/linear-easy';
import type { MicroQ } from '../content/micro';
import { shuffle } from './exercises';
import { fmtMath, MathText } from './MathText';
import { MicroPart } from './Micro';
import { useCourseCtx } from './ui';
import { Runner } from './Write';
import { t } from '../i18n';

/**
 * Linear Algebra for the final: each section of the course slides (Lay,
 * sections 1.3–5.2) with a plain-words explanation, a cheat sheet, a quiz and
 * problems with step-by-step solutions; an "ABC" page on how to read matrices
 * and row operations; a mixed mock test, problems only, and the questions last
 * missed. Results are
 * kept with the other quiz results in the synced progress (ids "la-…").
 */

const slug = (code: string) => code.replace('.', '-');

export default function Linear({ part, sub }: { part?: string; sub?: string }) {
  const { state } = useCourseCtx();
  const all = ALL_LINEAR();
  const m = (id: string) => state.micro?.[id]?.ok;
  const run = (title: string, make: () => MicroQ[], back = '#/linear') => (
    <Shell title={title} back={back}>
      <AbcLink />
      <Runner key={`${part}/${sub}`} make={make} backHref={back} backLabel={t('Назад', 'Back')}
        run={(items, done, start, onAt) => <MicroPart items={items} onFinish={done} start={start} onAt={onAt} fmt={fmtMath} />} />
    </Shell>
  );
  const isProblem = (q: MicroQ) => !q.options?.length;

  if (part === 'abc') {
    return (
      <Shell title={t('Азбука: как читать записи', 'ABC: how to read the notation')} back="#/linear">
        <p className="muted small">{t('Начни отсюда. Здесь объяснено, что значат таблицы, стрелки и записи вроде R2 − 3R1 в решениях.', 'Start here. This explains what the tables, arrows and notes like R2 − 3R1 in the solutions mean.')}</p>
        <div className="la-guide">{LA_ABC.map((x, k) => <p key={k}><MathText s={t(x.ru, x.en)} /></p>)}</div>
        <div className="row cul-go"><a className="btn primary lg" href="#/linear/1-3">{t('К первому параграфу →', 'To the first section →')}</a></div>
      </Shell>
    );
  }

  if (part === 'exam') return run(t(`Пробный тест · ${LINEAR_EXAM_SIZE} заданий`, `Mock test · ${LINEAR_EXAM_SIZE} tasks`), () => shuffle(all).slice(0, LINEAR_EXAM_SIZE));
  if (part === 'problems') return run(t('Только задачи с решением', 'Worked problems only'), () => shuffle(all.filter(isProblem)));
  if (part === 'mistakes') return run(t('Мои ошибки', 'My mistakes'), () => shuffle(all.filter((q) => m(q.id) === 0)));
  const sec = LINEAR.find((s) => slug(s.code) === part);
  if (sec && sub === 'quiz') return run(`§${sec.code} ${sec.title}`, () => sec.questions, `#/linear/${part}`);
  if (sec) {
    return (
      <Shell title={`§${sec.code} ${sec.title}`} back="#/linear">
        <p className="muted small">{t(sec.ru, sec.title)} · Lay, p. {sec.page} · {t('файл', 'file')} {sec.deck}</p>
        <AbcLink />
        <h2 className="h3 la-h">{t('Объяснение простыми словами', 'Explained simply')}</h2>
        <div className="la-guide">{sec.guide.map((x, k) => <p key={k}><MathText s={t(x.ru, x.en)} /></p>)}</div>
        <h2 className="h3 la-h">{t('Шпаргалка', 'Cheat sheet')}</h2>
        <ul className="cul-facts la-notes">{sec.notes.map((x, k) => <li key={k}><MathText s={t(x.ru, x.en)} /></li>)}</ul>
        <div className="row cul-go">
          <a className="btn primary lg" href={`#/linear/${part}/quiz`}>{t(`Тест и задачи · ${sec.questions.length}`, `Quiz and problems · ${sec.questions.length}`)}</a>
        </div>
      </Shell>
    );
  }

  const known = all.filter((q) => m(q.id) === 1).length;
  const wrong = all.filter((q) => m(q.id) === 0).length;
  const chapters = [1, 2, 3, 4, 5].map((ch) => ({ ch, list: LINEAR.filter((s) => s.code.startsWith(`${ch}.`)) })).filter((x) => x.list.length);
  const names: Record<number, [string, string]> = {
    1: ['Линейные уравнения', 'Linear Equations'], 2: ['Алгебра матриц', 'Matrix Algebra'], 3: ['Определители', 'Determinants'],
    4: ['Векторные пространства', 'Vector Spaces'], 5: ['Собственные значения', 'Eigenvalues and Eigenvectors'],
  };
  return (
    <div className="page mt micro">
      <a className="back" href="#/exams">← {t('Экзамены', 'Exams')}</a>
      <span className="eyebrow">{t('线性代数 · ЛИНЕЙНАЯ АЛГЕБРА', '线性代数 · LINEAR ALGEBRA')}</span>
      <h1 className="serif h1">{t('Линейная алгебра', 'Linear Algebra')}</h1>
      <p className="muted lead">{t(
        'Файнал 14 декабря. По слайдам курса (Lay, «Linear Algebra and Its Applications», §1.3–5.2): в каждом параграфе конспект, тест и задачи с решением по шагам. Задачи того же типа, что на слайдах, но со своими числами — все ответы проверены.',
        'Final on 14 December. Built on the course slides (Lay, Linear Algebra and Its Applications, §1.3–5.2): each section has notes, a quiz and problems with step-by-step solutions. The problems follow the slides’ exercise types with fresh numbers — every answer is checked.')}</p>
      <section className="stats">
        <div className="stat"><b>{all.length}</b><span>{t('заданий', 'tasks')}</span></div>
        <div className="stat"><b>{known}</b><span>{t('верно', 'right')}</span></div>
        <div className="stat"><b>{wrong}</b><span>{t('с ошибкой', 'missed')}</span></div>
        <div className="stat"><b>{LINEAR.length}</b><span>{t('параграфов', 'sections')}</span></div>
      </section>
      <div className="row">
        <a className="btn primary lg" href="#/linear/exam">{t(`Пробный тест: ${LINEAR_EXAM_SIZE} заданий`, `Mock test: ${LINEAR_EXAM_SIZE} tasks`)}</a>
        <a className="btn lg" href="#/linear/abc">{t('Азбука: как читать записи', 'ABC: how to read the notation')}</a>
        <a className="btn lg" href="#/linear/problems">{t('Только задачи', 'Problems only')}</a>
        {wrong > 0 && <a className="btn lg" href="#/linear/mistakes">{t(`Ошибки · ${wrong}`, `Mistakes · ${wrong}`)}</a>}
      </div>
      {chapters.map(({ ch, list }) => (
        <section key={ch}>
          <h2 className="h3 la-ch">{t(`Глава ${ch}. ${names[ch][0]}`, `Chapter ${ch}. ${names[ch][1]}`)}</h2>
          <div className="mt-parts">
            {list.map((s) => {
              const ok = s.questions.filter((q) => m(q.id) === 1).length;
              return (
                <a key={s.code} className="panel mt-part" href={`#/linear/${slug(s.code)}`}>
                  <span className="mt-zh">{s.code}</span>
                  <div><h3>{s.title}</h3>
                    <p className="muted small">{t(s.ru, `Lay p. ${s.page}`)} · {t(`верно ${ok} из ${s.questions.length}`, `${ok} of ${s.questions.length} right`)}</p>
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

function AbcLink() {
  return <a className="small la-abc-link" href="#/linear/abc">{t('Непонятны записи вроде R2 − 2R1? → Азбука', 'Notes like R2 − 2R1 unclear? → ABC')}</a>;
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
