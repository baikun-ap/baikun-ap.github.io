import { useEffect, useMemo, useRef, useState } from 'react';
import { TONE_WORDS, type ToneWord } from '../content/tone-words';
import { speak } from '../lib/speech';
import { VoiceNotice } from '../components/Speaker';
import { readLS, writeLS } from './Write';
import { t } from '../i18n';

/**
 * Tones by ear, in words. The browser voice says a two-syllable word from
 * the listening book; the learner marks the tone of each syllable. Mistakes
 * are counted per pair (heard 2, it was 1), the words with the tones he
 * misses come up more often, and a wrong answer can be compared with a word
 * that really has the tones he picked.
 */

const LS = 'baikun-tone-ear';
type Stats = { conf: number[][]; done: number; right: number };
const blank = (): Stats => ({ conf: Array.from({ length: 5 }, () => [0, 0, 0, 0, 0]), done: 0, right: 0 });
const loadStats = (): Stats => {
  try { const x = JSON.parse(readLS(LS) ?? ''); if (x?.conf?.length === 5) return x; } catch { /* empty */ }
  return blank();
};

type Focus = 'all' | '12' | '23' | '34' | '14';
const FOCUS: Focus[] = ['all', '12', '23', '34', '14'];
const MARK = ['', 'ˉ', 'ˊ', 'ˇ', 'ˋ'];
const NAME = (n: number) => [
  '',
  t('ровный, высоко', 'high, level'),
  t('вверх', 'rising'),
  t('низко', 'low'),
  t('вниз', 'falling'),
][n];

/** How often this tone is missed: 0 (never) … 1 (always). */
const missRate = (s: Stats, tone: number) => {
  const row = s.conf[tone], all = row.reduce((a, b) => a + b, 0);
  return (all - row[tone]) / (all + 2);
};

function pickWord(s: Stats, focus: Focus, prev?: ToneWord): ToneWord {
  const pool = TONE_WORDS.filter((w) => w !== prev && (focus === 'all' || w.heard.some((x) => focus.includes(String(x)))));
  const weight = (w: ToneWord) => 1 + 4 * (missRate(s, w.heard[0]) + missRate(s, w.heard[1]));
  const total = pool.reduce((a, w) => a + weight(w), 0);
  let r = Math.random() * total;
  for (const w of pool) { r -= weight(w); if (r <= 0) return w; }
  return pool[pool.length - 1];
}

export default function ToneEar() {
  const [stats, setStats] = useState<Stats>(loadStats);
  const [focus, setFocus] = useState<Focus>('all');
  const [word, setWord] = useState<ToneWord>(() => pickWord(stats, 'all'));
  const [ans, setAns] = useState<[number, number]>([0, 0]);
  const [checked, setChecked] = useState(false);
  const [started, setStarted] = useState(false);
  const say = (w: ToneWord, rate = 0.8) => speak(w.zh, { rate });

  const ok = checked && ans[0] === word.heard[0] && ans[1] === word.heard[1];
  /** A word that really sounds the way he answered, to hear the difference. */
  const contrast = useMemo(() => {
    if (!checked || ok || !ans[0] || !ans[1]) return undefined;
    const same = TONE_WORDS.filter((w) => w.heard[0] === ans[0] && w.heard[1] === ans[1] && w !== word);
    return same[Math.floor(Math.random() * same.length)];
  }, [checked]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = (f = focus) => {
    const w = pickWord(stats, f, word);
    setWord(w); setAns([0, 0]); setChecked(false);
    say(w);
  };
  const check = () => {
    if (!ans[0] || !ans[1] || checked) return;
    const s: Stats = { conf: stats.conf.map((r) => [...r]), done: stats.done + 1, right: stats.right };
    word.heard.forEach((h, i) => { s.conf[h][ans[i]] += 1; });
    if (ans[0] === word.heard[0] && ans[1] === word.heard[1]) s.right += 1;
    setStats(s); writeLS(LS, JSON.stringify(s));
    setChecked(true);
  };
  const setTone = (i: 0 | 1, n: number) => { if (!checked) setAns((a) => (i === 0 ? [n, a[1]] : [a[0], n])); };

  // Keyboard: 1–4 fill the next empty syllable, Enter checks / goes on, Space replays.
  const keys = useRef({ ans, checked, started, check, next, word });
  keys.current = { ans, checked, started, check, next, word };
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const k = keys.current;
      if (!k.started || (e.target as HTMLElement)?.closest?.('input, textarea')) return;
      if (/^[1-4]$/.test(e.key) && !k.checked) { const n = Number(e.key); setAns((a) => (!a[0] ? [n, a[1]] : [a[0], n])); }
      else if (e.key === 'Backspace' && !k.checked) setAns([0, 0]);
      else if (e.key === 'Enter') { e.preventDefault(); if (k.checked) k.next(); else k.check(); }
      else if (e.key === ' ') { e.preventDefault(); say(k.word); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const confusions = useMemo(() => {
    const out: { heard: number; said: number; n: number }[] = [];
    for (let h = 1; h <= 4; h++) for (let a = 1; a <= 4; a++) if (h !== a && stats.conf[h][a]) out.push({ heard: h, said: a, n: stats.conf[h][a] });
    return out.sort((x, y) => y.n - x.n).slice(0, 4);
  }, [stats]);
  const perTone = [1, 2, 3, 4].map((n) => { const row = stats.conf[n], all = row.reduce((a, b) => a + b, 0); return { n, all, pct: all ? Math.round((row[n] / all) * 100) : null }; });

  return (
    <div className="ear">
      <p className="muted">{t(
        'Голос говорит слово из твоей книги (уроки 8–15) — отметь тон каждого слога. Слова с тонами, которые ты путаешь, будут попадаться чаще. С клавиатуры: 1–4 — тон, Enter — проверить / дальше, пробел — ещё раз.',
        'The voice says a word from your book (lessons 8–15) — mark the tone of each syllable. Words with the tones you mix up come up more often. Keyboard: 1–4 tone, Enter check / next, Space replay.')}</p>
      <VoiceNotice />
      <div className="seg">
        {FOCUS.map((f) => (
          <button key={f} className={focus === f ? 'on' : ''} onClick={() => { setFocus(f); if (started) next(f); else setWord(pickWord(stats, f)); }}>
            {f === 'all' ? t('Все тоны', 'All tones') : `${f[0]} ↔ ${f[1]}`}
          </button>
        ))}
      </div>

      <section className="panel ear-card">
        {!started ? (
          <div className="ear-start">
            <p>{t('Включи звук и нажми — голос скажет первое слово.', 'Turn the sound on and press — the voice says the first word.')}</p>
            <button className="btn primary" onClick={() => { setStarted(true); say(word); }}>▶ {t('Начать', 'Start')}</button>
          </div>
        ) : (
          <>
            <div className="row ear-play">
              <button className="btn primary" onClick={() => say(word)}>🔊 {t('Ещё раз', 'Again')}</button>
              <button className="btn" onClick={() => say(word, 0.45)}>🐢 {t('Медленно', 'Slowly')}</button>
            </div>
            <div className="ear-sylls">
              {([0, 1] as const).map((i) => {
                const right = word.heard[i];
                return (
                  <div key={i} className="ear-syl">
                    <p className="small muted">{t(`Слог ${i + 1}`, `Syllable ${i + 1}`)}{checked && <> · <span className="bk-py">{word.syl[i]}</span></>}</p>
                    <div className="ear-tones">
                      {[1, 2, 3, 4].map((n) => {
                        const st = checked ? (n === right ? 'ok' : n === ans[i] ? 'bad' : 'dim') : ans[i] === n ? 'on' : '';
                        return (
                          <button key={n} className={`opt ear-t ${st}`} aria-pressed={ans[i] === n} onClick={() => setTone(i, n)} title={NAME(n)}>
                            <b>{n}</b><span className="ear-mark">{MARK[n]}</span><span className="small muted">{NAME(n)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            {!checked ? (
              <button className="btn primary" disabled={!ans[0] || !ans[1]} onClick={check}>{t('Проверить', 'Check')}</button>
            ) : (
              <div className="ear-result">
                <p className={`verdict ${ok ? 'ok' : 'bad'}`}>{ok ? t('Верно!', 'Right!') : t(`Нет: здесь ${word.heard[0]} + ${word.heard[1]}, а ты отметил ${ans[0]} + ${ans[1]}`, `No: it is ${word.heard[0]} + ${word.heard[1]}, you marked ${ans[0]} + ${ans[1]}`)}</p>
                <p className="ear-word"><span className="zh">{word.zh}</span> <span className="bk-py">{word.py}</span> <span className="small muted">· {t(`урок ${word.lesson}`, `lesson ${word.lesson}`)}</span></p>
                {word.written[0] === 3 && word.written[1] === 3 && (
                  <p className="small muted">{t('Пишется 3 + 3, но звучит 2 + 3: первый третий тон перед третьим становится вторым.', 'Written 3 + 3 but said 2 + 3: a third tone before another third becomes a second.')}</p>
                )}
                {!ok && contrast && (
                  <p className="small">{t(`Сравни: так звучит ${ans[0]} + ${ans[1]}`, `Compare: this is ${ans[0]} + ${ans[1]}`)} — <button className="chip" onClick={() => say(contrast)}>🔊 <span className="zh">{contrast.zh}</span> {contrast.py}</button>{' '}
                    {t('а так правильный ответ', 'and this is the right one')} — <button className="chip" onClick={() => say(word)}>🔊 <span className="zh">{word.zh}</span></button></p>
                )}
                <button className="btn primary" onClick={() => next()}>{t('Дальше', 'Next')} →</button>
              </div>
            )}
          </>
        )}
      </section>

      {stats.done > 0 && (
        <section className="panel ear-stats">
          <h3>{t('Твоя статистика', 'Your stats')}</h3>
          <p>{t(`Слов: ${stats.done}, верно целиком: ${stats.right} (${Math.round((stats.right / stats.done) * 100)}%)`, `Words: ${stats.done}, fully right: ${stats.right} (${Math.round((stats.right / stats.done) * 100)}%)`)}</p>
          <div className="row ear-pertone">
            {perTone.map((p) => <span key={p.n} className="chip">{p.n}{MARK[p.n]} · {p.pct === null ? '—' : `${p.pct}%`}</span>)}
          </div>
          {confusions.length > 0 && (
            <>
              <p className="small muted">{t('Чаще всего путаешь:', 'You mix up most often:')}</p>
              <ul className="ear-conf">
                {confusions.map((c) => <li key={`${c.heard}${c.said}`}>{t(`звучит ${c.heard}-й, а ты слышишь ${c.said}-й — ${c.n} раз`, `it is tone ${c.heard}, you hear ${c.said} — ${c.n}×`)}</li>)}
              </ul>
            </>
          )}
          <button className="btn" onClick={() => { if (window.confirm(t('Обнулить статистику?', 'Reset the stats?'))) { const b = blank(); setStats(b); writeLS(LS, JSON.stringify(b)); } }}>{t('Обнулить', 'Reset')}</button>
        </section>
      )}
    </div>
  );
}
