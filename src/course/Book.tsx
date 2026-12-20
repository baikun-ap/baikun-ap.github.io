import { useState } from 'react';
import { BOOK, BOOK_URL, PARTS, TASKS, keyed as withKey, splitLine, splitTones, type BookLesson, type Item, type Piece, type Section, type Syl } from '../content/listening-book';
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

export default function Book({ lesson }: { lesson?: number }) {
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

function SectionCard({ sec: raw, i, vals, checked, set, onCheck, onClear }: { sec: Section; i: number; vals: Record<string, Val>; checked: boolean; set: (id: string, v: Val) => void; onCheck: () => void; onClear: () => void }) {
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
      <p className="bk-track small"><span className="bk-rec">🔊 {sec.track}</span> · {t(`стр. ${sec.page}`, `p. ${sec.page}`)}</p>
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
