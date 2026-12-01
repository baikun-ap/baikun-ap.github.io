import type { ReactNode } from 'react';
import { ALL_CULTURE, CULTURE, CULTURE_EXAM_SIZE } from '../content/culture';
import type { MicroQ } from '../content/micro';
import { shuffle } from './exercises';
import { MicroPart } from './Micro';
import { useCourseCtx } from './ui';
import { Runner } from './Write';
import { t } from '../i18n';

/**
 * Chinese Culture for the final: twelve topics of the usual 中国概况 course,
 * each with short notes, key terms and a quiz; a mixed mock test and the
 * questions last missed. Results are kept with the quiz results in the synced
 * progress (ids "cul-…"), so they follow the learner across devices.
 */

export default function Culture({ part, sub }: { part?: string; sub?: string }) {
  const { state } = useCourseCtx();
  const all = ALL_CULTURE();
  const m = (id: string) => state.micro?.[id]?.ok;
  const run = (title: string, make: () => MicroQ[], back = '#/culture') => (
    <Shell title={title} back={back}>
      <Runner key={`${part}/${sub}`} make={make} backHref={back} backLabel={t('Назад', 'Back')}
        run={(items, done, start, onAt) => <MicroPart items={items} onFinish={done} start={start} onAt={onAt} />} />
    </Shell>
  );

  if (part === 'exam') return run(t(`Пробный тест · ${CULTURE_EXAM_SIZE} вопросов`, `Mock test · ${CULTURE_EXAM_SIZE} questions`), () => shuffle(all).slice(0, CULTURE_EXAM_SIZE));
  if (part === 'mistakes') return run(t('Мои ошибки', 'My mistakes'), () => shuffle(all.filter((q) => m(q.id) === 0)));
  const topic = CULTURE.find((x) => x.id === part);
  if (topic && sub === 'quiz') return run(t(topic.title.ru, topic.title.en), () => shuffle(topic.questions), `#/culture/${topic.id}`);
  if (topic) {
    return (
      <Shell title={t(topic.title.ru, topic.title.en)} back="#/culture">
        {topic.slides && <p className="small cul-badge">{t('По слайдам курса SCUT 中国文化概况. ★ — то, что выделено на слайдах.', 'From the SCUT 中国文化概况 course slides. ★ — highlighted on the slides.')}</p>}
        <ul className="cul-facts">{topic.facts.map((x, k) => <li key={k}>{t(x.ru, x.en)}</li>)}</ul>
        <h2 className="h3">{t('Термины', 'Key terms')}</h2>
        <div className="comp-tbl"><table>
          <tbody>{topic.terms.map((x) => <tr key={x.zh}><td className="zh cul-zh">{x.zh}</td><td>{x.py}</td><td>{t(x.ru, x.en)}</td></tr>)}</tbody>
        </table></div>
        <div className="row cul-go">
          <a className="btn primary lg" href={`#/culture/${topic.id}/quiz`}>{t(`Тест по теме · ${topic.questions.length}`, `Topic quiz · ${topic.questions.length}`)}</a>
        </div>
      </Shell>
    );
  }

  const known = all.filter((q) => m(q.id) === 1).length;
  const wrong = all.filter((q) => m(q.id) === 0).length;
  return (
    <div className="page mt micro">
      <a className="back" href="#/exams">← {t('Экзамены', 'Exams')}</a>
      <span className="eyebrow">{t('中国文化 · КИТАЙСКАЯ КУЛЬТУРА', '中国文化 · CHINESE CULTURE')}</span>
      <h1 className="serif h1">{t('Китайская культура', 'Chinese Culture')}</h1>
      <p className="muted lead">{t(
        'Файнал 8 января. Курс SCUT 中国文化概况: тема «Одежда» сделана по слайдам курса, остальные — по обычной программе для иностранных студентов в Китае и будут сверяться со слайдами, когда они придут. Вопросы на английском, как на курсе, с переводом.',
        'Final on 8 January. SCUT course 中国文化概况: the clothing topic follows the course slides; the others follow the usual syllabus for international students in China and will be matched to the slides as they arrive. Questions are in English, as in the course, with a Russian gloss.')}</p>
      <section className="stats">
        <div className="stat"><b>{all.length}</b><span>{t('вопросов', 'questions')}</span></div>
        <div className="stat"><b>{known}</b><span>{t('отвечены верно', 'answered right')}</span></div>
        <div className="stat"><b>{wrong}</b><span>{t('с ошибкой', 'missed')}</span></div>
        <div className="stat"><b>{CULTURE.length}</b><span>{t('тем', 'topics')}</span></div>
      </section>
      <div className="mt-parts">
        {CULTURE.map((x) => {
          const ok = x.questions.filter((q) => m(q.id) === 1).length;
          return (
            <a key={x.id} className="panel mt-part" href={`#/culture/${x.id}`}>
              <span className="mt-zh zh">{x.zh}</span>
              <div><h3>{t(x.title.ru, x.title.en)}{x.slides && <span className="exam-kind">{t('слайды курса', 'course slides')}</span>}</h3>
                <p className="muted small">{t(`${x.questions.length} вопросов · верно ${ok}`, `${x.questions.length} questions · ${ok} right`)}</p>
                <span className="bar micro-bar"><span style={{ width: `${(ok / x.questions.length) * 100}%` }} /></span></div>
            </a>
          );
        })}
      </div>
      <div className="row">
        <a className="btn primary lg" href="#/culture/exam">{t(`Пробный тест: ${CULTURE_EXAM_SIZE} вопросов`, `Mock test: ${CULTURE_EXAM_SIZE} questions`)}</a>
        {wrong > 0 && <a className="btn lg" href="#/culture/mistakes">{t(`Ошибки · ${wrong}`, `Mistakes · ${wrong}`)}</a>}
      </div>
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
