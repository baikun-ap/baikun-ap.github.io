import { useState } from 'react';
import { BOOK, BOOK_URL, PARTS, TASKS, splitLine, splitTones, type BookLesson, type Item, type Piece, type Section, type Syl } from '../content/listening-book';
import { autoMark, markTone } from './exercises';
import { readLS, writeLS } from './Write';
import type { Tone } from '../lib/pinyin';
import { t } from '../i18n';

/**
 * A blank copy of the 《汉语听力教程》 Book 1 workbook, lessons 8–15. The
 * learner plays the book's own recordings (the QR code on the cover) and
 * fills the tasks in here, as many times as he likes. Answers stay on the
 * device; only tasks whose answer does not depend on the recording are
 * marked (see listening-book.ts).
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
/** Is an item keyed, and is its answer right? undefined = nothing to mark. */
function grade(it: Item, v: Val | undefined): boolean | undefined {
  if (it.k === 'gap' && it.key) {
    const a = (v as string[] | undefined) ?? [];
    return it.key.every((k, i) => (a[i] ?? '').trim().toLowerCase() === k);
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
        'Проверяются только задания, где ответ не зависит от записи: тоны настоящих слов и чэнъюев, инициали пар реальных слов. Что именно звучит на записи, в книге не напечатано, поэтому остальное сайт сохраняет, но не оценивает — сверяй с учителем.',
        'Only tasks whose answer does not depend on the recording are marked: tones of real words and idioms, initials of pairs of real words. The book does not print what the recordings say, so everything else is saved but not marked — check it with your teacher.')}</p>
      <a className="chip" href={BOOK_URL} target="_blank" rel="noreferrer">🎧 {t('Записи книги (blcup.com)', 'The book’s recordings (blcup.com)')}</a>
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

function SectionCard({ sec, i, vals, checked, set, onCheck, onClear }: { sec: Section; i: number; vals: Record<string, Val>; checked: boolean; set: (id: string, v: Val) => void; onCheck: () => void; onClear: () => void }) {
  const T = TASKS[sec.task];
  const id = (k: number) => `${i}.${k}`;
  const marks = sec.items.map((it, k) => grade(it, vals[id(k)]));
  const keyed = marks.filter((m) => m !== undefined).length;
  const right = marks.filter((m) => m === true).length;
  const anyInput = sec.items.some((it) => it.k !== 'show');
  const list = sec.items.some((it) => it.k === 'gap' || it.k === 'free' || it.k === 'tone');
  return (
    <section className="panel bk-sec" id={`t${sec.track}`}>
      <p className="bk-track small"><span className="bk-rec">🔊 {sec.track}</span> · {t(`стр. ${sec.page}`, `p. ${sec.page}`)}</p>
      <h3 className="zh bk-zh">{T.zh}</h3>
      <p className="small muted bk-instr">{T.en}<br />{t(T.ru, '')}</p>
      {sec.note && <p className="small muted">{t(sec.note.ru, sec.note.en)}</p>}
      <div className={list ? 'bk-items bk-grid' : 'bk-items'}>
        {sec.items.map((it, k) => <ItemView key={k} it={it} v={vals[id(k)]} set={(v) => set(id(k), v)} mark={checked ? marks[k] : undefined} finals={sec.task === 'finals'} />)}
      </div>
      {anyInput && (
        <div className="quiz-foot bk-foot">
          {keyed > 0 && (checked
            ? <span className={`verdict ${right === keyed ? 'ok' : 'bad'}`}>{t(`Верно ${right} из ${keyed}`, `${right} of ${keyed} correct`)}</span>
            : <button className="btn primary" onClick={onCheck}>{t('Проверить', 'Check')}</button>)}
          {keyed === 0 && <span className="small muted">{t('Ключа нет: ответ зависит от записи', 'No key: the answer depends on the recording')}</span>}
          <button className="btn" onClick={() => { if (window.confirm(t('Стереть ответы этого задания?', 'Clear this task’s answers?'))) onClear(); }}>{t('Стереть', 'Clear')}</button>
        </div>
      )}
    </section>
  );
}

function ItemView({ it, v, set, mark, finals }: { it: Item; v: Val | undefined; set: (v: Val) => void; mark: boolean | undefined; finals: boolean }) {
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
        <div className="bk-item bk-pick">
          <b className="bk-n">{it.n}.</b>
          <div className="paper-ab">
            {it.opts.map((o, j) => (
              <button key={j} className={`opt ${a.includes(j) ? 'on' : ''}`} aria-pressed={a.includes(j)} onClick={() => set(a.includes(j) ? a.filter((x) => x !== j) : [j])}>
                <b>{'ABCD'[j]}.</b> <span className={/[一-鿿]/.test(o) ? 'zh' : 'bk-py'}>{o}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }
    case 'tf':
      return (
        <div className="bk-item bk-tf">
          <span className="bk-n">{it.n}</span> <span className={/[一-鿿]/.test(it.text) ? 'zh' : 'bk-py'}>{it.text}</span>
          <span className="bk-tfb">
            <button className={`chip ${v === true ? 'on' : ''}`} aria-pressed={v === true} onClick={() => set(v === true ? null : true)}>✓</button>
            <button className={`chip ${v === false ? 'on' : ''}`} aria-pressed={v === false} onClick={() => set(v === false ? null : false)}>✗</button>
          </span>
        </div>
      );
    case 'free':
      return (
        <label className="bk-item bk-free">
          <span className="bk-n">{it.n}.</span>{it.label && <span className="zh bk-label">{it.label}</span>}
          <input className="search bk-in wide" value={(v as string) ?? ''} autoCapitalize="off" autoCorrect="off" spellCheck={false}
            onChange={(e) => set(autoMark(e.target.value))} />
        </label>
      );
    case 'stress': {
      const zh = /[一-鿿]/.test(it.text);
      const words = zh ? [...it.text] : it.text.split(/(\s+)/);
      const a = (v as number[]) ?? [];
      return (
        <div className="bk-item bk-stress">
          <b className="bk-n">{it.n}.</b>{' '}
          {words.map((w, j) => (/^\s+$/.test(w) || /^[，。？！、：；]$/.test(w)
            ? <span key={j}>{w}</span>
            : <button key={j} className={`bk-w ${zh ? 'zh' : ''} ${a.includes(j) ? 'on' : ''}`} aria-pressed={a.includes(j)} onClick={() => set(a.includes(j) ? a.filter((x) => x !== j) : [...a, j])}>{w}</button>))}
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
