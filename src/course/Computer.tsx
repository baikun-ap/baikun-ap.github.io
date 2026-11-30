import { useState } from 'react';
import { t } from '../i18n';

/**
 * Computer basics for the final: how memory is addressed, why eight 1-bit
 * chips make a byte, the registers and RAM, and the O/Z/N flags. Two small
 * labs (an 8-bit address split into row and column, and an 8-bit signed adder
 * that lights the flags) and a self-check quiz. Nothing here is saved.
 */

const bin8 = (x: number) => ((x + 256) % 256).toString(2).padStart(8, '0');
const clamp = (v: string) => { const x = parseInt(v, 10); return Number.isNaN(x) ? 0 : Math.max(-128, Math.min(127, x)); };

export default function Computer() {
  return (
    <div className="page comp">
      <span className="eyebrow">{t('计算机 · ПАМЯТЬ И ПРОЦЕССОР', '计算机 · MEMORY AND CPU')}</span>
      <h1 className="serif h1">{t('Память и процессор', 'Memory and the CPU')}</h1>
      <p className="muted lead">{t(
        'Шпаргалка к файналу простыми словами. Биты и числа ниже можно менять и смотреть, что получится.',
        'A plain-words cheat sheet for the final. Change the bits and numbers below and watch what happens.')}</p>

      <section className="panel">
        <span className="eyebrow">{t('ТЕМА 1', 'TOPIC 1')}</span>
        <h2 className="h3">{t('Память и её 4 линии', 'Memory and its 4 lines')}</h2>
        <p>{t('Память похожа на шкаф с пронумерованными ящиками. У неё четыре входа:', 'Memory is like a cabinet of numbered drawers. It has four inputs:')}</p>
        <div className="comp-tbl"><table>
          <thead><tr><th>{t('Линия', 'Line')}</th><th>{t('Что делает', 'What it does')}</th><th>{t('Сравнение', 'Like')}</th></tr></thead>
          <tbody>
            <tr><td><b>Address</b></td><td>{t('Выбирает, к какой ячейке обратиться', 'Picks which cell to use')}</td><td>{t('Номер ящика', 'Drawer number')}</td></tr>
            <tr><td><b>Data</b></td><td>{t('Значение, которое читают или записывают', 'The value read or written')}</td><td>{t('Содержимое ящика', 'What is inside')}</td></tr>
            <tr><td><b>Write Enable</b></td><td>{t('Когда = 1, память записывает', 'When 1, memory writes')}</td><td>{t('«Положи в ящик»', '“Put it in”')}</td></tr>
            <tr><td><b>Read Enable</b></td><td>{t('Когда = 1, память читает', 'When 1, memory reads')}</td><td>{t('«Покажи, что внутри»', '“Show me”')}</td></tr>
          </tbody>
        </table></div>
      </section>

      <section className="panel">
        <span className="eyebrow">{t('ТЕМА 2', 'TOPIC 2')}</span>
        <h2 className="h3">{t('8-битный адрес: строка и столбец', '8-bit address: row and column')}</h2>
        <p>{t(
          'Ячейки стоят таблицей 16 × 16, как места в кинотеатре. Старшие 4 бита адреса дают строку, младшие 4 бита дают столбец. Всего адресов 2⁸ = 256.',
          'Cells sit in a 16 × 16 grid, like cinema seats. The high 4 bits give the row, the low 4 bits give the column. That is 2⁸ = 256 addresses.')}</p>
        <p className="comp-note">{t(
          'Как перевести двоичное число: веса разрядов слева направо 8 4 2 1. Складываете веса там, где стоит 1. 1100 = 8+4 = 12, 1000 = 8.',
          'Binary to decimal: the digit weights are 8 4 2 1 from the left. Add the weights where there is a 1. 1100 = 8+4 = 12, 1000 = 8.')}</p>
        <AddressLab />
      </section>

      <section className="panel">
        <span className="eyebrow">{t('ТЕМА 3', 'TOPIC 3')}</span>
        <h2 className="h3">{t('Почему чипов 8', 'Why eight chips')}</h2>
        <p>{t(
          'Одна микросхема хранит по каждому адресу только 1 бит, а нужен байт (8 бит). Поэтому ставят 8 микросхем рядом и подают им один и тот же адрес. Каждая отдаёт свой бит, вместе получается байт.',
          'One chip stores just 1 bit per address, but we need a byte (8 bits). So 8 chips sit side by side and get the same address. Each gives one bit, together they give a byte.')}</p>
        <p className="comp-note">{t('Итог: 256 адресов × 1 байт = 256 байт.', 'Result: 256 addresses × 1 byte = 256 bytes.')}</p>
      </section>

      <section className="panel">
        <span className="eyebrow">{t('ТЕМА 4', 'TOPIC 4')}</span>
        <h2 className="h3">{t('Регистры и RAM', 'Registers and RAM')}</h2>
        <div className="comp-tbl"><table>
          <tbody>
            <tr><td><b>RAM</b></td><td>{t('Большой «шкаф» для программы и данных. В задании 16 ячеек по 8 бит.', 'The big “cabinet” for program and data. In the task: 16 cells of 8 bits.')}</td></tr>
            <tr><td><b>{t('Регистры', 'Registers')}</b></td><td>{t('«Карманы» процессора: их мало, но они очень быстрые.', 'The CPU’s “pockets”: few, but very fast.')}</td></tr>
            <tr><td><b>Instruction Address Register</b></td><td>{t('Закладка: помнит адрес текущей команды. При старте = 0, поэтому первая команда берётся из RAM по адресу 0.', 'A bookmark: holds the address of the current instruction. It starts at 0, so the first instruction comes from RAM address 0.')}</td></tr>
            <tr><td><b>Instruction Register</b></td><td>{t('Хранит саму текущую команду.', 'Holds the current instruction itself.')}</td></tr>
          </tbody>
        </table></div>
        <div className="comp-steps">
          <span>{t('1. Достать команду', '1. Fetch')}</span><span>{t('2. Понять её', '2. Decode')}</span>
          <span>{t('3. Выполнить', '3. Execute')}</span><span>{t('4. Сдвинуть закладку', '4. Move the bookmark')}</span>
        </div>
      </section>

      <section className="panel">
        <span className="eyebrow">{t('ТЕМА 5', 'TOPIC 5')}</span>
        <h2 className="h3">{t('Флаги O, Z, N', 'Flags O, Z, N')}</h2>
        <div className="comp-tbl"><table>
          <thead><tr><th>{t('Флаг', 'Flag')}</th><th>{t('Горит (=1), когда…', 'On (=1) when…')}</th><th>{t('Пример', 'Example')}</th></tr></thead>
          <tbody>
            <tr><td><b>O</b> · Overflow</td><td>{t('Результат не влезает в 8 бит со знаком (−128…127)', 'The result does not fit in signed 8 bits (−128…127)')}</td><td>100+50=150</td></tr>
            <tr><td><b>Z</b> · Zero</td><td>{t('Результат равен 0', 'The result is 0')}</td><td>5−5=0</td></tr>
            <tr><td><b>N</b> · Negative</td><td>{t('Результат отрицательный (старший бит = 1)', 'The result is negative (top bit = 1)')}</td><td>3−7=−4</td></tr>
          </tbody>
        </table></div>
        <p>{t('Так процессор сравнивает числа: считает A − B. Если Z = 1, числа равны. Если N = 1, A меньше B.', 'This is how the CPU compares: it computes A − B. Z = 1 means equal, N = 1 means A is smaller.')}</p>
        <FlagLab />
      </section>

      <section className="panel">
        <span className="eyebrow">{t('САМОПРОВЕРКА', 'SELF-CHECK')}</span>
        <h2 className="h3">{t('Мини-тест', 'Mini quiz')}</h2>
        <p className="muted small">{t('Сначала ответь сам, потом открой ответ.', 'Answer first, then open the answer.')}</p>
        {QUIZ().map(([q, a], i) => (
          <details key={i} className="comp-q"><summary>{i + 1}. {q}</summary><p className="muted">{a}</p></details>
        ))}
      </section>
    </div>
  );
}

const QUIZ = (): [string, string][] => [
  [t('Сколько ячеек можно адресовать 8 битами?', 'How many cells can 8 bits address?'), '2⁸ = 256.'],
  [t('Адрес 0101 0011. Какие строка и столбец?', 'Address 0101 0011: which row and column?'), t('0101 = 4+1 = строка 5; 0011 = 2+1 = столбец 3.', '0101 = 4+1 = row 5; 0011 = 2+1 = column 3.')],
  [t('Что произойдёт, если Write Enable = 1?', 'What happens when Write Enable = 1?'), t('Значение с линии Data запишется в ячейку, выбранную адресом.', 'The value on the Data line is written into the addressed cell.')],
  [t('Зачем ставить 8 одинаковых микросхем рядом?', 'Why put 8 identical chips side by side?'), t('Каждая хранит 1 бит; с общим адресом они дают 1 байт на адрес, всего 256 байт.', 'Each stores 1 bit; with a shared address they give 1 byte per address, 256 bytes in all.')],
  [t('С какого адреса процессор берёт первую команду?', 'From which address does the CPU fetch the first instruction?'), t('С адреса 0: при старте Instruction Address Register = 0.', 'Address 0: the Instruction Address Register starts at 0.')],
  [t('7 − 7. Какие флаги загорятся?', '7 − 7: which flags light up?'), 'Z = 1, N = 0, O = 0.'],
  [t('120 + 20 в 8 битах со знаком. Какие флаги?', '120 + 20 in signed 8 bits: which flags?'), t('140 не влезает (максимум 127) → O = 1. Результат заворачивается в −116 → N = 1. Z = 0.', '140 does not fit (max 127) → O = 1. It wraps to −116 → N = 1. Z = 0.')],
];

function AddressLab() {
  const [bits, setBits] = useState([1, 1, 0, 0, 1, 0, 0, 0]);
  const hi = bits.slice(0, 4).join(''), lo = bits.slice(4).join('');
  const r = parseInt(hi, 2), c = parseInt(lo, 2);
  return (
    <div className="comp-lab">
      <h3 className="small">{t('Попробуй: нажимай на биты', 'Try it: tap the bits')}</h3>
      <div className="comp-bits">
        {bits.map((v, i) => (
          <button key={i} type="button" className={`comp-bit${v ? ' on' : ''}${i === 4 ? ' gap' : ''}`}
            aria-label={t(`Бит ${7 - i}: ${v}`, `Bit ${7 - i}: ${v}`)}
            onClick={() => setBits(bits.map((b, k) => (k === i ? b ^ 1 : b)))}>{v}</button>
        ))}
      </div>
      <p className="comp-out">
        {t('Строка', 'Row')}: <b>{hi}</b> = {r} · {t('Столбец', 'Column')}: <b>{lo}</b> = {c}<br />
        {t(`Ячейка в строке ${r}, столбце ${c} (адрес №${r * 16 + c} из 256)`, `Cell at row ${r}, column ${c} (address ${r * 16 + c} of 256)`)}
      </p>
    </div>
  );
}

function FlagLab() {
  const [a, setA] = useState('100');
  const [b, setB] = useState('50');
  const [op, setOp] = useState<'+' | '-'>('+');
  const x = clamp(a), y = clamp(b);
  const real = op === '+' ? x + y : x - y;
  const wrapped = ((real + 128) % 256 + 256) % 256 - 128;
  const flags: [string, string, boolean][] = [
    ['O', t('переполнение', 'overflow'), real > 127 || real < -128],
    ['Z', t('ноль', 'zero'), wrapped === 0],
    ['N', t('минус', 'negative'), wrapped < 0],
  ];
  return (
    <div className="comp-lab">
      <h3 className="small">{t('Попробуй: 8-битный калькулятор с флагами', 'Try it: an 8-bit adder with flags')}</h3>
      <div className="comp-row">
        <label htmlFor="comp-a">A</label>
        <input id="comp-a" type="number" min={-128} max={127} value={a} onChange={(e) => setA(e.target.value)} />
        <select id="comp-op" aria-label={t('Операция', 'Operation')} value={op} onChange={(e) => setOp(e.target.value as '+' | '-')}>
          <option value="+">+</option><option value="-">−</option>
        </select>
        <label htmlFor="comp-b">B</label>
        <input id="comp-b" type="number" min={-128} max={127} value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <p className="comp-out">{t('По-настоящему', 'Actual')}: {real} · {t('В 8 битах', 'In 8 bits')}: <b>{bin8(wrapped)}</b> = {wrapped}</p>
      <div className="comp-flags">
        {flags.map(([k, name, on]) => <div key={k} className={`comp-flag${on ? ' on' : ''}`}>{k}<small>{name}</small></div>)}
      </div>
    </div>
  );
}
