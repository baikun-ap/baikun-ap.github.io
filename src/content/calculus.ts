import type { MicroQ } from './micro';
import type { Bi } from './culture';

/**
 * Calculus: Varberg, Purcell, Rigdon, «Calculus», 9th edition — the course
 * book (calculus1.pdf), chapters 1–5. Midterm 14 December, final in January.
 * The book itself is not copied here: the notes retell each section, and the
 * problems are the site's own, of the same kinds as the book's exercises and
 * chapter Sample Test Problems, with fresh numbers. Every answer was checked
 * with SymPy (scripts/calculus-answers.py).
 *
 * `page` is the book's printed page where the section starts.
 */

export interface CaSection {
  code: string;
  page: number;
  title: string;
  ru: string;
  notes: Bi[];
  questions: MicroQ[];
}

const f = (ru: string, en: string): Bi => ({ ru, en });
/**
 * Multiple choice, written with the right option first. The options are then
 * turned by a fixed amount taken from the id, so the right letter varies but
 * stays the same on every visit.
 */
const c = (id: string, q: string, ru: string, options: string[], explain: string): MicroQ => {
  const k = [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) % options.length;
  const turned = [...options.slice(options.length - k), ...options.slice(0, options.length - k)];
  return { id, q, ru, options: turned, answer: k, explain };
};
/** A problem to solve on paper: the worked solution is shown on reveal. */
const p = (id: string, q: string, ru: string, solution: string): MicroQ => ({ id, q, ru, answer: solution });

export const CALCULUS: CaSection[] = [
  /* ---------------- Chapter 1. Limits ---------------- */
  {
    code: '1.1', page: 55, title: 'Introduction to Limits', ru: 'Введение в пределы',
    notes: [
      f('lim_{x→c} f(x) = L: f(x) сколь угодно близко к L, когда x близко к c, но x ≠ c. Значение f(c) на предел не влияет — его может даже не быть.', 'lim_{x→c} f(x) = L: f(x) gets as close to L as we like when x is near c, x ≠ c. The value f(c) plays no part and may not even exist.'),
      f('Односторонние пределы: x→c⁻ (слева) и x→c⁺ (справа). lim_{x→c} f(x) = L ⇔ оба односторонних равны L.', 'One-sided limits: x→c⁻ (from the left), x→c⁺ (from the right). lim_{x→c} f(x) = L ⇔ both one-sided limits equal L.'),
      f('Типичная «дыра»: (x² − 9)/(x − 3) не определена при x = 3, но после сокращения равна x + 3, значит предел 6.', 'A typical “hole”: (x² − 9)/(x − 3) is undefined at 3, but cancels to x + 3, so the limit is 6.'),
      f('Предела нет, если односторонние пределы разные (скачок, как у ⟦x⟧ в целых точках) или функция бесконечно колеблется (sin(1/x) у нуля).', 'No limit if the one-sided limits differ (a jump, like ⟦x⟧ at integers) or the function oscillates forever (sin(1/x) near 0).'),
    ],
    questions: [
      c('ca-11-1', 'lim_{x→3} (x² − 9)/(x − 3) = ?', 'Найди предел.', ['6', '0', '3', 'does not exist'], '(x − 3)(x + 3)/(x − 3) = x + 3 → 6.'),
      c('ca-11-2', 'lim_{x→0⁻} |x|/x = ?', 'Предел слева от |x|/x.', ['−1', '1', '0', 'does not exist'], 'For x < 0, |x| = −x, so |x|/x = −1.'),
      c('ca-11-3', 'lim_{x→2} ⟦x⟧ (greatest integer function):', 'Предел ⟦x⟧ при x→2.', ['does not exist', '2', '1', '1.5'], 'From the left it is 1, from the right 2: the one-sided limits differ.'),
      c('ca-11-4', 'If f(2) = 5 and lim_{x→2} f(x) = 3, then…', 'Если f(2) = 5, а предел при x→2 равен 3, то…', ['this is possible: the limit ignores f(2)', 'this is impossible', 'f(2) must be 3', 'the limit must be 5'], 'The limit only looks at x near 2, x ≠ 2.'),
      p('ca-11-5', 'Find lim_{x→1} (x³ − 1)/(x − 1).', 'Найди предел.', 'x³ − 1 = (x − 1)(x² + x + 1).\nFor x ≠ 1: (x³ − 1)/(x − 1) = x² + x + 1.\nlim_{x→1} (x² + x + 1) = 1 + 1 + 1 = 3.\nAnswer: 3.'),
      p('ca-11-6', 'Find lim_{x→4} (√x − 2)/(x − 4).', 'Найди предел.', 'Multiply by the conjugate: (√x − 2)/(x − 4) = (√x − 2)/((√x − 2)(√x + 2)) = 1/(√x + 2).\nlim_{x→4} 1/(√x + 2) = 1/(2 + 2) = 1/4.\nAnswer: 1/4.'),
    ],
  },
  {
    code: '1.2', page: 61, title: 'Rigorous Study of Limits', ru: 'Строгое определение предела',
    notes: [
      f('ε–δ определение: lim_{x→c} f(x) = L, если для каждого ε > 0 есть δ > 0 такое, что 0 < |x − c| < δ ⇒ |f(x) − L| < ε.', 'ε–δ definition: lim_{x→c} f(x) = L if for every ε > 0 there is δ > 0 such that 0 < |x − c| < δ ⇒ |f(x) − L| < ε.'),
      f('Для линейной f(x) = mx + b: |f(x) − L| = |m|·|x − c|, поэтому берут δ = ε/|m|.', 'For linear f(x) = mx + b: |f(x) − L| = |m|·|x − c|, so take δ = ε/|m|.'),
      f('Схема доказательства: 1) преобразуй |f(x) − L| к виду (число)·|x − c|; 2) подбери δ; 3) запиши: «пусть 0 < |x − c| < δ, тогда … < ε».', 'Proof recipe: 1) rewrite |f(x) − L| as (number)·|x − c|; 2) choose δ; 3) write “let 0 < |x − c| < δ; then … < ε”.'),
      f('Односторонний предел: то же, но только c < x < c + δ (справа) или c − δ < x < c (слева).', 'One-sided limit: the same, but only for c < x < c + δ (right) or c − δ < x < c (left).'),
    ],
    questions: [
      c('ca-12-1', 'To prove lim_{x→3} (2x + 1) = 7 with ε–δ, one can take δ =', 'Для доказательства lim (2x + 1) = 7 можно взять δ =', ['ε/2', '2ε', 'ε', 'ε + 2'], '|(2x + 1) − 7| = 2|x − 3| < ε when |x − 3| < ε/2.'),
      c('ca-12-2', 'In the definition, the condition 0 < |x − c| means…', 'Условие 0 < |x − c| означает…', ['x ≠ c: the value at c is ignored', 'x > c', 'x is close to 0', 'f(c) exists'], 'The limit never uses the point c itself.'),
      c('ca-12-3', 'For lim_{x→2} (5x − 3) = 7, the matching δ for ε = 0.01 is at most…', 'Для ε = 0,01 подойдёт δ не больше…', ['0.002', '0.01', '0.05', '0.5'], '|5x − 10| = 5|x − 2| < 0.01 ⇔ |x − 2| < 0.002.'),
      p('ca-12-4', 'Prove with ε–δ that lim_{x→−1} (4 − 3x) = 7.', 'Докажи через ε–δ.', 'Preliminary: |(4 − 3x) − 7| = |−3x − 3| = 3|x + 1|. We need 3|x + 1| < ε, i.e. |x + 1| < ε/3.\nProof: let ε > 0 and choose δ = ε/3. If 0 < |x − (−1)| < δ, then |(4 − 3x) − 7| = 3|x + 1| < 3δ = ε.\nSo lim_{x→−1} (4 − 3x) = 7. ∎'),
    ],
  },
  {
    code: '1.3', page: 68, title: 'Limit Theorems', ru: 'Теоремы о пределах',
    notes: [
      f('Предел суммы, разности, произведения, частного (если предел знаменателя ≠ 0), степени и корня равен соответствующей операции над пределами.', 'The limit of a sum, difference, product, quotient (if the denominator’s limit ≠ 0), power and root is that operation on the limits.'),
      f('Подстановка: для многочлена и рациональной функции (знаменатель ≠ 0 в c) lim_{x→c} f(x) = f(c).', 'Substitution: for a polynomial, and a rational function with nonzero denominator at c, lim_{x→c} f(x) = f(c).'),
      f('Форма 0/0 — разложи на множители, сократи, или домножь на сопряжённое. Форма «число/0» — предела (конечного) нет.', 'Form 0/0: factor and cancel, or multiply by the conjugate. Form “nonzero/0”: no finite limit.'),
      f('Теорема о сжатии: f ≤ g ≤ h возле c и lim f = lim h = L ⇒ lim g = L.', 'Squeeze theorem: f ≤ g ≤ h near c and lim f = lim h = L ⇒ lim g = L.'),
    ],
    questions: [
      c('ca-13-1', 'lim_{x→2} (x² + 3x − 1) = ?', 'Найди предел.', ['9', '7', '11', '5'], 'Polynomial: substitute, 4 + 6 − 1 = 9.'),
      c('ca-13-2', 'lim_{z→2} (z² − 4)/(z² + z − 6) = ?', 'Найди предел.', ['4/5', '0', '1', '2/3'], '(z − 2)(z + 2)/((z − 2)(z + 3)) = (z + 2)/(z + 3) → 4/5.'),
      c('ca-13-3', 'If lim f(x) = 3 and lim g(x) = −2 as x→a, then lim [2f(x) − 4g(x)] =', 'Если пределы f и g равны 3 и −2, то предел 2f − 4g =', ['14', '−2', '2', '10'], '2·3 − 4·(−2) = 6 + 8 = 14.'),
      c('ca-13-4', 'If 1 − x² ≤ g(x) ≤ cos x near 0, then lim_{x→0} g(x) =', 'Если 1 − x² ≤ g(x) ≤ cos x, то предел g при x→0 =', ['1', '0', '−1', 'cannot tell'], 'Both bounds tend to 1: the squeeze theorem.'),
      p('ca-13-5', 'Find lim_{x→3} (x² − x − 6)/(x² − 9).', 'Найди предел.', 'At x = 3: 0/0, so factor.\n(x² − x − 6)/(x² − 9) = (x − 3)(x + 2)/((x − 3)(x + 3)) = (x + 2)/(x + 3).\nlim_{x→3} (x + 2)/(x + 3) = 5/6.\nAnswer: 5/6.'),
      p('ca-13-6', 'Find lim_{x→0} (√(x + 9) − 3)/x.', 'Найди предел.', 'Multiply by (√(x + 9) + 3)/(√(x + 9) + 3):\n((x + 9) − 9)/(x(√(x + 9) + 3)) = 1/(√(x + 9) + 3).\nlim_{x→0} = 1/(3 + 3) = 1/6.\nAnswer: 1/6.'),
    ],
  },
  {
    code: '1.4', page: 73, title: 'Limits Involving Trigonometric Functions', ru: 'Пределы с тригонометрией',
    notes: [
      f('sin x, cos x, tan x… непрерывны в своих областях определения: lim_{x→c} sin x = sin c и т. д.', 'sin x, cos x, tan x… are continuous on their domains: lim_{x→c} sin x = sin c, and so on.'),
      f('Два главных предела: lim_{x→0} (sin x)/x = 1 и lim_{x→0} (1 − cos x)/x = 0 (x в радианах).', 'The two key limits: lim_{x→0} (sin x)/x = 1 and lim_{x→0} (1 − cos x)/x = 0 (x in radians).'),
      f('Приём: подгони аргумент. sin 5x/(3x) = (5/3)·sin 5x/(5x) → 5/3. tan x/x = (sin x/x)·(1/cos x) → 1.', 'Trick: match the argument. sin 5x/(3x) = (5/3)·sin 5x/(5x) → 5/3. tan x/x = (sin x/x)·(1/cos x) → 1.'),
    ],
    questions: [
      c('ca-14-1', 'lim_{x→0} sin 5x/(3x) = ?', 'Найди предел.', ['5/3', '1', '3/5', '0'], '(5/3)·(sin 5x)/(5x) → 5/3.'),
      c('ca-14-2', 'lim_{x→0} tan x/sin 2x = ?', 'Найди предел.', ['1/2', '2', '1', '0'], 'tan x/sin 2x = sin x/(cos x · 2 sin x cos x) = 1/(2cos²x) → 1/2.'),
      c('ca-14-3', 'lim_{x→0} (1 − cos 2x)/(3x) = ?', 'Найди предел.', ['0', '2/3', '1/3', 'does not exist'], '(2/3)·(1 − cos 2x)/(2x) → (2/3)·0 = 0.'),
      c('ca-14-4', 'lim_{t→0} t/sin t = ?', 'Найди предел.', ['1', '0', '∞', 'does not exist'], 'The reciprocal of (sin t)/t → 1.'),
      p('ca-14-5', 'Find lim_{x→0} sin 3x/tan 7x.', 'Найди предел.', 'sin 3x/tan 7x = (sin 3x/(3x))·(7x/sin 7x)·(3/7)·cos 7x.\nAs x→0: 1·1·(3/7)·1.\nAnswer: 3/7.'),
      p('ca-14-6', 'Find lim_{x→0} (x² + 3x)/sin x.', 'Найди предел.', '(x² + 3x)/sin x = (x + 3)·(x/sin x).\nlim (x + 3) = 3, lim x/sin x = 1.\nAnswer: 3.'),
    ],
  },
  {
    code: '1.5', page: 77, title: 'Limits at Infinity; Infinite Limits', ru: 'Пределы на бесконечности; бесконечные пределы',
    notes: [
      f('Для рациональной функции при x→∞ дели на старшую степень знаменателя: степени равны — отношение старших коэффициентов; числитель меньше — 0; числитель больше — ±∞.', 'For a rational function as x→∞, divide by the highest power of the denominator: equal degrees — ratio of leading coefficients; smaller numerator — 0; larger — ±∞.'),
      f('Горизонтальная асимптота y = L, если lim_{x→±∞} f(x) = L. Вертикальная x = c, если f(x) → ±∞ при x→c⁺ или c⁻ (обычно: знаменатель 0, числитель ≠ 0).', 'Horizontal asymptote y = L if lim_{x→±∞} f(x) = L. Vertical x = c if f(x) → ±∞ as x→c⁺ or c⁻ (usually: denominator 0, numerator not).'),
      f('Знак бесконечного предела ищи по знакам: при x→1⁺ у 2t/(t − 1) числитель > 0, знаменатель → 0⁺, поэтому +∞.', 'Find the sign of an infinite limit from the signs: for 2t/(t − 1) as t→1⁺ the top is > 0 and the bottom → 0⁺, so +∞.'),
    ],
    questions: [
      c('ca-15-1', 'lim_{x→∞} (3x² − 5)/(7x² + x) = ?', 'Найди предел.', ['3/7', '0', '∞', '−5'], 'Equal degrees: ratio of leading coefficients 3/7.'),
      c('ca-15-2', 'lim_{x→∞} (x − 1)/(x + 2) = ?', 'Найди предел.', ['1', '−1/2', '0', '∞'], 'Divide by x: (1 − 1/x)/(1 + 2/x) → 1.'),
      c('ca-15-3', 'Vertical asymptotes of y = 1/(x² − 4):', 'Вертикальные асимптоты y = 1/(x² − 4):', ['x = −2 and x = 2', 'x = 2 only', 'y = 0', 'none'], 'x² − 4 = 0 at ±2, the numerator is 1 there.'),
      c('ca-15-4', 'lim_{x→2⁻} (x + 1)/(x − 2) = ?', 'Найди предел слева.', ['−∞', '+∞', '3', '0'], 'Top → 3 > 0, bottom → 0⁻: −∞.'),
      p('ca-15-5', 'Find all vertical and horizontal asymptotes of f(x) = 2x²/(x² − 9).', 'Найди все вертикальные и горизонтальные асимптоты.', 'Vertical: x² − 9 = 0 ⇒ x = ±3; the numerator 2·9 = 18 ≠ 0 there, so x = 3 and x = −3 are vertical asymptotes.\nHorizontal: equal degrees, lim_{x→±∞} 2x²/(x² − 9) = 2/1 = 2, so y = 2.\nAnswer: x = −3, x = 3, y = 2.'),
      p('ca-15-6', 'Find lim_{x→∞} (√(x² + 4x) − x).', 'Найди предел.', 'Multiply by (√(x² + 4x) + x)/(√(x² + 4x) + x):\n((x² + 4x) − x²)/(√(x² + 4x) + x) = 4x/(√(x² + 4x) + x).\nDivide by x (x > 0): 4/(√(1 + 4/x) + 1) → 4/2 = 2.\nAnswer: 2.'),
    ],
  },
  {
    code: '1.6', page: 82, title: 'Continuity of Functions', ru: 'Непрерывность функций',
    notes: [
      f('f непрерывна в c, если 1) f(c) определена; 2) lim_{x→c} f(x) существует; 3) они равны.', 'f is continuous at c if 1) f(c) is defined; 2) lim_{x→c} f(x) exists; 3) they are equal.'),
      f('Многочлены, рациональные функции (там, где определены), |x|, корни, sin, cos непрерывны. Суммы, произведения, частные и композиции непрерывных функций непрерывны.', 'Polynomials, rational functions (where defined), |x|, roots, sin and cos are continuous. Sums, products, quotients and compositions of continuous functions are continuous.'),
      f('Кусочная функция: приравняй значения слева и справа в точках склейки — так находят a и b.', 'Piecewise function: equate the left and right values at each joining point — that gives a and b.'),
      f('Теорема о промежуточном значении: f непрерывна на [a, b], W между f(a) и f(b) ⇒ есть c ∈ [a, b] с f(c) = W. Если f(a) и f(b) разных знаков — есть корень.', 'Intermediate Value Theorem: f continuous on [a, b], W between f(a) and f(b) ⇒ some c in [a, b] has f(c) = W. Opposite signs at a and b ⇒ a root.'),
    ],
    questions: [
      c('ca-16-1', 'Where is f(x) = (x + 1)/(x² − 1) discontinuous?', 'Где разрывна f?', ['x = −1 and x = 1', 'x = 1 only', 'x = −1 only', 'nowhere'], 'Undefined where x² − 1 = 0; at −1 the gap is removable, but f is still not defined there.'),
      c('ca-16-2', 'Which value of k makes f(x) = kx for x < 2, x² for x ≥ 2 continuous?', 'При каком k функция непрерывна?', ['k = 2', 'k = 4', 'k = 1', 'no such k'], 'Need 2k = 2² = 4, so k = 2.'),
      c('ca-16-3', 'f is continuous on [1, 3], f(1) = −2, f(3) = 5. The IVT guarantees…', 'Что гарантирует теорема о промежуточном значении?', ['a root of f in (1, 3)', 'f(2) = 1.5', 'a maximum at 3', 'f is increasing'], '0 lies between −2 and 5.'),
      c('ca-16-4', 'Is ⟦x/2⟧ continuous at x = 2.3?', 'Непрерывна ли ⟦x/2⟧ в точке 2,3?', ['Yes', 'No', 'Only from the right', 'It is undefined there'], 'Jumps happen only where x/2 is an integer (x even); near 2.3 the value is constantly 1.'),
      p('ca-16-5', 'Find a and b so that f is continuous everywhere: f(x) = −1 if x ≤ 0; ax + b if 0 < x < 1; 2 if x ≥ 1.', 'Найди a и b, чтобы f была непрерывна везде.', 'At x = 0: the left value is −1 and ax + b → b, so b = −1.\nAt x = 1: ax + b → a + b and the right value is 2, so a + b = 2 ⇒ a = 3.\nAnswer: a = 3, b = −1.'),
      p('ca-16-6', 'Use the Intermediate Value Theorem to show that x³ − 4x + 1 = 0 has a solution between 1 and 2.', 'Покажи через теорему о промежуточном значении, что есть корень между 1 и 2.', 'f(x) = x³ − 4x + 1 is a polynomial, so continuous on [1, 2].\nf(1) = 1 − 4 + 1 = −2 < 0, f(2) = 8 − 8 + 1 = 1 > 0.\n0 lies between f(1) and f(2), so by the IVT there is c in (1, 2) with f(c) = 0. ∎'),
    ],
  },

  /* ---------------- Chapter 2. The Derivative ---------------- */
  {
    code: '2.1', page: 93, title: 'Two Problems with One Theme', ru: 'Касательная и скорость',
    notes: [
      f('Наклон касательной к y = f(x) в точке c: m = lim_{h→0} [f(c + h) − f(c)]/h.', 'Slope of the tangent to y = f(x) at c: m = lim_{h→0} [f(c + h) − f(c)]/h.'),
      f('Средняя скорость на [c, c + h] — [f(c + h) − f(c)]/h; мгновенная — её предел при h→0. Это та же самая формула.', 'Average velocity on [c, c + h] is [f(c + h) − f(c)]/h; instantaneous velocity is its limit as h→0. The same formula.'),
      f('Уравнение касательной: y − f(c) = m(x − c).', 'Tangent line: y − f(c) = m(x − c).'),
    ],
    questions: [
      c('ca-21-1', 'Slope of the tangent to y = x² at x = 3:', 'Наклон касательной к y = x² при x = 3:', ['6', '9', '3', '2'], '[(3 + h)² − 9]/h = 6 + h → 6.'),
      c('ca-21-2', 's(t) = 16t² (feet). The average velocity on [1, 2] is…', 'Средняя скорость на [1, 2]:', ['48 ft/s', '32 ft/s', '16 ft/s', '64 ft/s'], '(64 − 16)/(2 − 1) = 48.'),
      p('ca-21-3', 'Using the limit of a difference quotient, find the slope of the tangent to y = x² − 2x at x = 2, and the tangent line.', 'Через предел разностного отношения найди наклон касательной к y = x² − 2x при x = 2 и её уравнение.', 'f(2 + h) = (2 + h)² − 2(2 + h) = 4 + 4h + h² − 4 − 2h = 2h + h², f(2) = 0.\n[f(2 + h) − f(2)]/h = 2 + h → 2. So m = 2.\nTangent: y − 0 = 2(x − 2), i.e. y = 2x − 4.'),
      p('ca-21-4', 'An object moves with s(t) = t² + 3t (metres, seconds). Find its instantaneous velocity at t = 2.', 'Найди мгновенную скорость при t = 2.', '[s(2 + h) − s(2)]/h = [(4 + 4h + h²) + (6 + 3h) − 10]/h = (7h + h²)/h = 7 + h.\nAs h→0: v(2) = 7 m/s.'),
    ],
  },
  {
    code: '2.2', page: 100, title: 'The Derivative', ru: 'Производная',
    notes: [
      f('f′(x) = lim_{h→0} [f(x + h) − f(x)]/h. Равносильно: f′(c) = lim_{x→c} [f(x) − f(c)]/(x − c).', 'f′(x) = lim_{h→0} [f(x + h) − f(x)]/h. Equivalently f′(c) = lim_{x→c} [f(x) − f(c)]/(x − c).'),
      f('Дифференцируемость ⇒ непрерывность. Обратное неверно: |x| непрерывна в 0, но производной там нет (угол).', 'Differentiable ⇒ continuous. Not the other way: |x| is continuous at 0 but has no derivative there (a corner).'),
      f('Узнать производную в пределе: lim_{h→0} [4(2 + h)³ − 32]/h — это f′(2) для f(x) = 4x³.', 'Spot a derivative in a limit: lim_{h→0} [4(2 + h)³ − 32]/h is f′(2) for f(x) = 4x³.'),
    ],
    questions: [
      c('ca-22-1', 'lim_{h→0} [(1 + h)³ − 1]/h is the derivative of…', 'Этот предел — производная какой функции и в какой точке?', ['x³ at x = 1', 'x³ at x = 0', '(1 + x)³ at x = 1', 'x² at x = 1'], 'The pattern [f(c + h) − f(c)]/h with f(x) = x³, c = 1. Its value is 3.'),
      c('ca-22-2', 'Where is f(x) = |x − 2| not differentiable?', 'Где f не дифференцируема?', ['x = 2', 'x = 0', 'x = −2', 'nowhere'], 'A corner at x = 2: slopes −1 and 1.'),
      c('ca-22-3', 'If f is differentiable at c, then f is…', 'Если f дифференцируема в c, то f…', ['continuous at c', 'zero at c', 'increasing near c', 'a polynomial'], 'Differentiability implies continuity.'),
      p('ca-22-4', 'Use the definition f′(x) = lim_{h→0} [f(x + h) − f(x)]/h to find f′(x) for f(x) = 3x² + 1.', 'Найди f′(x) по определению.', 'f(x + h) − f(x) = 3(x + h)² + 1 − 3x² − 1 = 6xh + 3h².\n[f(x + h) − f(x)]/h = 6x + 3h → 6x.\nAnswer: f′(x) = 6x.'),
      p('ca-22-5', 'Use the definition to find g′(x) for g(x) = 1/x.', 'Найди g′(x) по определению.', 'g(x + h) − g(x) = 1/(x + h) − 1/x = (x − (x + h))/(x(x + h)) = −h/(x(x + h)).\nDivide by h: −1/(x(x + h)) → −1/x².\nAnswer: g′(x) = −1/x².'),
    ],
  },
  {
    code: '2.3', page: 107, title: 'Rules for Finding Derivatives', ru: 'Правила дифференцирования',
    notes: [
      f('Dₓ(k) = 0, Dₓ(xⁿ) = n·xⁿ⁻¹ (n — любое целое), постоянный множитель выносится, производная суммы — сумма производных.', 'Dₓ(k) = 0, Dₓ(xⁿ) = n·xⁿ⁻¹ (n any integer), constants factor out, the derivative of a sum is the sum of derivatives.'),
      f('Произведение: (fg)′ = f′g + fg′. Частное: (f/g)′ = (f′g − fg′)/g².', 'Product: (fg)′ = f′g + fg′. Quotient: (f/g)′ = (f′g − fg′)/g².'),
      f('Перед дифференцированием упрощай: x⁻² вместо 1/x², раскрой скобки, если коротко.', 'Simplify first: write 1/x² as x⁻², expand brackets when that is short.'),
    ],
    questions: [
      c('ca-23-1', 'Dₓ(x³ − 3x² + x⁻²) = ?', 'Найди производную.', ['3x² − 6x − 2x⁻³', '3x² − 6x − 2x⁻¹', '3x² − 3x − 2x⁻³', 'x² − 6x + 2x⁻³'], 'Power rule term by term.'),
      c('ca-23-2', 'Dₓ[(3x − 5)/(x² + 1)] = ?', 'Найди производную.', ['(−3x² + 10x + 3)/(x² + 1)²', '(3x² − 10x − 3)/(x² + 1)²', '3/(2x)', '(9x² − 10x + 3)/(x² + 1)²'], '[3(x² + 1) − (3x − 5)·2x]/(x² + 1)² = (−3x² + 10x + 3)/(x² + 1)².'),
      c('ca-23-3', 'If f(2) = 3, f′(2) = −1, g(2) = 4, g′(2) = 5, then (fg)′(2) =', '(fg)′(2) =', ['11', '−5', '19', '7'], 'f′g + fg′ = (−1)(4) + 3·5 = 11.'),
      p('ca-23-4', 'Find Dₓ[(x² + 2)(x³ − x)] with the product rule.', 'Найди производную по правилу произведения.', '(fg)′ = 2x·(x³ − x) + (x² + 2)(3x² − 1)\n= 2x⁴ − 2x² + 3x⁴ − x² + 6x² − 2\n= 5x⁴ + 3x² − 2.'),
      p('ca-23-5', 'Find the equation of the tangent line to y = (x + 1)/(x − 1) at x = 2.', 'Найди уравнение касательной при x = 2.', 'y(2) = 3/1 = 3.\ny′ = [(x − 1) − (x + 1)]/(x − 1)² = −2/(x − 1)², y′(2) = −2.\nTangent: y − 3 = −2(x − 2), i.e. y = −2x + 7.'),
    ],
  },
  {
    code: '2.4', page: 114, title: 'Derivatives of Trigonometric Functions', ru: 'Производные тригонометрических функций',
    notes: [
      f('(sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = sec²x, (cot x)′ = −csc²x, (sec x)′ = sec x tan x, (csc x)′ = −csc x cot x.', '(sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = sec²x, (cot x)′ = −csc²x, (sec x)′ = sec x tan x, (csc x)′ = −csc x cot x.'),
      f('Вывод (sin x)′ идёт через пределы sin h/h → 1 и (1 − cos h)/h → 0.', 'The proof of (sin x)′ uses sin h/h → 1 and (1 − cos h)/h → 0.'),
      f('Производные sin повторяются с периодом 4: sin → cos → −sin → −cos → sin.', 'Derivatives of sin repeat every 4 steps: sin → cos → −sin → −cos → sin.'),
    ],
    questions: [
      c('ca-24-1', 'Dₓ(x² sin x) = ?', 'Найди производную.', ['2x sin x + x² cos x', '2x cos x', '2x sin x − x² cos x', 'x² cos x'], 'Product rule.'),
      c('ca-24-2', 'Dₓ(tan x) = ?', 'Производная tan x:', ['sec²x', 'cot x', '−csc²x', 'sec x tan x'], 'Quotient rule on sin x/cos x: (cos²x + sin²x)/cos²x.'),
      c('ca-24-3', 'D⁹ₓ(sin x) = ?', 'Девятая производная sin x:', ['cos x', 'sin x', '−cos x', '−sin x'], '9 = 8 + 1, and the cycle has length 4: same as the 1st derivative.'),
      p('ca-24-4', 'Find the tangent line to y = cos x at x = π/3.', 'Найди касательную к y = cos x при x = π/3.', 'y(π/3) = 1/2. y′ = −sin x, y′(π/3) = −√3/2.\nTangent: y − 1/2 = −(√3/2)(x − π/3).'),
      p('ca-24-5', 'Find Dₓ[sin x/(1 + cos x)] and simplify.', 'Найди производную и упрости.', 'Quotient rule: [cos x(1 + cos x) − sin x(−sin x)]/(1 + cos x)²\n= [cos x + cos²x + sin²x]/(1 + cos x)² = (1 + cos x)/(1 + cos x)²\n= 1/(1 + cos x).'),
    ],
  },
  {
    code: '2.5', page: 118, title: 'The Chain Rule', ru: 'Цепное правило',
    notes: [
      f('y = f(u), u = g(x): Dₓy = f′(g(x))·g′(x), или dy/dx = (dy/du)(du/dx). «Производная внешней на производную внутренней».', 'y = f(u), u = g(x): Dₓy = f′(g(x))·g′(x), or dy/dx = (dy/du)(du/dx). “Outer derivative times inner derivative.”'),
      f('Общее степенное правило: Dₓ[u(x)ⁿ] = n·uⁿ⁻¹·u′.', 'General power rule: Dₓ[u(x)ⁿ] = n·uⁿ⁻¹·u′.'),
      f('Слоёв может быть несколько: Dₓ cos³(5x) = 3cos²(5x)·(−sin 5x)·5.', 'There may be several layers: Dₓ cos³(5x) = 3cos²(5x)·(−sin 5x)·5.'),
    ],
    questions: [
      c('ca-25-1', 'Dₓ(2x + 1)⁵ = ?', 'Найди производную.', ['10(2x + 1)⁴', '5(2x + 1)⁴', '10(2x + 1)⁵', '(2x + 1)⁴'], '5(2x + 1)⁴ · 2.'),
      c('ca-25-2', 'Dₓ sin(x²) = ?', 'Найди производную.', ['2x cos(x²)', 'cos(x²)', '2x cos(2x)', 'cos(2x)'], 'Outer cos(x²), inner derivative 2x.'),
      c('ca-25-3', 'Dₓ cos³(5x) = ?', 'Найди производную.', ['−15 cos²(5x) sin(5x)', '3cos²(5x)', '−3 cos²(5x) sin(5x)', '15 cos²(5x) sin(5x)'], '3cos²(5x) · (−sin 5x) · 5.'),
      c('ca-25-4', 'If f′(2) = g′(2) = g(2) = 2, then (f∘g)′(2) =', '(f∘g)′(2) =', ['4', '2', '8', 'cannot tell'], 'f′(g(2))·g′(2) = f′(2)·2 = 4.'),
      p('ca-25-5', 'Find Dₓ √(x² + 4) and Dₓ [1/√(x² + 4)].', 'Найди обе производные.', 'Dₓ (x² + 4)^{1/2} = ½(x² + 4)^{−1/2}·2x = x/√(x² + 4).\nDₓ (x² + 4)^{−1/2} = −½(x² + 4)^{−3/2}·2x = −x/(x² + 4)^{3/2}.'),
      p('ca-25-6', 'Find Dₜ[t·√(2t + 6)].', 'Найди производную.', 'Product + chain: √(2t + 6) + t·(1/(2√(2t + 6)))·2\n= √(2t + 6) + t/√(2t + 6)\n= [(2t + 6) + t]/√(2t + 6) = (3t + 6)/√(2t + 6).'),
    ],
  },
  {
    code: '2.6', page: 125, title: 'Higher-Order Derivatives', ru: 'Производные высших порядков',
    notes: [
      f('f″ = (f′)′, f‴, f⁽ⁿ⁾. Обозначения: D²ₓy, d²y/dx².', 'f″ = (f′)′, f‴, f⁽ⁿ⁾. Notation: D²ₓy, d²y/dx².'),
      f('Движение: s(t) — положение, v = s′ — скорость, a = v′ = s″ — ускорение. Скорость возрастает при a > 0; объект движется вправо при v > 0.', 'Motion: s(t) position, v = s′ velocity, a = v′ = s″ acceleration. Velocity increases when a > 0; the object moves right when v > 0.'),
      f('У многочлена степени n производная порядка n + 1 равна 0.', 'A polynomial of degree n has (n + 1)-th derivative 0.'),
    ],
    questions: [
      c('ca-26-1', 'If y = x⁴ − 2x³, then y″ =', 'y″ =', ['12x² − 12x', '4x³ − 6x²', '12x² − 6x', '24x − 12'], "y′ = 4x³ − 6x², y″ = 12x² − 12x."),
      c('ca-26-2', 'If y = (x³ + x)⁸, then D²⁵ₓy =', 'D²⁵ₓy =', ['0', '25!', '8!', '24!'], 'y is a polynomial of degree 24.'),
      c('ca-26-3', 's(t) = t³ − 6t² + 9t. When is the object at rest?', 'Когда объект стоит на месте?', ['t = 1 and t = 3', 't = 0 only', 't = 2', 't = 3 only'], 'v = 3t² − 12t + 9 = 3(t − 1)(t − 3) = 0.'),
      p('ca-26-4', 's(t) = t³ − 6t² + 9t (t ≥ 0). Find v(t) and a(t); when is the object moving to the left?', 'Найди v(t), a(t); когда объект движется влево?', 'v(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3).\na(t) = 6t − 12.\nMoving left ⇔ v < 0 ⇔ 1 < t < 3.'),
      p('ca-26-5', 'Find D²ₓ (3x + 2)^{2/3}.', 'Найди вторую производную.', 'y′ = (2/3)(3x + 2)^{−1/3}·3 = 2(3x + 2)^{−1/3}.\ny″ = 2·(−1/3)(3x + 2)^{−4/3}·3 = −2(3x + 2)^{−4/3}.'),
    ],
  },
  {
    code: '2.7', page: 130, title: 'Implicit Differentiation', ru: 'Неявное дифференцирование',
    notes: [
      f('Дифференцируй обе части по x, считая y функцией от x: Dₓ(y²) = 2y·y′, Dₓ(xy) = y + x·y′. Потом вырази y′.', 'Differentiate both sides with respect to x, treating y as a function of x: Dₓ(y²) = 2y·y′, Dₓ(xy) = y + x·y′. Then solve for y′.'),
      f('Степенное правило верно и для рациональных показателей: Dₓ x^{p/q} = (p/q)x^{p/q − 1}.', 'The power rule holds for rational exponents: Dₓ x^{p/q} = (p/q)x^{p/q − 1}.'),
    ],
    questions: [
      c('ca-27-1', 'For x² + y² = 25, dy/dx =', 'dy/dx =', ['−x/y', 'x/y', '−y/x', '2x + 2y'], '2x + 2y·y′ = 0 ⇒ y′ = −x/y.'),
      c('ca-27-2', 'Dₓ(x^{3/4}) = ?', 'Найди производную.', ['(3/4)x^{−1/4}', '(3/4)x^{1/4}', '(4/3)x^{1/3}', '3x^{−1/4}'], 'Power rule with p/q = 3/4.'),
      c('ca-27-3', 'Slope of x² + y² = 25 at (3, 4):', 'Наклон окружности в (3, 4):', ['−3/4', '3/4', '−4/3', '4/3'], 'y′ = −x/y = −3/4.'),
      p('ca-27-4', 'Find dy/dx for x³ + y³ = 6xy and the slope at (3, 3).', 'Найди dy/dx и наклон в точке (3, 3).', '3x² + 3y²y′ = 6y + 6xy′.\ny′(3y² − 6x) = 6y − 3x² ⇒ y′ = (2y − x²)/(y² − 2x).\nAt (3, 3): (6 − 9)/(9 − 6) = −1.'),
      p('ca-27-5', 'Find the tangent line to x²y + y³ = 10 at (3, 1).', 'Найди касательную к кривой в (3, 1).', 'Check: 9·1 + 1 = 10 ✓.\n2xy + x²y′ + 3y²y′ = 0 ⇒ y′ = −2xy/(x² + 3y²).\nAt (3, 1): y′ = −6/12 = −1/2.\nTangent: y − 1 = −½(x − 3), i.e. y = −x/2 + 5/2.'),
    ],
  },
  {
    code: '2.8', page: 135, title: 'Related Rates', ru: 'Связанные скорости',
    notes: [
      f('Схема: 1) рисунок и переменные, зависящие от t; 2) что дано (dx/dt) и что найти; 3) уравнение между переменными; 4) продифференцируй по t; 5) подставь числа только после дифференцирования.', 'Recipe: 1) sketch, name the variables that depend on t; 2) what is given (dx/dt) and wanted; 3) an equation linking them; 4) differentiate with respect to t; 5) put the numbers in only after differentiating.'),
      f('Частые формулы: V = (4/3)πr³ ⇒ dV/dt = 4πr²·dr/dt; C = 2πr ⇒ dC/dt = 2π·dr/dt; лестница x² + y² = L².', 'Common formulas: V = (4/3)πr³ ⇒ dV/dt = 4πr²·dr/dt; C = 2πr ⇒ dC/dt = 2π·dr/dt; a ladder x² + y² = L².'),
    ],
    questions: [
      c('ca-28-1', 'The radius of a circle grows at 4 ft/s. The circumference grows at…', 'Радиус растёт на 4 фута/с. Длина окружности растёт на…', ['8π ft/s', '4π ft/s', '16π ft/s', 'it depends on r'], 'dC/dt = 2π·dr/dt = 8π, for every r.'),
      c('ca-28-2', 'A sphere’s radius grows at 3 ft/s. When r = 1, dV/dt =', 'Радиус шара растёт на 3 фута/с. При r = 1 dV/dt =', ['12π ft³/s', '27 ft³/s', '4π ft³/s', '36π ft³/s'], 'dV/dt = 4πr²·3 = 12π at r = 1.'),
      p('ca-28-3', 'A 13-ft ladder leans on a wall. Its foot slides away at 2 ft/s. How fast does the top slide down when the foot is 5 ft from the wall?', 'Лестница 13 футов, низ отъезжает на 2 фута/с. С какой скоростью опускается верх, когда низ в 5 футах от стены?', 'x² + y² = 169. When x = 5: y = 12.\n2x·dx/dt + 2y·dy/dt = 0 ⇒ dy/dt = −(x/y)·dx/dt = −(5/12)·2 = −5/6.\nThe top slides down at 5/6 ft/s.'),
      p('ca-28-4', 'Air is pumped into a spherical balloon at 100 cm³/s. How fast is the radius growing when r = 5 cm?', 'В шар закачивают 100 см³/с. С какой скоростью растёт радиус при r = 5 см?', 'V = (4/3)πr³ ⇒ dV/dt = 4πr²·dr/dt.\n100 = 4π·25·dr/dt ⇒ dr/dt = 1/π ≈ 0.318 cm/s.'),
    ],
  },
  {
    code: '2.9', page: 142, title: 'Differentials and Approximations', ru: 'Дифференциалы и приближения',
    notes: [
      f('dx = Δx, dy = f′(x)dx. Для малого Δx приращение Δy ≈ dy.', 'dx = Δx, dy = f′(x)dx. For small Δx, Δy ≈ dy.'),
      f('Линейное приближение в a: L(x) = f(a) + f′(a)(x − a). Например, √4.1 ≈ 2 + (1/4)(0.1) = 2.025.', 'Linear approximation at a: L(x) = f(a) + f′(a)(x − a). For example √4.1 ≈ 2 + (1/4)(0.1) = 2.025.'),
      f('Оценка погрешности: ошибка Δr в радиусе даёт ошибку объёма ≈ dV = 4πr²·Δr = S·Δr.', 'Error estimate: an error Δr in a radius gives a volume error ≈ dV = 4πr²·Δr = S·Δr.'),
    ],
    questions: [
      c('ca-29-1', 'The linear approximation of f(x) = cos x at x = 0 is…', 'Линейное приближение cos x в нуле:', ['L(x) = 1', 'L(x) = 1 − x', 'L(x) = x', 'L(x) = 1 + x'], 'f(0) = 1, f′(0) = −sin 0 = 0.'),
      c('ca-29-2', 'Using differentials, √36.1 ≈', 'Через дифференциал √36,1 ≈', ['6.0083', '6.01', '6.1', '6.05'], '6 + (1/(2·6))·0.1 = 6 + 0.00833.'),
      p('ca-29-3', 'Use a linear approximation to estimate ∛27.3.', 'Оцени ∛27,3 через линейное приближение.', 'f(x) = x^{1/3}, a = 27: f(27) = 3, f′(x) = (1/3)x^{−2/3}, f′(27) = 1/27.\nL(27.3) = 3 + (1/27)(0.3) = 3 + 0.0111 = 3.0111.\n(True value ≈ 3.01105.)'),
      p('ca-29-4', 'The side of a cube is measured as 10 cm with a possible error of ±0.05 cm. Estimate the possible error in its volume.', 'Ребро куба 10 см с ошибкой ±0,05 см. Оцени ошибку объёма.', 'V = x³, dV = 3x²·dx = 3·100·0.05 = 15.\nThe volume 1000 cm³ may be off by about ±15 cm³ (1.5%).'),
    ],
  },

  /* ---------------- Chapter 3. Applications of the Derivative ---------------- */
  {
    code: '3.1', page: 151, title: 'Maxima and Minima', ru: 'Максимумы и минимумы',
    notes: [
      f('Теорема о существовании: непрерывная на замкнутом [a, b] функция достигает наибольшего и наименьшего значений.', 'Existence theorem: a function continuous on a closed [a, b] attains a maximum and a minimum.'),
      f('Экстремумы бывают только в критических точках: концы отрезка, стационарные (f′ = 0) и особые (f′ не существует).', 'Extrema occur only at critical points: endpoints, stationary points (f′ = 0) and singular points (f′ does not exist).'),
      f('Алгоритм на [a, b]: найди критические точки, посчитай f в каждой, выбери наибольшее и наименьшее.', 'Recipe on [a, b]: find the critical points, evaluate f at each, pick the largest and smallest.'),
    ],
    questions: [
      c('ca-31-1', 'Critical points of f(x) = x³ − 3x on [−2, 2]:', 'Критические точки на [−2, 2]:', ['−2, −1, 1, 2', '−1, 1', '0', '−2, 2'], 'Endpoints ±2 and f′ = 3x² − 3 = 0 at ±1.'),
      c('ca-31-2', 'The maximum of f(x) = x³ − 3x on [−2, 2] is…', 'Наибольшее значение на [−2, 2]:', ['2', '0', '−2', '4'], 'f(−2) = −2, f(−1) = 2, f(1) = −2, f(2) = 2.'),
      c('ca-31-3', 'f(x) = x^{2/3} has a singular point at…', 'Особая точка f(x) = x^{2/3}:', ['x = 0', 'x = 1', 'none', 'x = −1'], 'f′ = (2/3)x^{−1/3} does not exist at 0.'),
      p('ca-31-4', 'Find the maximum and minimum of f(x) = 2x³ − 3x² − 12x + 1 on [−2, 3].', 'Найди наибольшее и наименьшее значение на [−2, 3].', 'f′ = 6x² − 6x − 12 = 6(x − 2)(x + 1) = 0 ⇒ x = −1, 2.\nf(−2) = −16 − 12 + 24 + 1 = −3; f(−1) = −2 − 3 + 12 + 1 = 8; f(2) = 16 − 12 − 24 + 1 = −19; f(3) = 54 − 27 − 36 + 1 = −8.\nMaximum 8 at x = −1, minimum −19 at x = 2.'),
      p('ca-31-5', 'Find the extreme values of f(x) = x^{2/3} on [−1, 8].', 'Найди экстремальные значения на [−1, 8].', 'f′(x) = (2/3)x^{−1/3} ≠ 0; it does not exist at x = 0 (singular point).\nf(−1) = 1, f(0) = 0, f(8) = 4.\nMaximum 4 at x = 8, minimum 0 at x = 0.'),
    ],
  },
  {
    code: '3.2', page: 155, title: 'Monotonicity and Concavity', ru: 'Монотонность и выпуклость',
    notes: [
      f('f′ > 0 на интервале ⇒ f возрастает; f′ < 0 ⇒ убывает.', 'f′ > 0 on an interval ⇒ f increasing; f′ < 0 ⇒ decreasing.'),
      f('f″ > 0 ⇒ вогнута вверх (∪); f″ < 0 ⇒ вогнута вниз (∩). Точка перегиба — где меняется направление вогнутости (обычно f″ = 0 или не существует, но надо проверить смену знака).', 'f″ > 0 ⇒ concave up (∪); f″ < 0 ⇒ concave down (∩). An inflection point is where concavity changes (usually f″ = 0 or undefined, but check the sign change).'),
    ],
    questions: [
      c('ca-32-1', 'Where is f(x) = x³ − 12x increasing?', 'Где f возрастает?', ['x < −2 or x > 2', '−2 < x < 2', 'x > 0', 'everywhere'], 'f′ = 3(x² − 4) > 0 for |x| > 2.'),
      c('ca-32-2', 'The inflection point of f(x) = x³ − 6x² + 1 is at…', 'Точка перегиба f:', ['x = 2', 'x = 0', 'x = 4', 'there is none'], 'f″ = 6x − 12 changes sign at x = 2.'),
      c('ca-32-3', 'For f(x) = x⁴, at x = 0…', 'У f(x) = x⁴ в нуле…', ['f″ = 0 but there is no inflection point', 'there is an inflection point', 'f is concave down', 'f′ does not exist'], 'f″ = 12x² ≥ 0 on both sides: no change of concavity.'),
      p('ca-32-4', 'For f(x) = x³ − 3x² − 9x + 4, find where f is increasing/decreasing and concave up/down, and the inflection point.', 'Найди интервалы монотонности, выпуклости и точку перегиба.', 'f′ = 3x² − 6x − 9 = 3(x + 1)(x − 3): increasing on (−∞, −1] and [3, ∞), decreasing on [−1, 3].\nf″ = 6x − 6: concave down for x < 1, concave up for x > 1.\nInflection point (1, f(1)) = (1, −7).'),
    ],
  },
  {
    code: '3.3', page: 162, title: 'Local Extrema and Extrema on Open Intervals', ru: 'Локальные экстремумы',
    notes: [
      f('Тест первой производной: f′ меняет знак с + на − в c ⇒ локальный максимум; с − на + ⇒ локальный минимум; не меняет ⇒ экстремума нет.', 'First derivative test: f′ changes from + to − at c ⇒ local maximum; from − to + ⇒ local minimum; no sign change ⇒ no extremum.'),
      f('Тест второй производной: f′(c) = 0 и f″(c) < 0 ⇒ локальный max; f″(c) > 0 ⇒ локальный min; f″(c) = 0 ⇒ тест молчит.', 'Second derivative test: f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 ⇒ the test says nothing.'),
      f('На открытом интервале глобальный экстремум может не существовать — смотри поведение у концов.', 'On an open interval a global extremum may not exist — check the behaviour near the ends.'),
    ],
    questions: [
      c('ca-33-1', 'f(x) = x³ − 3x has a local maximum at…', 'Локальный максимум f(x) = x³ − 3x:', ['x = −1', 'x = 1', 'x = 0', 'none'], 'f″(−1) = −6 < 0.'),
      c('ca-33-2', 'If f′(c) = 0 and f″(c) = 0, then…', 'Если f′(c) = 0 и f″(c) = 0, то…', ['the second derivative test gives no answer', 'c is a minimum', 'c is a maximum', 'c is an inflection point'], 'Examples: x³ (neither), x⁴ (min), −x⁴ (max).'),
      p('ca-33-3', 'Find the local extreme values of f(x) = x⁴ − 4x³.', 'Найди локальные экстремумы.', 'f′ = 4x³ − 12x² = 4x²(x − 3) = 0 ⇒ x = 0, 3.\nSigns of f′: − for x < 0, − for 0 < x < 3, + for x > 3.\nAt 0 no sign change: no extremum. At 3: − to +, local minimum f(3) = 81 − 108 = −27.'),
      p('ca-33-4', 'Find the minimum of f(x) = x + 4/x on (0, ∞).', 'Найди минимум на (0, ∞).', 'f′ = 1 − 4/x² = 0 ⇒ x = 2 (x > 0). f″ = 8/x³ > 0, so a minimum.\nf(2) = 2 + 2 = 4. As x→0⁺ or x→∞, f→∞, so 4 is the global minimum.'),
    ],
  },
  {
    code: '3.4', page: 167, title: 'Practical Problems', ru: 'Прикладные задачи на оптимизацию',
    notes: [
      f('Схема: 1) рисунок, переменные; 2) формула для оптимизируемой величины; 3) условие → выразить всё через одну переменную; 4) область допустимых значений; 5) критические точки и концы.', 'Recipe: 1) sketch, variables; 2) a formula for the quantity to optimise; 3) use the constraint to get one variable; 4) its allowed interval; 5) critical points and endpoints.'),
      f('Классика: коробка из листа с вырезанными углами, забор вдоль реки, банка минимальной площади, ближайшая точка кривой.', 'Classics: an open box from a sheet with cut corners, a fence along a river, the can with least area, the nearest point on a curve.'),
    ],
    questions: [
      c('ca-34-1', 'A rectangle has perimeter 40. Its largest possible area is…', 'Прямоугольник периметра 40. Наибольшая площадь:', ['100', '96', '400', '80'], 'x(20 − x) is largest at x = 10: a square.'),
      p('ca-34-2', 'A box with an open top is made from a 12 × 12 sheet by cutting equal squares of side x from the corners. Which x gives the largest volume?', 'Из листа 12 × 12 вырезают по углам квадраты x и делают открытую коробку. При каком x объём наибольший?', 'V = x(12 − 2x)², 0 ≤ x ≤ 6.\nV′ = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2 or x = 6.\nV(0) = V(6) = 0, V(2) = 2·64 = 128.\nAnswer: x = 2, V = 128.'),
      p('ca-34-3', 'A farmer has 600 m of fence for a rectangular field along a straight river (no fence on the river side). Find the largest area.', 'У фермера 600 м забора, поле прямоугольное вдоль реки (вдоль реки забор не нужен). Найди наибольшую площадь.', 'Let x be the two sides perpendicular to the river, y the side parallel: 2x + y = 600.\nA = x(600 − 2x), 0 ≤ x ≤ 300. A′ = 600 − 4x = 0 ⇒ x = 150, y = 300.\nA = 150·300 = 45 000 m².'),
      p('ca-34-4', 'Find the point on the line y = 2x + 1 closest to the origin.', 'Найди точку прямой y = 2x + 1, ближайшую к началу координат.', 'Minimise D = x² + (2x + 1)² = 5x² + 4x + 1.\nD′ = 10x + 4 = 0 ⇒ x = −2/5, y = 2(−2/5) + 1 = 1/5.\nAnswer: (−2/5, 1/5); the distance is √(1/5) = 1/√5.'),
    ],
  },
  {
    code: '3.5', page: 178, title: 'Graphing Functions Using Calculus', ru: 'Построение графиков',
    notes: [
      f('Порядок: область определения, симметрия, точки пересечения с осями, асимптоты, f′ (монотонность, экстремумы), f″ (выпуклость, перегибы), таблица, эскиз.', 'Order: domain, symmetry, intercepts, asymptotes, f′ (monotonicity, extrema), f″ (concavity, inflections), a table, the sketch.'),
      f('Чётная f(−x) = f(x) — симметрия относительно оси y; нечётная f(−x) = −f(x) — относительно начала координат.', 'Even f(−x) = f(x): symmetric about the y-axis; odd f(−x) = −f(x): symmetric about the origin.'),
    ],
    questions: [
      c('ca-35-1', 'f(x) = x/(x² + 1) is…', 'f(x) = x/(x² + 1) —…', ['odd', 'even', 'neither', 'periodic'], 'f(−x) = −x/(x² + 1) = −f(x).'),
      c('ca-35-2', 'The horizontal asymptote of f(x) = x/(x² + 1):', 'Горизонтальная асимптота:', ['y = 0', 'y = 1', 'x = 0', 'none'], 'Degree of the top < degree of the bottom.'),
      p('ca-35-3', 'Sketch-analyse f(x) = x/(x² + 1): extrema, concavity, asymptotes.', 'Исследуй f(x) = x/(x² + 1): экстремумы, выпуклость, асимптоты.', 'Domain ℝ, odd, intercept (0, 0), horizontal asymptote y = 0, no vertical ones.\nf′ = (1 − x²)/(x² + 1)²: decreasing for |x| > 1, increasing on (−1, 1); local min f(−1) = −1/2, local max f(1) = 1/2.\nf″ = 2x(x² − 3)/(x² + 1)³: inflection points at x = 0, ±√3; concave down on (−∞, −√3) and (0, √3), up on (−√3, 0) and (√3, ∞).'),
    ],
  },
  {
    code: '3.6', page: 185, title: 'The Mean Value Theorem for Derivatives', ru: 'Теорема о среднем (Лагранжа)',
    notes: [
      f('Если f непрерывна на [a, b] и дифференцируема на (a, b), то есть c ∈ (a, b): f′(c) = [f(b) − f(a)]/(b − a).', 'If f is continuous on [a, b] and differentiable on (a, b), there is c in (a, b) with f′(c) = [f(b) − f(a)]/(b − a).'),
      f('Смысл: где-то мгновенная скорость равна средней. Следствие: f′ = g′ на интервале ⇒ f = g + C.', 'Meaning: somewhere the instantaneous rate equals the average rate. Corollary: f′ = g′ on an interval ⇒ f = g + C.'),
    ],
    questions: [
      c('ca-36-1', 'For f(x) = x² on [1, 3], the MVT number c is…', 'Число c из теоремы для x² на [1, 3]:', ['2', '1.5', '√5', '2.5'], 'Average slope (9 − 1)/2 = 4 = 2c.'),
      c('ca-36-2', 'Does the MVT apply to f(x) = |x| on [−1, 2]?', 'Применима ли теорема к |x| на [−1, 2]?', ['No: f is not differentiable at 0', 'Yes', 'No: f is not continuous', 'Yes, with c = 0'], 'The corner at 0 lies inside the interval.'),
      p('ca-36-3', 'Find all c that satisfy the Mean Value Theorem for f(x) = x³ − x on [0, 2].', 'Найди все c из теоремы о среднем для f на [0, 2].', '[f(2) − f(0)]/(2 − 0) = (6 − 0)/2 = 3.\nf′(c) = 3c² − 1 = 3 ⇒ c² = 4/3 ⇒ c = 2/√3 ≈ 1.155 (the negative root is outside (0, 2)).'),
    ],
  },
  {
    code: '3.7', page: 190, title: 'Solving Equations Numerically', ru: 'Численное решение уравнений',
    notes: [
      f('Метод деления пополам: f(a) и f(b) разных знаков — бери середину и оставляй половину, где знак меняется.', 'Bisection: f(a) and f(b) have opposite signs — take the midpoint and keep the half where the sign changes.'),
      f('Метод Ньютона: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). Быстро сходится при хорошем начальном приближении.', 'Newton’s method: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). Fast when the starting guess is good.'),
    ],
    questions: [
      c('ca-37-1', 'Newton’s method for x² − 2 = 0 from x₁ = 1 gives x₂ =', 'Метод Ньютона для x² − 2 = 0 с x₁ = 1 даёт x₂ =', ['1.5', '1.4', '2', '1.25'], '1 − (1 − 2)/(2·1) = 1.5.'),
      p('ca-37-2', 'Use two steps of Newton’s method on x³ − 2x − 5 = 0 starting from x₁ = 2.', 'Сделай два шага метода Ньютона с x₁ = 2.', 'f = x³ − 2x − 5, f′ = 3x² − 2.\nx₂ = 2 − (8 − 4 − 5)/(12 − 2) = 2 + 0.1 = 2.1.\nf(2.1) = 9.261 − 4.2 − 5 = 0.061, f′(2.1) = 13.23 − 2 = 11.23.\nx₃ = 2.1 − 0.061/11.23 ≈ 2.0946.'),
    ],
  },
  {
    code: '3.8', page: 197, title: 'Antiderivatives', ru: 'Первообразные',
    notes: [
      f('F — первообразная f, если F′ = f. Все первообразные: ∫f(x)dx = F(x) + C.', 'F is an antiderivative of f if F′ = f. All of them: ∫f(x)dx = F(x) + C.'),
      f('∫xʳdx = xʳ⁺¹/(r + 1) + C (r ≠ −1); ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C. Интеграл линеен.', '∫xʳdx = xʳ⁺¹/(r + 1) + C (r ≠ −1); ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C. The integral is linear.'),
      f('Обобщённое степенное правило: ∫[g(x)]ʳg′(x)dx = [g(x)]ʳ⁺¹/(r + 1) + C.', 'Generalised power rule: ∫[g(x)]ʳg′(x)dx = [g(x)]ʳ⁺¹/(r + 1) + C.'),
    ],
    questions: [
      c('ca-38-1', '∫(3x² − 4x + 5)dx = ?', 'Найди интеграл.', ['x³ − 2x² + 5x + C', '6x − 4 + C', 'x³ − 4x² + 5x + C', 'x³ − 2x² + C'], 'Power rule term by term.'),
      c('ca-38-2', '∫x^{−1/2}dx = ?', 'Найди интеграл.', ['2√x + C', '−½x^{−3/2} + C', '√x/2 + C', '½√x + C'], 'x^{1/2}/(1/2) = 2√x.'),
      c('ca-38-3', '∫(x² + 1)⁵·2x dx = ?', 'Найди интеграл.', ['(x² + 1)⁶/6 + C', '(x² + 1)⁶ + C', '5(x² + 1)⁴ + C', 'x²(x² + 1)⁵ + C'], 'Generalised power rule with g = x² + 1.'),
      p('ca-38-4', 'Find ∫(x³ + √x − 2/x²)dx.', 'Найди интеграл.', '∫x³dx = x⁴/4; ∫x^{1/2}dx = (2/3)x^{3/2}; ∫−2x⁻²dx = 2x⁻¹.\nAnswer: x⁴/4 + (2/3)x^{3/2} + 2/x + C.'),
      p('ca-38-5', 'Find ∫sin x·cos²x dx (hint: u = cos x).', 'Найди интеграл (подсказка: u = cos x).', 'With g(x) = cos x, g′(x) = −sin x: ∫cos²x·sin x dx = −∫g²g′dx = −g³/3 + C.\nAnswer: −cos³x/3 + C.'),
    ],
  },
  {
    code: '3.9', page: 203, title: 'Introduction to Differential Equations', ru: 'Введение в дифференциальные уравнения',
    notes: [
      f('Разделяемое уравнение dy/dx = g(x)h(y): переносим, интегрируем обе части, находим C из начального условия.', 'A separable equation dy/dx = g(x)h(y): separate, integrate both sides, find C from the initial condition.'),
      f('Движение: a(t) → интегрируем → v(t) (+C₁ из v(0)) → интегрируем → s(t) (+C₂ из s(0)).', 'Motion: integrate a(t) to v(t) (C₁ from v(0)), integrate again to s(t) (C₂ from s(0)).'),
    ],
    questions: [
      c('ca-39-1', 'The solution of dy/dx = 2x with y(0) = 3 is…', 'Решение dy/dx = 2x, y(0) = 3:', ['y = x² + 3', 'y = 2x + 3', 'y = x² − 3', 'y = 3x²'], 'y = x² + C, C = 3.'),
      p('ca-39-2', 'Solve dy/dx = x²/y with y(0) = 2 (y > 0).', 'Реши уравнение с y(0) = 2.', 'y dy = x² dx ⇒ y²/2 = x³/3 + C.\ny(0) = 2 ⇒ 2 = C.\ny² = (2/3)x³ + 4 ⇒ y = √((2/3)x³ + 4).'),
      p('ca-39-3', 'A ball is thrown up from the ground at 64 ft/s (a = −32 ft/s²). When does it reach its highest point, and how high?', 'Мяч бросили вверх с земли со скоростью 64 фута/с (a = −32). Когда он на максимальной высоте и какой?', 'v(t) = −32t + 64, s(t) = −16t² + 64t.\nv = 0 ⇒ t = 2 s.\ns(2) = −64 + 128 = 64 ft.'),
    ],
  },

  /* ---------------- Chapter 4. The Definite Integral ---------------- */
  {
    code: '4.1', page: 215, title: 'Introduction to Area', ru: 'Введение в площадь',
    notes: [
      f('Сигма-обозначения: Σ_{i=1}^{n} i = n(n + 1)/2, Σ i² = n(n + 1)(2n + 1)/6, Σ i³ = [n(n + 1)/2]².', 'Sigma notation: Σ_{i=1}^{n} i = n(n + 1)/2, Σ i² = n(n + 1)(2n + 1)/6, Σ i³ = [n(n + 1)/2]².'),
      f('Площадь под графиком приближают прямоугольниками (вписанными и описанными многоугольниками) и переходят к пределу n→∞.', 'The area under a graph is approximated by rectangles (inscribed and circumscribed polygons), then n→∞.'),
    ],
    questions: [
      c('ca-41-1', 'Σ_{i=1}^{10} i² = ?', 'Найди сумму.', ['385', '55', '100', '3025'], '10·11·21/6 = 385.'),
      c('ca-41-2', 'Σ_{i=1}^{20} (3i − 2) = ?', 'Найди сумму.', ['590', '630', '610', '570'], '3·210 − 40 = 590.'),
      p('ca-41-3', 'Find the area under y = x² on [0, 3] as the limit of circumscribed rectangles (n equal parts).', 'Найди площадь под y = x² на [0, 3] через предел сумм описанных прямоугольников.', 'Δx = 3/n, xᵢ = 3i/n. Sum: Σ (3i/n)²·(3/n) = (27/n³)·Σ i² = (27/n³)·n(n + 1)(2n + 1)/6.\n= (9/2)(1 + 1/n)(2 + 1/n) → (9/2)·2 = 9.\nArea = 9.'),
    ],
  },
  {
    code: '4.2', page: 224, title: 'The Definite Integral', ru: 'Определённый интеграл',
    notes: [
      f('Сумма Римана: Σ f(x̄ᵢ)Δxᵢ. ∫ₐᵇ f(x)dx — её предел при мелкости разбиения → 0. Ограниченная кусочно-непрерывная функция интегрируема.', 'A Riemann sum: Σ f(x̄ᵢ)Δxᵢ. ∫ₐᵇ f(x)dx is its limit as the partition’s norm → 0. A bounded piecewise continuous function is integrable.'),
      f('Интеграл — площадь со знаком: части под осью x вычитаются.', 'The integral is signed area: parts below the x-axis count negative.'),
      f('∫ₐᵃ f = 0, ∫ₐᵇ f = −∫ᵦₐ f, ∫ₐᶜ f = ∫ₐᵇ f + ∫ᵦᶜ f.', '∫ₐᵃ f = 0, ∫ₐᵇ f = −∫ᵦₐ f, ∫ₐᶜ f = ∫ₐᵇ f + ∫ᵦᶜ f.'),
    ],
    questions: [
      c('ca-42-1', '∫₋₂² √(4 − x²) dx = ?', 'Найди интеграл (подумай о фигуре).', ['2π', '4π', 'π', '8'], 'The upper half of a circle of radius 2: π·4/2.'),
      c('ca-42-2', 'If ∫₀³ f = 5 and ∫₀⁷ f = 12, then ∫₃⁷ f =', '∫₃⁷ f =', ['7', '17', '−7', '12'], '12 − 5.'),
      c('ca-42-3', '∫₋₁² x dx as signed area:', 'Найди ∫₋₁² x dx как площадь со знаком:', ['3/2', '5/2', '2', '1/2'], 'Triangle above: 2; below: 1/2; 2 − 1/2.'),
      p('ca-42-4', 'Evaluate ∫₀² (x + 1) dx using the definition (Riemann sums with n equal parts, right endpoints).', 'Вычисли ∫₀² (x + 1)dx по определению (правые концы, n частей).', 'Δx = 2/n, xᵢ = 2i/n, f(xᵢ) = 2i/n + 1.\nΣ (2i/n + 1)(2/n) = (4/n²)·n(n + 1)/2 + 2 = 2(1 + 1/n) + 2 → 4.\nAnswer: 4 (a trapezoid with heights 1 and 3, width 2 ✓).'),
    ],
  },
  {
    code: '4.3', page: 232, title: 'The First Fundamental Theorem of Calculus', ru: 'Первая основная теорема анализа',
    notes: [
      f('Если f непрерывна, то Dₓ ∫ₐˣ f(t)dt = f(x). С цепным правилом: Dₓ ∫ₐ^{g(x)} f(t)dt = f(g(x))·g′(x).', 'If f is continuous, Dₓ ∫ₐˣ f(t)dt = f(x). With the chain rule: Dₓ ∫ₐ^{g(x)} f(t)dt = f(g(x))·g′(x).'),
      f('Сравнение: f ≤ g на [a, b] ⇒ ∫ f ≤ ∫ g. Оценка: m(b − a) ≤ ∫ₐᵇ f ≤ M(b − a).', 'Comparison: f ≤ g on [a, b] ⇒ ∫ f ≤ ∫ g. Bounds: m(b − a) ≤ ∫ₐᵇ f ≤ M(b − a).'),
    ],
    questions: [
      c('ca-43-1', 'Dₓ ∫₁ˣ √(t² + 1) dt = ?', 'Найди производную.', ['√(x² + 1)', '√(x² + 1) − √2', 'x/√(x² + 1)', '0'], 'First Fundamental Theorem.'),
      c('ca-43-2', 'Dₓ ∫₀^{x²} sin t dt = ?', 'Найди производную.', ['2x sin(x²)', 'sin(x²)', 'cos(x²)', '−2x cos(x²)'], 'f(g(x))·g′(x) with g = x².'),
      c('ca-43-3', 'Bounds for ∫₁³ (1/x) dx from m(b − a) ≤ ∫ ≤ M(b − a):', 'Оценка ∫₁³ dx/x:', ['between 2/3 and 2', 'between 0 and 1', 'between 1 and 3', 'exactly 1'], 'On [1, 3]: 1/3 ≤ 1/x ≤ 1, width 2.'),
      p('ca-43-4', 'Find Dₓ ∫ₓ^{3x} t² dt.', 'Найди производную.', 'Split: ∫ₓ^{3x} = ∫₀^{3x} − ∫₀ˣ.\nDₓ = (3x)²·3 − x² = 27x² − x² = 26x².\n(Check: the integral is (27x³ − x³)/3 = 26x³/3, its derivative 26x² ✓.)'),
    ],
  },
  {
    code: '4.4', page: 243, title: 'The Second Fundamental Theorem and Substitution', ru: 'Вторая основная теорема и замена переменной',
    notes: [
      f('Формула Ньютона–Лейбница: ∫ₐᵇ f(x)dx = F(b) − F(a), где F′ = f.', 'Newton–Leibniz: ∫ₐᵇ f(x)dx = F(b) − F(a), where F′ = f.'),
      f('Замена: ∫f(g(x))g′(x)dx = ∫f(u)du, u = g(x). В определённом интеграле меняй и пределы: от g(a) до g(b).', 'Substitution: ∫f(g(x))g′(x)dx = ∫f(u)du with u = g(x). In a definite integral change the limits too: from g(a) to g(b).'),
    ],
    questions: [
      c('ca-44-1', '∫₀² (3x² + 1) dx = ?', 'Вычисли.', ['10', '8', '12', '14'], '[x³ + x]₀² = 8 + 2.'),
      c('ca-44-2', '∫₀^π sin x dx = ?', 'Вычисли.', ['2', '0', '1', '−2'], '[−cos x]₀^π = 1 + 1.'),
      c('ca-44-3', '∫ x cos(x²) dx = ?', 'Найди интеграл.', ['½ sin(x²) + C', 'sin(x²) + C', '2 sin(x²) + C', '−½ sin(x²) + C'], 'u = x², du = 2x dx.'),
      p('ca-44-4', 'Evaluate ∫₀¹ x(x² + 1)³ dx.', 'Вычисли.', 'u = x² + 1, du = 2x dx; x = 0 → u = 1, x = 1 → u = 2.\n∫₁² u³·(du/2) = ½·[u⁴/4]₁² = ½·(16 − 1)/4 = 15/8.'),
      p('ca-44-5', 'Evaluate ∫₀^{π/2} sin²x cos x dx.', 'Вычисли.', 'u = sin x, du = cos x dx; limits 0 → 0, π/2 → 1.\n∫₀¹ u² du = 1/3.'),
    ],
  },
  {
    code: '4.5', page: 253, title: 'Mean Value Theorem for Integrals; Symmetry', ru: 'Теорема о среднем для интегралов; симметрия',
    notes: [
      f('Среднее значение f на [a, b]: f_avg = (1/(b − a))∫ₐᵇ f. Теорема о среднем: если f непрерывна, есть c с f(c) = f_avg.', 'Average value of f on [a, b]: f_avg = (1/(b − a))∫ₐᵇ f. Mean value theorem: if f is continuous, some c has f(c) = f_avg.'),
      f('Симметрия: f чётная ⇒ ∫₋ₐᵃ f = 2∫₀ᵃ f; f нечётная ⇒ ∫₋ₐᵃ f = 0. Периодичность: ∫ по периоду не зависит от сдвига.', 'Symmetry: f even ⇒ ∫₋ₐᵃ f = 2∫₀ᵃ f; f odd ⇒ ∫₋ₐᵃ f = 0. Periodic: the integral over a period does not depend on the shift.'),
    ],
    questions: [
      c('ca-45-1', '∫₋₂² (x³ + 5x) dx = ?', 'Вычисли.', ['0', '16', '20', '8'], 'An odd function on a symmetric interval.'),
      c('ca-45-2', 'The average value of f(x) = x² on [0, 3]:', 'Среднее значение x² на [0, 3]:', ['3', '9', '4.5', '1'], '(1/3)·∫₀³ x² dx = (1/3)·9.'),
      c('ca-45-3', '∫₋π^π x² sin x dx = ?', 'Вычисли.', ['0', '2π', 'π²', '−2π'], 'x² sin x is odd.'),
      p('ca-45-4', 'Find the average value of f(x) = x² on [0, 3] and the number c of the Mean Value Theorem for Integrals.', 'Найди среднее значение и число c.', 'f_avg = (1/3)∫₀³ x² dx = (1/3)·9 = 3.\nc² = 3 ⇒ c = √3 (in [0, 3]).'),
      p('ca-45-5', 'Evaluate ∫₋₁¹ (x⁴ + 3x³ − x) dx using symmetry.', 'Вычисли с помощью симметрии.', '3x³ − x is odd: its integral over [−1, 1] is 0.\nx⁴ is even: 2∫₀¹ x⁴ dx = 2/5.\nAnswer: 2/5.'),
    ],
  },
  {
    code: '4.6', page: 260, title: 'Numerical Integration', ru: 'Численное интегрирование',
    notes: [
      f('Правило трапеций: Tₙ = (h/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)], h = (b − a)/n.', 'Trapezoidal rule: Tₙ = (h/2)[f(x₀) + 2f(x₁) + … + 2f(xₙ₋₁) + f(xₙ)], h = (b − a)/n.'),
      f('Правило Симпсона (n чётное): Sₙ = (h/3)[f₀ + 4f₁ + 2f₂ + 4f₃ + … + 4fₙ₋₁ + fₙ]. Точно для многочленов до 3-й степени.', 'Simpson’s rule (n even): Sₙ = (h/3)[f₀ + 4f₁ + 2f₂ + 4f₃ + … + 4fₙ₋₁ + fₙ]. Exact for polynomials up to degree 3.'),
    ],
    questions: [
      c('ca-46-1', 'The trapezoidal rule with n = 2 for ∫₀² x² dx gives…', 'Правило трапеций, n = 2, для ∫₀² x² dx:', ['3', '8/3', '4', '2'], 'h = 1: (1/2)[0 + 2·1 + 4] = 3.'),
      p('ca-46-2', 'Approximate ∫₁³ (1/x) dx by Simpson’s rule with n = 2.', 'Приближённо вычисли ∫₁³ dx/x по Симпсону, n = 2.', 'h = 1, points 1, 2, 3: f = 1, 1/2, 1/3.\nS₂ = (1/3)[1 + 4·(1/2) + 1/3] = (1/3)(10/3) = 10/9 ≈ 1.111.\n(The exact value is ln 3 ≈ 1.0986.)'),
    ],
  },

  /* ---------------- Chapter 5. Applications of the Integral ---------------- */
  {
    code: '5.1', page: 275, title: 'The Area of a Plane Region', ru: 'Площадь плоской фигуры',
    notes: [
      f('Площадь между кривыми: A = ∫ₐᵇ [f(x) − g(x)]dx, где f — верхняя. Пределы — точки пересечения.', 'Area between curves: A = ∫ₐᵇ [f(x) − g(x)]dx with f on top. The limits are the intersection points.'),
      f('Иногда удобнее «по y»: A = ∫ [правая − левая]dy. Под осью x площадь = −∫f.', 'Sometimes slice along y: A = ∫ [right − left]dy. Below the x-axis the area is −∫f.'),
    ],
    questions: [
      c('ca-51-1', 'Area between y = x and y = x² on [0, 1]:', 'Площадь между y = x и y = x²:', ['1/6', '1/2', '1/3', '1'], '∫₀¹ (x − x²)dx = 1/2 − 1/3.'),
      c('ca-51-2', 'Area between y = x² − 4 and the x-axis:', 'Площадь между y = x² − 4 и осью x:', ['32/3', '16/3', '8', '−32/3'], '−∫₋₂² (x² − 4)dx = 32/3.'),
      p('ca-51-3', 'Find the area of the region between y = 2x − x² and y = −x.', 'Найди площадь между кривыми.', 'Intersection: 2x − x² = −x ⇒ x² − 3x = 0 ⇒ x = 0, 3. On (0, 3) the parabola is on top.\nA = ∫₀³ (3x − x²)dx = [3x²/2 − x³/3]₀³ = 27/2 − 9 = 9/2.'),
    ],
  },
  {
    code: '5.2', page: 281, title: 'Volumes: Slabs, Disks, Washers', ru: 'Объёмы: слои, диски, шайбы',
    notes: [
      f('Объём через площадь сечения: V = ∫ₐᵇ A(x)dx.', 'Volume by cross-sections: V = ∫ₐᵇ A(x)dx.'),
      f('Диски (вращение вокруг оси x): V = π∫ₐᵇ [f(x)]²dx. Шайбы: V = π∫ₐᵇ (R² − r²)dx, R — внешний, r — внутренний радиус.', 'Disks (about the x-axis): V = π∫ₐᵇ [f(x)]²dx. Washers: V = π∫ₐᵇ (R² − r²)dx, outer radius R, inner r.'),
    ],
    questions: [
      c('ca-52-1', 'Rotating y = √x, 0 ≤ x ≤ 4, about the x-axis gives volume…', 'Объём от вращения y = √x, 0 ≤ x ≤ 4, вокруг оси x:', ['8π', '16π', '4π', '32π/3'], 'π∫₀⁴ x dx = 8π.'),
      p('ca-52-2', 'The region between y = x and y = x² is rotated about the x-axis. Find the volume.', 'Область между y = x и y = x² вращают вокруг оси x. Найди объём.', 'Washers on [0, 1]: R = x, r = x².\nV = π∫₀¹ (x² − x⁴)dx = π(1/3 − 1/5) = 2π/15.'),
    ],
  },
  {
    code: '5.3', page: 288, title: 'Volumes of Solids of Revolution: Shells', ru: 'Объёмы тел вращения: оболочки',
    notes: [
      f('Метод оболочек (вращение вокруг оси y): V = 2π∫ₐᵇ x·f(x)dx — радиус x, высота f(x).', 'Shell method (about the y-axis): V = 2π∫ₐᵇ x·f(x)dx — radius x, height f(x).'),
      f('Выбирай метод так, чтобы интеграл был проще: оболочки удобны, когда вращают вокруг оси, параллельной полосам.', 'Choose the method that gives the simpler integral: shells suit rotation about an axis parallel to the strips.'),
    ],
    questions: [
      c('ca-53-1', 'Rotating the region under y = x², 0 ≤ x ≤ 2, about the y-axis (shells):', 'Объём при вращении области под y = x², 0 ≤ x ≤ 2, вокруг оси y:', ['8π', '4π', '16π', '32π/5'], '2π∫₀² x·x² dx = 2π·4.'),
      p('ca-53-2', 'The region between y = 2x − x² and the x-axis is rotated about the y-axis. Find the volume by shells.', 'Область под y = 2x − x² вращают вокруг оси y. Найди объём методом оболочек.', 'V = 2π∫₀² x(2x − x²)dx = 2π[2x³/3 − x⁴/4]₀² = 2π(16/3 − 4) = 8π/3.'),
    ],
  },
  {
    code: '5.4', page: 294, title: 'Length of a Plane Curve', ru: 'Длина плоской кривой',
    notes: [
      f('Длина графика y = f(x) на [a, b]: L = ∫ₐᵇ √(1 + [f′(x)]²)dx. Параметрически: L = ∫ √(x′² + y′²)dt.', 'Length of y = f(x) on [a, b]: L = ∫ₐᵇ √(1 + [f′(x)]²)dx. Parametric: L = ∫ √(x′² + y′²)dt.'),
      f('Площадь поверхности вращения вокруг оси x: S = 2π∫ₐᵇ f(x)√(1 + f′²)dx.', 'Surface of revolution about the x-axis: S = 2π∫ₐᵇ f(x)√(1 + f′²)dx.'),
    ],
    questions: [
      c('ca-54-1', 'The length of y = 2x + 1 on [0, 3]:', 'Длина отрезка y = 2x + 1 на [0, 3]:', ['3√5', '6', '√13', '9'], '∫₀³ √(1 + 4)dx.'),
      p('ca-54-2', 'Find the length of y = (2/3)x^{3/2} on [0, 3].', 'Найди длину кривой на [0, 3].', 'y′ = x^{1/2}, 1 + y′² = 1 + x.\nL = ∫₀³ √(1 + x)dx = [(2/3)(1 + x)^{3/2}]₀³ = (2/3)(8 − 1) = 14/3.'),
    ],
  },
];

export const ALL_CALCULUS = (): MicroQ[] => CALCULUS.flatMap((s) => s.questions);
export const CALCULUS_EXAM_SIZE = 25;
/** The midterm (14 December) is taken to cover chapters 1–3, the final chapters 1–5. */
export const CALC_MIDTERM_CHAPTERS = [1, 2, 3];
