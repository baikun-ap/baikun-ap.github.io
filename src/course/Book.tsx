import { useState } from 'react';
import { BOOK, BOOK_URL, PARTS, TASKS, keyed as withKey, splitLine, splitTones, type BookLesson, type Item, type Piece, type Section, type Syl, type Task } from '../content/listening-book';
import { autoMark, markTone } from './exercises';
import { readLS, writeLS } from './Write';
import type { Tone } from '../lib/pinyin';
import { t } from '../i18n';

/**
 * A blank copy of the 《汉语听力教程》 Book 1 workbook, lessons 8–15. The
 * learner plays the book's own recordings (the QR code on the cover) and
 * fills the tasks in here, as many times as he likes. Answers stay on the
 * device. After "Check" each task is marked against the book's own answer
 * key (listening-book-keys.ts); open answers show the book's model answer.
 */

const BASE = '#/exams/listen/book';
const ZH_N: Record<number, string> = { 8: '八', 9: '九', 10: '十', 11: '十一', 12: '十二', 13: '十三', 14: '十四', 15: '十五' };
type Val = string | string[] | number[] | boolean | null;
type Saved = { v: Record<string, Val>; checked: number[] };
const lsKey = (n: number) => `baikun-book-${n}`;
const load = (n: number): Saved => {
  try { const x = JSON.parse(readLS(lsKey(n)) ?? ''); if (x && typeof x === 'object' && x.v) return { v: x.v, checked: x.checked ?? [] }; } catch { /* empty or old */ }
  return { v: {}, checked: [] };
};

/** Does this item hold an answer yet? */
const filled = (it: Item, v: Val | undefined) => {
  if (v === undefined || v === null) return false;
  if (it.k === 'show') return false;
  if (typeof v === 'boolean') return true;
  if (typeof v === 'string') return v.trim() !== '';
  return (v as (string | number)[]).some((x) => (typeof x === 'number' ? x > 0 : x.trim() !== ''));
};
const inputs = (l: BookLesson) => l.secs.flatMap((s, i) => s.items.map((it, k) => ({ it, id: `${i}.${k}` }))).filter((x) => x.it.k !== 'show');

const sylsOf = (pieces: Piece[]) => pieces.filter((p): p is Syl => typeof p !== 'string');
const sylsOfLine = (text: string) => splitLine(text).flatMap((x) => (typeof x === 'string' ? [] : sylsOf(x.u)));
/** Loose comparison of typed answers: case, spaces, punctuation and 元 do not count. */
const norm = (s: string) => s.normalize('NFC').toLowerCase().replace(/[\s，。？！、,?!“”"'’‘…·:：;；()（）《》]/g, '').replace(/元/g, '').replace(/\.$/, '');
const alts = (k: string) => k.split('/').map(norm);
/** The tappable pieces of a stress line: characters for Chinese, words for pinyin. */
const stressWords = (text: string) => (/[一-鿿]/.test(text) ? [...text] : text.split(/(\s+)/));
const wordParts = (w: string) => w.normalize('NFC').toLowerCase().split(/[\s，。？！、,.?!:：]+/).filter(Boolean);
/** Is an item keyed, and is its answer right? undefined = nothing to mark. */
function grade(it: Item, v: Val | undefined): boolean | undefined {
  if (it.k === 'gap' && it.key) {
    const a = (v as string[] | undefined) ?? [];
    return it.key.every((k, i) => alts(k).includes(norm(a[i] ?? '')));
  }
  if (it.k === 'pick' && it.a !== undefined) return ((v as number[] | undefined) ?? [])[0] === it.a;
  if (it.k === 'tf' && it.a !== undefined) return v === it.a;
  if (it.k === 'free' && it.a && !it.open) return alts(it.a).includes(norm((v as string | undefined) ?? ''));
  if (it.k === 'stress' && it.a) {
    const w = stressWords(it.text), key = it.a.map((x) => x.normalize('NFC').toLowerCase());
    const sel = ((v as number[] | undefined) ?? []).map((j) => w[j] ?? '');
    return sel.length > 0 && sel.every((x) => wordParts(x).some((p) => key.includes(p)));
  }
  if ((it.k === 'tone' && it.key) || it.k === 'line') {
    const syls = it.k === 'tone' ? sylsOf(splitTones(it.py)) : sylsOfLine(it.text);
    const a = (v as number[] | undefined) ?? [];
    return syls.every((s, i) => s.tones.includes(a[i] ?? 0));
  }
  return undefined;
}


/** The publisher's player page for a recording (HTJ3-1-<track>), for the tracks the exam uses. */
const REC: Record<string, string> = { '8-5': 'f02b1309-735a-4301-a17e-498e809356d7', '8-8': '8a6661cf-84d0-4dd0-ae11-7d85f8d3fded', '8-9': '37b63652-c86f-4686-9be8-bb4b5d1cc09d', '9-4': '6249e17a-9588-4fe0-a002-cae207133351', '9-7': '8ad7787d-6793-42c3-90ca-853d0deb2257', '10-2': 'de3b34f3-a8b9-4f87-b867-9ce759ccfb92', '10-4': '7c1f920b-8505-4343-873f-543cc553b0fe', '10-6': 'f9779270-e0b7-44af-8e7f-1a348cf5c2eb', '10-7': '75fbdfb7-3162-414a-905e-6536b838f2ba', '10-10': '15d840be-0781-4143-ad6c-3596a62ea6ca', '11-1': '9d17c7a9-0ebb-4e42-892e-d1c097bb016d', '11-3': 'a00bcd2c-9684-4e12-87e2-2c8ed2f528b4', '11-7': '57756760-19ce-4a3f-a4b5-f18c5f8c8776', '11-8': '7bab901b-d0e2-47ac-a602-75bbc86c7b94', '12-1': '5133cb4b-0d55-4189-a105-149857c21b0a', '12-3': '72e59318-92da-4080-84cc-e2bf4ab745e0', '12-5': 'd7af48f8-1bcd-4258-92b0-f2a70e210922', '12-8': 'e9acd3d1-60c6-41d1-a3c4-4d25f793da94', '12-9': 'e422ae2b-f73a-42f4-b038-03c78b269aeb', '12-10': 'afda7531-17d7-4bb0-9182-71a22887e3a0', '13-1': '913ef1c4-3a23-4245-830b-7ba6a76ff3b9', '13-3': '0b818972-016e-4d59-acb5-1f95a32f0e52', '13-4': '3d21d77d-e0f1-4d5d-acaa-9fa99e17328d', '13-8': 'b71ae908-9d2d-464e-9027-ccc53667ddb4', '13-9': 'fa1e41ce-e458-4a31-a89e-443ac830ef7b', '13-10': '31c752aa-1091-4804-9b7d-09601b168411', '14-1': '291d89cc-5c6d-465c-a524-2c1582128f5e', '14-3': 'f665d344-cef4-430f-868d-0e98a081951b', '14-4': '920fa86a-be52-41e3-ba60-5677a77ecbd8', '14-8': '492119e2-e86f-4ffa-b827-ebf05210e3d5', '14-9': '7f82b343-45e6-4109-89dd-092fd26692e8', '14-12': 'dbbd4f83-f968-490f-8419-4d9589260f6d', '15-1': '1a4073bd-9934-47da-8d03-abe1991b15b0', '15-3': '028a13db-942f-4941-9513-1efce315234f', '15-4': 'b0674d30-56dc-48a2-a029-cfed2078e01e', '15-7': 'd6e8bddc-6585-43af-81c8-f1e6593e3c8d', '15-8': 'b0977a35-eae9-4817-ab38-b2019271e47d', '15-11': '1a71d3a2-a06f-4526-b2ea-d8f44b6e77c6', '15-13': '151bfd0b-839e-45de-a591-806231f7c14b', };
const recUrl = (track: string) => (REC[track] ? `https://www.blcup.com/MobileResource/ViewRes?rid=${REC[track]}` : undefined);

/**
 * The final's listening paper has six parts; each takes its tasks from the
 * book's lessons 8–15. Here every book task of that kind is gathered under
 * its exam part, lesson by lesson, with the book's key.
 */
const EXAM: { n: string; en: string; ru: string; tasks: Task[] }[] = [
  { n: 'I', en: 'Choose the word you hear in the sentence', ru: 'Выбери слово, которое звучит в предложении', tasks: ['heardword', 'pickword'] },
  { n: 'II', en: 'Choose the sentence you hear', ru: 'Выбери предложение, которое слышишь', tasks: ['picksent'] },
  { n: 'III', en: 'Mark the tones of the underlined words', ru: 'Поставь тоны в подчёркнутых словах', tasks: ['underline'] },
  { n: 'IV', en: 'Listen to the dialogue and choose the correct answer', ru: 'Послушай диалог и выбери правильный ответ', tasks: ['talk', 'sentence'] },
  { n: 'V', en: 'Listen to the dialogue and decide whether each statement is true or false', ru: 'Послушай диалог: верно или неверно', tasks: ['tf'] },
  { n: 'VI', en: 'Listen and fill in the blanks', ru: 'Послушай и заполни пропуски', tasks: ['fill'] },
];
const EXAM_KEY = 'baikun-book-exam';
type ExamSaved = { v: Record<string, Val>; checked: string[] };
const loadExam = (): ExamSaved => {
  try { const x = JSON.parse(readLS(EXAM_KEY) ?? ''); if (x && typeof x === 'object' && x.v) return { v: x.v, checked: x.checked ?? [] }; } catch { /* empty */ }
  return { v: {}, checked: [] };
};

function ExamPage() {
  const [s, setS] = useState<ExamSaved>(loadExam);
  const save = (x: ExamSaved) => { setS(x); writeLS(EXAM_KEY, JSON.stringify(x)); };
  const set = (id: string, v: Val) => save({ ...s, v: { ...s.v, [id]: v } });
  const check = (i: string) => save({ ...s, checked: [...new Set([...s.checked, i])] });
  const clear = (i: string) => save({ v: Object.fromEntries(Object.entries(s.v).filter(([id]) => !id.startsWith(`${i}.`))), checked: s.checked.filter((x) => x !== i) });
  const parts = EXAM.map((p) => ({ ...p, secs: BOOK.flatMap((L) => L.secs.map((sec, i) => ({ L: L.n, sec, i })).filter((x) => p.tasks.includes(x.sec.task))) }));
  return (
    <div className="page narrow mt paper bk">
      <a className="back" href={BASE}>← {t('Тетрадь 8–15', 'Workbook 8–15')}</a>
      <span className="eyebrow">{t('听力 · ФИНАЛ', '听力 · FINAL')}</span>
      <h1 className="serif h2">{t('Экзамен по аудированию: 6 частей', 'Listening final: 6 parts')}</h1>
      <p className="muted small">{t(
        'Части как на экзамене, задания — из книги, уроки 8–15. У каждого задания номер записи: нажми 🔊, запись книги откроется на сайте издательства. Слушай и отвечай, потом «Проверить» — ответы из книги. Ответы хранятся отдельно от тетради.',
        'The parts are those of the final, the tasks are the book’s, lessons 8–15. Each task shows its recording: tap 🔊 to open the book’s recording on the publisher’s site. Listen, answer, then “Check” against the book’s key. Answers are kept apart from the workbook.')}</p>
      <div className="row nt-lessons">{parts.map((p) => <a key={p.n} className="chip" href={`#x${p.n}`} onClick={(e) => { e.preventDefault(); document.getElementById(`x${p.n}`)?.scrollIntoView({ behavior: 'smooth' }); }}>{p.n}</a>)}</div>
      {parts.map((p) => [
        <h2 key={p.n} id={`x${p.n}`} className="bk-part">{p.n}. {p.en} <span className="muted small">{t(p.ru, '')} · {t(`${p.secs.length} заданий`, `${p.secs.length} tasks`)}</span></h2>,
        ...p.secs.map(({ L, sec, i }) => {
          const id = `${L}-${i}`;
          return <SectionCard key={id} lesson={L} sec={sec} i={id} vals={s.v} checked={s.checked.includes(id)} set={set} onCheck={() => check(id)} onClear={() => clear(id)} />;
        }),
      ])}
    </div>
  );
}

export default function Book({ lesson, exam }: { lesson?: number; exam?: boolean }) {
  if (exam) return <ExamPage />;
  const L = BOOK.find((b) => b.n === lesson);
  if (!L) return <Index />;
  return <LessonPage key={L.n} L={L} />;
}

function Index() {
  return (
    <div className="page mt">
      <a className="back" href="#/exams/listen">← {t('Аудирование', 'Listening')}</a>
      <span className="eyebrow">{t('听力 · ТЕТРАДЬ', '听力 · WORKBOOK')}</span>
      <h1 className="serif h1">{t('Тетрадь: уроки 8–15', 'Workbook: lessons 8–15')}</h1>
      <p className="muted lead">{t(
        '《汉语听力教程》 том 1, стр. 32–78: все задания на аудирование, пустые, как в чистой книге. Включай запись книги (QR на обложке, номер записи стоит у каждого задания, например 8-1 = HTJ3-1-8-1) и отвечай здесь. Ответы сохраняются на этом устройстве, их можно стереть и пройти заново.',
        '《汉语听力教程》 Book 1, pp. 32–78: every listening task, blank as in a new book. Play the book’s recording (the QR code on the cover; each task shows its number, e.g. 8-1 = HTJ3-1-8-1) and answer here. Answers stay on this device; clear them to start again.')}</p>
      <p className="small muted">{t(
        'Ответы взяты из самой книги (тексты записей и ответы). «Проверить» сверяет задание с ними; там, где ответ свободный (задай вопрос, ответь на вопрос), сайт показывает ответ книги, а сверяешь ты сам. Задания «послушай и повтори» не проверяются.',
        'The answers come from the book itself (recording texts and answers). “Check” marks a task against them; where the answer is free (ask a question, answer a question) the site shows the book’s answer for you to compare. “Read after the recording” tasks are not marked.')}</p>
      <div className="row">
        <a className="chip on" href={`${BASE}-exam`}>📝 {t('Экзамен: 6 частей', 'Final: 6 parts')}</a>
        <a className="chip" href={BOOK_URL} target="_blank" rel="noreferrer">🎧 {t('Записи книги (blcup.com)', 'The book’s recordings (blcup.com)')}</a>
        <a className="chip" href="#/tones/ear">{t('Путаешь тоны? Тренажёр на слух', 'Mixing up tones? Ear trainer')} →</a>
      </div>
      <div className="paper-list">
        {BOOK.map((l) => {
          const s = load(l.n), all = inputs(l), done = all.filter((x) => filled(x.it, s.v[x.id])).length;
          return (
            <a key={l.n} className="panel paper-sec" href={`${BASE}-${l.n}`}>
              <span className="paper-n">{l.n}</span>
              <div><h3>{t(`Урок ${l.n}`, `Lesson ${l.n}`)} <span className="zh">第{ZH_N[l.n]}课</span></h3>
                <p className="small muted">{t(`стр. ${l.pages} · ${l.secs.length} заданий · заполнено ${done} из ${all.length}`, `pp. ${l.pages} · ${l.secs.length} tasks · ${done} of ${all.length} filled`)}</p></div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function LessonPage({ L }: { L: BookLesson }) {
  const [s, setS] = useState<Saved>(() => load(L.n));
  const save = (x: Saved) => { setS(x); writeLS(lsKey(L.n), JSON.stringify(x)); };
  const set = (id: string, v: Val) => save({ ...s, v: { ...s.v, [id]: v } });
  const check = (i: number) => save({ ...s, checked: [...new Set([...s.checked, i])] });
  const clear = (i: number) => save({ v: Object.fromEntries(Object.entries(s.v).filter(([id]) => !id.startsWith(`${i}.`))), checked: s.checked.filter((x) => x !== i) });
  let part = 0;
  return (
    <div className="page narrow mt paper bk">
      <a className="back" href={BASE}>← {t('Тетрадь 8–15', 'Workbook 8–15')}</a>
      <div className="row nt-lessons">{BOOK.map((b) => <a key={b.n} className={`chip ${b.n === L.n ? 'on' : ''}`} href={`${BASE}-${b.n}`}>{b.n}</a>)}</div>
      <h1 className="serif h2">{t(`Урок ${L.n}`, `Lesson ${L.n}`)} <span className="muted small">{t(`стр. ${L.pages}`, `pp. ${L.pages}`)}</span></h1>
      {L.secs.map((sec, i) => {
        const head = sec.part !== part ? (part = sec.part, <h2 key={`p${i}`} className="bk-part"><span className="zh">{PARTS[sec.part].zh}</span> <span className="muted small">{t(PARTS[sec.part].ru, PARTS[sec.part].en)}</span></h2>) : null;
        return [head, <SectionCard key={i} sec={sec} i={i} vals={s.v} checked={s.checked.includes(i)} set={set} onCheck={() => check(i)} onClear={() => clear(i)} />];
      })}
      <div className="row">
        {L.n > 8 && <a className="btn" href={`${BASE}-${L.n - 1}`}>← {t(`Урок ${L.n - 1}`, `Lesson ${L.n - 1}`)}</a>}
        {L.n < 15 && <a className="btn primary" href={`${BASE}-${L.n + 1}`}>{t(`Урок ${L.n + 1}`, `Lesson ${L.n + 1}`)} →</a>}
      </div>
    </div>
  );
}

function SectionCard({ sec: raw, i, vals, checked, set, onCheck, onClear, lesson }: { sec: Section; i: number | string; lesson?: number; vals: Record<string, Val>; checked: boolean; set: (id: string, v: Val) => void; onCheck: () => void; onClear: () => void }) {
  const sec = withKey(raw);
  const T = TASKS[sec.task];
  const id = (k: number) => `${i}.${k}`;
  const marks = sec.items.map((it, k) => grade(it, vals[id(k)]));
  const keyed = marks.filter((m) => m !== undefined).length;
  const right = marks.filter((m) => m === true).length;
  const opens = sec.items.filter((it) => it.k === 'free' && it.open).length;
  const anyInput = sec.items.some((it) => it.k !== 'show');
  const list = sec.items.some((it) => it.k === 'gap' || it.k === 'free' || it.k === 'tone');
  return (
    <section className="panel bk-sec" id={`t${sec.track}`}>
      <p className="bk-track small">{recUrl(sec.track) ? <a className="bk-rec" href={recUrl(sec.track)} target="_blank" rel="noreferrer">🔊 {sec.track}</a> : <span className="bk-rec">🔊 {sec.track}</span>}{lesson ? <> · {t(`урок ${lesson}`, `lesson ${lesson}`)}</> : null} · {t(`стр. ${sec.page}`, `p. ${sec.page}`)}</p>
      <h3 className="zh bk-zh">{T.zh}</h3>
      <p className="small muted bk-instr">{T.en}<br />{t(T.ru, '')}</p>
      {sec.note && <p className="small muted">{t(sec.note.ru, sec.note.en)}</p>}
      {sec.keyNote && <p className="small muted">{t(sec.keyNote.ru, sec.keyNote.en)}</p>}
      <div className={list ? 'bk-items bk-grid' : 'bk-items'}>
        {sec.items.map((it, k) => <ItemView key={k} it={it} v={vals[id(k)]} set={(v) => set(id(k), v)} mark={checked ? marks[k] : undefined} done={checked} finals={sec.task === 'finals'} />)}
      </div>
      {anyInput && (
        <div className="quiz-foot bk-foot">
          {keyed > 0 && (checked
            ? <span className={`verdict ${right === keyed ? 'ok' : 'bad'}`}>{t(`Верно ${right} из ${keyed}`, `${right} of ${keyed} correct`)}</span>
            : <button className="btn primary" onClick={onCheck}>{t('Проверить', 'Check')}</button>)}
          {keyed === 0 && opens > 0 && (checked
            ? <span className="small muted">{t('Сравни свои ответы с ответами книги', 'Compare your answers with the book’s')}</span>
            : <button className="btn primary" onClick={onCheck}>{t('Показать ответы', 'Show answers')}</button>)}
          {keyed === 0 && opens === 0 && <span className="small muted">{t('Ключа нет: ответ зависит от записи', 'No key: the answer depends on the recording')}</span>}
          <button className="btn" onClick={() => { if (window.confirm(t('Стереть ответы этого задания?', 'Clear this task’s answers?'))) onClear(); }}>{t('Стереть', 'Clear')}</button>
        </div>
      )}
    </section>
  );
}

function ItemView({ it, v, set, mark, done, finals }: { it: Item; v: Val | undefined; set: (v: Val) => void; mark: boolean | undefined; done: boolean; finals: boolean }) {
  const cls = mark === undefined ? '' : mark ? 'ok' : 'bad';
  switch (it.k) {
    case 'show':
      return <p className="bk-show"><span className="zh">{it.text}</span>{it.note && <span className="muted small"> — {it.note}</span>}</p>;
    case 'gap': {
      const parts = it.text.split('_');
      const a = (v as string[] | undefined) ?? [];
      const long = /[一-鿿]/.test(it.text);
      return (
        <div className={`bk-item bk-gap ${cls} ${long ? 'bk-long' : ''}`}>
          {parts.map((p, j) => (
            <span key={j}>
              <span className={long ? 'zh' : 'bk-py'}>{p}</span>
              {j < parts.length - 1 && (
                <input className={`search bk-in ${long ? 'zh wide' : ''}`} value={a[j] ?? ''} autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder="＿"
                  aria-label={t(`Пропуск ${j + 1}`, `Blank ${j + 1}`)}
                  onChange={(e) => { const n = [...a]; while (n.length < parts.length - 1) n.push(''); n[j] = finals ? autoMark(e.target.value) : e.target.value; set(n); }} />
              )}
            </span>
          ))}
          {mark === false && it.key && <span className="small bk-key">{t('Ответ', 'Answer')}: {it.key.join(' — ')}</span>}
          {mark !== undefined && it.note && <span className="small muted bk-key zh">{it.note}</span>}
        </div>
      );
    }
    case 'tone':
      return <div className={`bk-item ${cls}`}><ToneRow pieces={splitTones(it.py)} v={(v as number[]) ?? []} set={set} reveal={mark === false} /></div>;
    case 'line': {
      const chunks = splitLine(it.text);
      const a = (v as number[]) ?? [];
      let at = 0;
      return (
        <div className={`bk-item bk-line ${cls}`}>
          <b className="bk-n">{it.n}.</b>{' '}
          {chunks.map((c, j) => {
            if (typeof c === 'string') return <span key={j} className="bk-py">{c}</span>;
            const from = at; at += sylsOf(c.u).length;
            return <span key={j} className="bk-u"><ToneRow pieces={c.u} v={a.slice(from)} reveal={mark === false} set={(x) => { const n = [...a]; (x as number[]).forEach((y, q) => { n[from + q] = y; }); set(n.map((y) => y ?? 0)); }} /></span>;
          })}
        </div>
      );
    }
    case 'pick': {
      const a = (v as number[]) ?? [];
      return (
        <div className={`bk-item bk-pick ${cls}`}>
          <b className="bk-n">{it.n}.</b>
          <div className="paper-ab">
            {it.opts.map((o, j) => (
              <button key={j} className={`opt ${a.includes(j) ? 'on' : ''} ${done && it.a !== undefined ? (j === it.a ? 'ok' : a.includes(j) ? 'bad' : '') : ''}`} aria-pressed={a.includes(j)} onClick={() => set(a.includes(j) ? a.filter((x) => x !== j) : [j])}>
                <b>{'ABCD'[j]}.</b> <span className={/[一-鿿]/.test(o) ? 'zh' : 'bk-py'}>{o}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }
    case 'tf':
      return (
        <div className={`bk-item bk-tf ${cls}`}>
          <span className="bk-n">{it.n}</span> <span className={/[一-鿿]/.test(it.text) ? 'zh' : 'bk-py'}>{it.text}</span>
          <span className="bk-tfb">
            <button className={`chip ${v === true ? 'on' : ''}`} aria-pressed={v === true} onClick={() => set(v === true ? null : true)}>✓</button>
            <button className={`chip ${v === false ? 'on' : ''}`} aria-pressed={v === false} onClick={() => set(v === false ? null : false)}>✗</button>
          </span>
          {mark === false && it.a !== undefined && <span className="small bk-key">{t('Ответ', 'Answer')}: {it.a ? '✓' : '✗'}</span>}
        </div>
      );
    case 'free':
      return (
        <label className={`bk-item bk-free ${cls}`}>
          <span className="bk-n">{it.n}.</span>{it.label && <span className="zh bk-label">{it.label}</span>}
          <input className="search bk-in wide" value={(v as string) ?? ''} autoCapitalize="off" autoCorrect="off" spellCheck={false}
            onChange={(e) => set(autoMark(e.target.value))} />
          {done && it.a && (it.open || mark === false) && (
            <span className="small bk-key bk-ans">{it.open ? t('Ответ книги', 'The book’s answer') : t('Ответ', 'Answer')}: <span className={/[一-鿿]/.test(it.a) ? 'zh' : 'bk-py'}>{it.a}</span></span>
          )}
        </label>
      );
    case 'stress': {
      const zh = /[一-鿿]/.test(it.text);
      const words = stressWords(it.text);
      const a = (v as number[]) ?? [];
      return (
        <div className={`bk-item bk-stress ${cls}`}>
          <b className="bk-n">{it.n}.</b>{' '}
          {words.map((w, j) => (/^\s+$/.test(w) || /^[，。？！、：；]$/.test(w)
            ? <span key={j}>{w}</span>
            : <button key={j} className={`bk-w ${zh ? 'zh' : ''} ${a.includes(j) ? 'on' : ''}`} aria-pressed={a.includes(j)} onClick={() => set(a.includes(j) ? a.filter((x) => x !== j) : [...a, j])}>{w}</button>))}
          {mark === false && it.a && <span className="small bk-key">{t('Ударение', 'Stress')}: <span className={zh ? 'zh' : 'bk-py'}>{zh ? it.a.join('') : it.a.join(' … ')}</span></span>}
        </div>
      );
    }
  }
}

/** Syllables to mark: tap one, then pick its tone. */
function ToneRow({ pieces, v, set, reveal }: { pieces: Piece[]; v: number[]; set: (v: number[]) => void; reveal: boolean }) {
  const [at, setAt] = useState<number | null>(null);
  const syls = sylsOf(pieces);
  let n = -1;
  const pickTone = (tone: number) => {
    if (at === null) return;
    const next = syls.map((_, i) => v[i] ?? 0); next[at] = tone; set(next);
    setAt(at + 1 < syls.length ? at + 1 : null);
  };
  return (
    <span className="bk-tones">
      <span className="bk-syls">
        {pieces.map((p, j) => {
          if (typeof p === 'string') return <span key={j} className="bk-glue">{p}</span>;
          n += 1;
          const k = n, tn = v[k] ?? 0, wrong = reveal && !p.tones.includes(tn);
          return (
            <button key={j} className={`bk-syl t${tn || 0} ${at === k ? 'on' : ''} ${wrong ? 'bad' : ''}`} onClick={() => setAt(at === k ? null : k)}
              aria-label={t(`Слог ${p.text}`, `Syllable ${p.text}`)}>
              {tn ? markTone(p.text, tn as Tone) : p.text}
              {wrong && <small className="bk-fix">{p.tones.map((x) => markTone(p.text, x as Tone)).join('/')}</small>}
            </button>
          );
        })}
      </span>
      {at !== null && (
        <span className="bk-pad" role="group" aria-label={t('Тон', 'Tone')}>
          {[1, 2, 3, 4, 5].map((x) => <button key={x} className="chip" onClick={() => pickTone(x)}>{x === 5 ? t('· лёгкий', '· neutral') : markTone(syls[at].text, x as Tone)}</button>)}
        </span>
      )}
    </span>
  );
}
