import type { MicroQ } from './micro';
import type { Bi } from './culture';
import { LA_GUIDE } from './linear-easy';
import { SOLVE_1 } from './linear-solve-1';
import { SOLVE_2 } from './linear-solve-2';

/**
 * Linear Algebra final (14 December): David C. Lay, Linear Algebra and Its
 * Applications, as taught on the course slides C4–C21 (sections 1.3–5.2).
 * The slides themselves are not copied here: the notes retell each section,
 * and the problems are the site's own, built on the slides' exercise types
 * with fresh numbers. Every number was checked with a computer algebra system.
 *
 * Each section has an explanation in the simplest words (`guide`, from
 * linear-easy.ts), then a short cheat sheet (`notes`). Every quiz question
 * explains, in both languages, why the right option is right and why the
 * tempting wrong ones are wrong; every problem has a one-line method and a
 * step-by-step solution in both languages (linear-solve-1.ts, linear-solve-2.ts).
 *
 * Math notation inside the strings: [[1 2; 3 4]] is a matrix (rows split by
 * ";"), [[1; 2]] a column vector, |[1 2; 3 4]| a determinant.
 */

export interface LaSection {
  code: string;
  /** The course file the section comes from, and the book page. */
  deck: string;
  page: number;
  title: string;
  ru: string;
  /** The idea in the simplest words, with a small example (linear-easy.ts). */
  guide: Bi[];
  /** Cheat sheet: the rules in short. */
  notes: Bi[];
  questions: MicroQ[];
}

const f = (ru: string, en: string): Bi => ({ ru, en });
const SOLVE: Record<string, Bi> = { ...SOLVE_1, ...SOLVE_2 };
/**
 * Multiple choice, written with the right option at index `a`. The options
 * are then turned by a fixed amount taken from the id, so the right letter
 * varies from question to question but stays the same on every visit.
 */
const c = (id: string, q: string, ru: string, options: string[], a: number, why: Bi): MicroQ => {
  const k = [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) % options.length;
  const turned = [...options.slice(options.length - k), ...options.slice(0, options.length - k)];
  return { id, q, ru, options: turned, answer: (a + k) % options.length, explain: why.en, explainRu: why.ru };
};
/** A problem to solve on paper: the method and the step-by-step solution (linear-solve-*.ts) are shown on reveal. */
const p = (id: string, q: string, ru: string, method: Bi): MicroQ => {
  const sol = SOLVE[id];
  if (!sol) throw new Error(`linear: no worked solution for ${id}`);
  return { id, q, ru, answer: sol.en, answerRu: sol.ru, explain: method.en, explainRu: method.ru };
};

const SECTIONS: Omit<LaSection, 'guide'>[] = [
  {
    code: '1.3', deck: 'C4', page: 24, title: 'Vector Equations', ru: 'Векторные уравнения',
    notes: [
      f('Вектор из ℝⁿ — столбец из n чисел. Сумма и умножение на число — покомпонентно.', 'A vector in ℝⁿ is a column of n numbers. Sums and scalar multiples are taken entry by entry.'),
      f('Линейная комбинация: y = c₁v₁ + … + cₚvₚ с весами c₁…cₚ.', 'A linear combination: y = c₁v₁ + … + cₚvₚ with weights c₁…cₚ.'),
      f('Векторное уравнение x₁a₁ + … + xₙaₙ = b имеет те же решения, что система с расширенной матрицей [a₁ … aₙ b]. Значит, b — линейная комбинация столбцов ⇔ эта система совместна.', 'The vector equation x₁a₁ + … + xₙaₙ = b has the same solutions as the system with augmented matrix [a₁ … aₙ b]. So b is a combination of the columns ⇔ that system is consistent.'),
      f('Span{v₁,…,vₚ} — все линейные комбинации. Span{v} при v ≠ 0 — прямая через 0; Span{u,v} неколлинеарных — плоскость через 0. Нулевой вектор всегда в Span.', 'Span{v₁,…,vₚ} is the set of all linear combinations. Span{v}, v ≠ 0, is a line through 0; Span{u,v} of non-parallel vectors is a plane through 0. The zero vector is always in a span.'),
      f('Типовая задача «при каком h b ∈ Span»: приведи [v₁ v₂ v₃ b] к ступенчатому виду и потребуй, чтобы не было строки [0 … 0 | ≠0].', 'Typical task “for which h is b in the span”: row reduce [v₁ v₂ v₃ b] and require that no row reads [0 … 0 | nonzero].'),
    ],
    questions: [
      c('la-13-1', 'Compute 2u − v for u = [[1; 2]], v = [[3; −1]].', 'Вычисли 2u − v.', ['[[−1; 5]]', '[[5; 3]]', '[[−1; 3]]', '[[1; 5]]'], 0,
        f('Сначала 2u = [[2; 4]]. Потом вычитаем v построчно: 2 − 3 = −1 и 4 − (−1) = 4 + 1 = 5. Ответ [[−1; 5]]. Ловушка [[−1; 3]] — забыли, что минус на минус даёт плюс.',
          'First 2u = [[2; 4]]. Then subtract v row by row: 2 − 3 = −1 and 4 − (−1) = 4 + 1 = 5. Answer [[−1; 5]]. The trap [[−1; 3]] forgets that minus a negative is plus.')),
      c('la-13-2', 'For one nonzero vector v in ℝ³, Span{v} is…', 'Для ненулевого v ∈ ℝ³ Span{v} — это…', ['a line through the origin', 'a plane through the origin', 'all of ℝ³', 'just the vector v'], 0,
        f('Span{v} — это все кратные cv. Меняя c от −∞ до +∞, мы растягиваем v в обе стороны, и при c = 0 попадаем в начало координат. Получается прямая через 0. Для плоскости нужны два непараллельных вектора, для всего ℝ³ — три.',
          'Span{v} is all multiples cv. As c runs over all numbers, v is stretched both ways, and c = 0 gives the origin: a line through 0. A plane needs two non-parallel vectors, all of ℝ³ needs three.')),
      c('la-13-3', 'Is the zero vector in Span{v₁, v₂, v₃}?', 'Лежит ли нулевой вектор в Span{v₁, v₂, v₃}?', ['Always', 'Only if the vectors are dependent', 'Never', 'Only in ℝ²'], 0,
        f('Всегда: возьми все веса равными нулю, 0·v₁ + 0·v₂ + 0·v₃ = 0. Это законная линейная комбинация, поэтому 0 лежит в любом Span. Зависимость тут ни при чём — она про то, можно ли получить 0 с ненулевыми весами.',
          'Always: take all weights 0, 0·v₁ + 0·v₂ + 0·v₃ = 0. That is a legitimate combination, so 0 is in every span. Dependence is a different question: whether 0 can be made with nonzero weights.')),
      c('la-13-4', 'b is a linear combination of a₁, a₂, a₃ exactly when…', 'b — линейная комбинация a₁, a₂, a₃ ровно тогда, когда…', ['[a₁ a₂ a₃ b] is a consistent system', 'b has three entries', 'a₁, a₂, a₃ are independent', 'det[a₁ a₂ a₃] = 0'], 0,
        f('«b — комбинация» значит «есть веса x₁, x₂, x₃ с x₁a₁ + x₂a₂ + x₃a₃ = b». Расписанное по строкам, это система с расширенной матрицей [a₁ a₂ a₃ b]. Веса существуют ⇔ система совместна. Независимость и определитель говорят о другом (единственность, обратимость).',
          '“b is a combination” means “there are weights with x₁a₁ + x₂a₂ + x₃a₃ = b”. Row by row this is the system with augmented matrix [a₁ a₂ a₃ b]. The weights exist ⇔ the system is consistent. Independence and the determinant answer other questions (uniqueness, invertibility).')),
      p('la-13-5', 'Determine if b = [[2; 3; 9]] is a linear combination of the columns of A = [[1 2 −1; 0 1 3; 2 5 1]].', 'Является ли b линейной комбинацией столбцов A?',
        f('Метод: поставь b последним столбцом и приводи [A b] к ступенчатому виду. Строка [0 0 0 | не ноль] = «0 = число» ⇒ не комбинация.', 'Method: put b as the last column and row reduce [A b]. A row [0 0 0 | nonzero] means “0 = number” ⇒ not a combination.')),
      p('la-13-6', 'For what value(s) of h is y = [[2; 1; h]] in Span{v₁, v₂, v₃}, where v₁ = [[1; −1; 2]], v₂ = [[3; −2; 5]], v₃ = [[1; 0; 1]]?', 'При каких h вектор y лежит в Span{v₁, v₂, v₃}?',
        f('Метод: приводи [v₁ v₂ v₃ y], неся h в последнем столбце. Где слева получилась нулевая строка, правая часть обязана быть 0 — это и есть уравнение на h.', 'Method: row reduce [v₁ v₂ v₃ y], carrying h in the last column. Where the left side becomes a zero row, the right side must be 0 — that is the equation for h.')),
    ],
  },
  {
    code: '1.4', deck: 'C5', page: 34, title: 'The Matrix Equation Ax = b', ru: 'Матричное уравнение Ax = b',
    notes: [
      f('Ax — линейная комбинация столбцов A с весами из x: Ax = x₁a₁ + … + xₙaₙ. Определено, только если число столбцов A равно числу элементов x.', 'Ax is the combination of the columns of A with the entries of x as weights: Ax = x₁a₁ + … + xₙaₙ. Defined only if A has as many columns as x has entries.'),
      f('Правило «строка на столбец»: i-й элемент Ax — сумма произведений i-й строки A на x.', 'Row–vector rule: entry i of Ax is the sum of products of row i of A with x.'),
      f('Ax = b, векторное уравнение и система с [A b] — три записи одного и того же.', 'Ax = b, the vector equation and the system with [A b] are three ways to write the same thing.'),
      f('Теорема 4 (A размера m×n): эквивалентно — (a) Ax = b решается для каждого b ∈ ℝᵐ; (b) каждый b — комбинация столбцов; (c) столбцы A порождают ℝᵐ; (d) в каждой строке A есть ведущий элемент. Важно: про матрицу коэффициентов A, не про [A b].', 'Theorem 4 (A is m×n): these are equivalent — (a) Ax = b has a solution for every b in ℝᵐ; (b) every b is a combination of the columns; (c) the columns span ℝᵐ; (d) A has a pivot in every row. Note: about the coefficient matrix A, not [A b].'),
      f('Свойства: A(u + v) = Au + Av, A(cu) = c(Au).', 'Properties: A(u + v) = Au + Av, A(cu) = c(Au).'),
    ],
    questions: [
      c('la-14-1', 'Compute [[1 2; 0 −1; 3 4]] [[2; −1]].', 'Вычисли произведение.', ['[[0; 1; 2]]', '[[4; 1; 10]]', '[[0; −1; 2]]', 'undefined'], 0,
        f('Берём 2 × первый столбец минус 1 × второй: 2·[[1; 0; 3]] − [[2; −1; 4]] = [[2−2; 0+1; 6−4]] = [[0; 1; 2]]. Произведение определено: у A 2 столбца и у x 2 числа. Ловушка [[0; −1; 2]] — ошибка в знаке: 0 − (−1) = +1.',
          'Take 2 × column 1 minus 1 × column 2: 2·[[1; 0; 3]] − [[2; −1; 4]] = [[2−2; 0+1; 6−4]] = [[0; 1; 2]]. The product is defined: A has 2 columns and x has 2 entries. The trap [[0; −1; 2]] is a sign slip: 0 − (−1) = +1.')),
      c('la-14-2', 'A is 2×3 and x is in ℝ². Then Ax is…', 'A размера 2×3, x ∈ ℝ². Тогда Ax…', ['undefined', 'in ℝ²', 'in ℝ³', 'a number'], 0,
        f('Ax — это комбинация столбцов A с весами из x. У A 3 столбца, значит, нужно 3 веса, а в x только 2. Произведение не определено. Правило: число столбцов A = число элементов x.',
          'Ax is a combination of the columns of A with weights from x. A has 3 columns, so 3 weights are needed, but x has only 2. The product is undefined. Rule: columns of A = entries of x.')),
      c('la-14-3', 'Can the columns of a 3×2 matrix span ℝ³?', 'Могут ли столбцы матрицы 3×2 порождать ℝ³?', ['No', 'Yes, always', 'Yes, if they are independent', 'Only if det ≠ 0'], 0,
        f('Чтобы порождать ℝ³, нужен ведущий элемент в каждой из 3 строк. Но ведущих элементов не больше, чем столбцов, а их 2. Значит, нет — даже если столбцы независимы (два независимых вектора дают лишь плоскость). Определитель у 3×2 вообще не определён: он есть только у квадратных.',
          'Spanning ℝ³ needs a pivot in each of the 3 rows. But there are at most as many pivots as columns, which is 2. So no — even if the columns are independent (two independent vectors only give a plane). A 3×2 matrix has no determinant at all: only square ones do.')),
      c('la-14-4', 'The columns of A span ℝᵐ exactly when…', 'Столбцы A порождают ℝᵐ ровно тогда, когда…', ['A has a pivot in every row', 'A has a pivot in every column', '[A b] has a pivot in every row', 'A is square'], 0,
        f('Теорема 4: столбцы порождают ℝᵐ ⇔ Ax = b решается для любого b ⇔ ведущий элемент в каждой СТРОКЕ A. «В каждом столбце» — это другое свойство (независимость столбцов). Смотрят на A, а не на [A b]: у [A b] ведущий в последнем столбце как раз означает несовместность.',
          'Theorem 4: the columns span ℝᵐ ⇔ Ax = b is solvable for every b ⇔ a pivot in every ROW of A. “In every column” is a different property (independent columns). Look at A, not [A b]: a pivot in the last column of [A b] actually means inconsistency.')),
      p('la-14-5', 'Write the augmented matrix for Ax = b and solve it: A = [[1 3 −2; 2 7 −1; −1 −2 4]], b = [[1; 5; 0]].', 'Запиши расширенную матрицу и реши систему.',
        f('Метод: [A b] → ступенчатый вид → обратная подстановка снизу вверх (сначала x₃, потом x₂, потом x₁). В конце подставь ответ в одно уравнение для проверки.', 'Method: [A b] → echelon form → back substitution from the bottom up (x₃, then x₂, then x₁). Finally plug the answer into one equation as a check.')),
      p('la-14-6', 'Let A = [[1 −2; −3 6]], b = [[b₁; b₂]]. Show that Ax = b is not solvable for every b, and describe the b for which it is.', 'Покажи, что Ax = b решается не при всех b, и опиши те b, при которых решается.',
        f('Метод: приводи [A b] с буквами b₁, b₂ справа. Строка A без ведущего элемента ⇒ решается не всегда; условие «правая часть этой строки = 0» описывает подходящие b.', 'Method: row reduce [A b] with letters b₁, b₂ on the right. A row of A with no pivot ⇒ not always solvable; the condition “right side of that row = 0” describes the good b.')),
    ],
  },
  {
    code: '1.5', deck: 'C6', page: 43, title: 'Solution Sets of Linear Systems', ru: 'Множества решений линейных систем',
    notes: [
      f('Однородная система Ax = 0 всегда имеет тривиальное решение x = 0. Нетривиальное есть ⇔ есть хотя бы одна свободная переменная.', 'A homogeneous system Ax = 0 always has the trivial solution x = 0. It has a nontrivial one ⇔ there is at least one free variable.'),
      f('Параметрическая векторная форма: выражаем базисные переменные через свободные и записываем x = s·u + t·v (+ p).', 'Parametric vector form: write the basic variables in terms of the free ones, then x = s·u + t·v (+ p).'),
      f('Если Ax = b совместна и p — одно её решение, то все решения: x = p + vₕ, где vₕ — любое решение Ax = 0. Геометрически — сдвиг множества решений однородной системы на p.', 'If Ax = b is consistent and p is one solution, all solutions are x = p + vₕ, with vₕ any solution of Ax = 0: the homogeneous solution set shifted by p.'),
      f('Алгоритм: [A b] → RREF → выразить базисные переменные → разложить x по свободным.', 'Recipe: [A b] → reduced echelon form → solve for basic variables → split x by the free variables.'),
    ],
    questions: [
      c('la-15-1', 'Ax = 0 has a nontrivial solution exactly when…', 'Ax = 0 имеет нетривиальное решение ровно тогда, когда…', ['the system has at least one free variable', 'A is square', 'A has a pivot in every row', 'b ≠ 0'], 0,
        f('Свободную переменную можно взять ненулевой (например, 1), и тогда получится ненулевое решение. Без свободных переменных все переменные определены однозначно — это только x = 0. Квадратность и «ведущий в каждой строке» на вопрос не отвечают, а b здесь равен 0 по условию.',
          'A free variable can be set to a nonzero value (say 1), giving a nonzero solution. With no free variables every variable is pinned down — only x = 0. Being square or “a pivot in every row” does not decide it, and b is 0 here by definition.')),
      c('la-15-2', 'A homogeneous system of 3 equations in 5 unknowns…', 'Однородная система из 3 уравнений с 5 неизвестными…', ['always has a nontrivial solution', 'never has a nontrivial solution', 'may be inconsistent', 'has exactly one solution'], 0,
        f('Ведущих элементов не больше 3 (по одному на строку), а переменных 5. Значит, минимум 5 − 3 = 2 свободные, и нетривиальное решение есть всегда. Несовместной однородная система быть не может: x = 0 всегда подходит.',
          'There are at most 3 pivots (one per row) but 5 variables, so at least 5 − 3 = 2 are free, and a nontrivial solution always exists. A homogeneous system can never be inconsistent: x = 0 always works.')),
      c('la-15-3', 'The solution set of a consistent Ax = b is…', 'Множество решений совместной Ax = b — это…', ['p + (solutions of Ax = 0)', 'always a single point', 'always a plane through 0', 'the span of the columns of A'], 0,
        f('Теорема 6: если p — одно решение, то все решения x = p + vₕ, где vₕ решает Ax = 0. Это сдвинутое множество решений однородной системы. Точка — только если у Ax = 0 одно решение; через 0 оно проходит, только если b = 0. Span столбцов — это множество правых частей b, а не решений x.',
          'Theorem 6: if p is one solution, all solutions are x = p + vₕ with vₕ solving Ax = 0 — the homogeneous solution set shifted. It is a single point only if Ax = 0 has just one solution, and passes through 0 only if b = 0. The span of the columns is the set of right-hand sides b, not of solutions x.')),
      p('la-15-4', 'Write the solution set of x₁ + 3x₂ − 2x₃ = 0, 2x₁ + 6x₂ − 4x₃ = 0, −x₁ − 3x₂ + 2x₃ = 0 in parametric vector form.', 'Запиши решение однородной системы в параметрической векторной форме.',
        f('Метод: приведи матрицу, вырази x₁ через свободные x₂, x₃, затем «разрежь» столбец x на часть с x₂ и часть с x₃.', 'Method: reduce the matrix, write x₁ in terms of the free x₂, x₃, then “cut” the column x into an x₂ part and an x₃ part.')),
      p('la-15-5', 'Solve and write in parametric vector form: x₁ + 2x₂ − x₃ = 4, 2x₁ + 5x₂ + x₃ = 9, x₁ + 3x₂ + 2x₃ = 5.', 'Реши систему и запиши ответ в параметрической векторной форме.',
        f('Метод: [A b] → приведённый ступенчатый вид; столбец без ведущего (x₃) — свободный. Постоянный вектор p = числа из последнего столбца, вектор при x₃ — из коэффициентов.', 'Method: [A b] → reduced echelon form; the column without a pivot (x₃) is free. The constant vector p comes from the last column, the vector beside x₃ from its coefficients.')),
    ],
  },
  {
    code: '1.7', deck: 'C7', page: 55, title: 'Linear Independence', ru: 'Линейная независимость',
    notes: [
      f('{v₁,…,vₚ} линейно независимы, если x₁v₁ + … + xₚvₚ = 0 имеет только тривиальное решение. Иначе зависимы (есть нетривиальное соотношение).', '{v₁,…,vₚ} is linearly independent if x₁v₁ + … + xₚvₚ = 0 has only the trivial solution; otherwise it is dependent (a nontrivial relation exists).'),
      f('Столбцы A независимы ⇔ Ax = 0 имеет только x = 0 ⇔ ведущий элемент в каждом столбце.', 'The columns of A are independent ⇔ Ax = 0 has only x = 0 ⇔ a pivot in every column.'),
      f('Два вектора зависимы ⇔ один кратен другому (лежат на одной прямой через 0).', 'Two vectors are dependent ⇔ one is a multiple of the other (they lie on one line through 0).'),
      f('Множество из ≥ 2 векторов зависимо ⇔ хотя бы один — комбинация остальных (не обязательно каждый!).', 'A set of two or more vectors is dependent ⇔ at least one is a combination of the others (not necessarily every one!).'),
      f('Автоматически зависимы: если векторов больше, чем элементов в каждом (p > n), или если среди них есть 0.', 'Automatically dependent: more vectors than entries (p > n), or the set contains 0.'),
    ],
    questions: [
      c('la-17-1', 'Four vectors in ℝ³ are…', 'Четыре вектора в ℝ³…', ['always linearly dependent', 'always independent', 'independent if none is zero', 'a basis of ℝ³'], 0,
        f('Поставь их столбцами: матрица 3×4. Ведущих элементов не больше 3 (по одному на строку), а столбцов 4 — один столбец обязательно без ведущего, то есть есть свободная переменная. Значит, зависимы всегда. Базис ℝ³ — ровно 3 вектора.',
          'Put them as columns: a 3×4 matrix. At most 3 pivots (one per row) but 4 columns, so one column has no pivot — a free variable. So they are always dependent. A basis of ℝ³ has exactly 3 vectors.')),
      c('la-17-2', 'A set containing the zero vector is…', 'Множество, содержащее нулевой вектор,…', ['dependent', 'independent', 'independent if it has 2 vectors', 'a basis'], 0,
        f('Дай нулевому вектору вес 1, а остальным — 0: 1·0 + 0·v₂ + … = 0. Это нетривиальная комбинация (не все веса нулевые), дающая 0. Значит, множество зависимо всегда, при любом количестве векторов.',
          'Give the zero vector weight 1 and the others 0: 1·0 + 0·v₂ + … = 0. That is a nontrivial combination (not all weights 0) giving 0. So the set is always dependent, however many vectors it has.')),
      c('la-17-3', 'Are [[2; −4]] and [[−3; 6]] linearly independent?', 'Независимы ли [[2; −4]] и [[−3; 6]]?', ['No, they are multiples', 'Yes', 'Only in ℝ³', 'Cannot tell'], 0,
        f('Сравни отношения: −3/2 = −1,5 и 6/(−4) = −1,5. Одинаковые, значит [[−3; 6]] = −1,5·[[2; −4]] — векторы лежат на одной прямой и зависимы. Для двух векторов достаточно проверить, кратны ли они.',
          'Compare ratios: −3/2 = −1.5 and 6/(−4) = −1.5. They match, so [[−3; 6]] = −1.5·[[2; −4]] — the vectors lie on one line and are dependent. For two vectors it is enough to check whether one is a multiple of the other.')),
      c('la-17-4', 'The columns of A are independent exactly when…', 'Столбцы A независимы ровно тогда, когда…', ['A has a pivot in every column', 'A has a pivot in every row', 'Ax = b is consistent for all b', 'A has more columns than rows'], 0,
        f('Независимость столбцов ⇔ у Ax = 0 только решение x = 0 ⇔ нет свободных переменных ⇔ ведущий в каждом СТОЛБЦЕ. «В каждой строке» и «Ax = b решается для всех b» — это про порождение ℝᵐ (теорема 4). Если столбцов больше, чем строк, они наоборот обязательно зависимы.',
          'Independent columns ⇔ Ax = 0 has only x = 0 ⇔ no free variables ⇔ a pivot in every COLUMN. “In every row” and “Ax = b solvable for all b” are about spanning ℝᵐ (Theorem 4). With more columns than rows, the columns are in fact always dependent.')),
      p('la-17-5', 'For what value(s) of h are v₁ = [[1; −1; 3]], v₂ = [[2; 1; −1]], v₃ = [[4; h; 5]] linearly dependent?', 'При каких h векторы зависимы?',
        f('Метод: 3 вектора в ℝ³ — квадратная матрица, поэтому удобнее всего определитель: зависимы ⇔ det = 0. Получится уравнение на h.', 'Method: 3 vectors in ℝ³ make a square matrix, so the determinant is quickest: dependent ⇔ det = 0. That gives an equation for h.')),
      p('la-17-6', 'Determine if the columns of A = [[1 2 0; −2 1 5; 3 0 −3]] form a linearly independent set.', 'Образуют ли столбцы A независимое множество?',
        f('Метод: приведи A к ступенчатому виду и посмотри, в каждом ли столбце есть ведущий элемент.', 'Method: row reduce A and check whether every column has a pivot.')),
    ],
  },
  {
    code: '2.1', deck: 'C8', page: 92, title: 'Matrix Operations', ru: 'Операции с матрицами',
    notes: [
      f('A + B и cA — поэлементно, только для матриц одного размера.', 'A + B and cA are taken entry by entry, only for matrices of the same size.'),
      f('AB определено, если число столбцов A = числу строк B: (m×n)(n×p) = m×p. Столбцы AB = A·(столбцы B); элемент (AB)ᵢⱼ = строка i A · столбец j B.', 'AB is defined if the columns of A equal the rows of B: (m×n)(n×p) = m×p. Columns of AB = A times columns of B; entry (AB)ᵢⱼ = row i of A · column j of B.'),
      f('Осторожно: обычно AB ≠ BA; из AB = AC не следует B = C; из AB = 0 не следует A = 0 или B = 0.', 'Warnings: usually AB ≠ BA; AB = AC does not give B = C; AB = 0 does not give A = 0 or B = 0.'),
      f('Транспонирование: (Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ, (rA)ᵀ = rAᵀ, (AB)ᵀ = BᵀAᵀ (порядок меняется!). Степень Aᵏ — только для квадратной.', 'Transpose: (Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ, (rA)ᵀ = rAᵀ, (AB)ᵀ = BᵀAᵀ (order reverses!). Powers Aᵏ only for square A.'),
    ],
    questions: [
      c('la-21-1', 'A is 3×4 and B is 4×2. The size of AB is…', 'A — 3×4, B — 4×2. Размер AB —…', ['3×2', '4×4', '2×3', 'undefined'], 0,
        f('(3×4)(4×2): внутренние числа 4 и 4 совпадают, значит произведение определено; внешние 3 и 2 дают размер 3×2. Строк столько, сколько у A, столбцов — сколько у B.',
          '(3×4)(4×2): the inner numbers 4 and 4 match, so the product is defined; the outer 3 and 2 give the size 3×2. As many rows as A, as many columns as B.')),
      c('la-21-2', '(AB)ᵀ equals…', '(AB)ᵀ равно…', ['BᵀAᵀ', 'AᵀBᵀ', 'BA', 'AB'], 0,
        f('При транспонировании произведения порядок меняется: (AB)ᵀ = BᵀAᵀ. Проверка размерами: A 2×3, B 3×4 ⇒ (AB)ᵀ — 4×2; BᵀAᵀ = (4×3)(3×2) = 4×2 ✓, а AᵀBᵀ = (3×2)(4×3) вообще не определено.',
          'Transposing a product reverses the order: (AB)ᵀ = BᵀAᵀ. Size check: A 2×3, B 3×4 ⇒ (AB)ᵀ is 4×2; BᵀAᵀ = (4×3)(3×2) = 4×2 ✓, while AᵀBᵀ = (3×2)(4×3) is not even defined.')),
      c('la-21-3', 'For square matrices A, B, which is always true?', 'Что всегда верно для квадратных A, B?', ['A(BC) = (AB)C', 'AB = BA', 'AB = 0 ⇒ A = 0 or B = 0', '(A + B)² = A² + 2AB + B²'], 0,
        f('Умножение матриц ассоциативно: скобки можно переставлять, A(BC) = (AB)C. А переставлять множители нельзя: AB ≠ BA в общем случае. Поэтому (A + B)² = A² + AB + BA + B² — склеить AB + BA в 2AB нельзя. AB = 0 бывает и при ненулевых A, B (пример в объяснении параграфа).',
          'Matrix multiplication is associative: brackets can move, A(BC) = (AB)C. But factors cannot swap: AB ≠ BA in general. So (A + B)² = A² + AB + BA + B² — AB + BA cannot be merged into 2AB. AB = 0 can happen with nonzero A, B (example in the section explanation).')),
      c('la-21-4', 'Entry (2,1) of [[1 2; 3 −1]] [[2 0; −1 3]] is…', 'Элемент (2,1) произведения равен…', ['7', '0', '−3', '6'], 0,
        f('Элемент (2,1) = строка 2 первой матрицы на столбец 1 второй: [3 −1]·[[2; −1]] = 3·2 + (−1)(−1) = 6 + 1 = 7. Ответ 0 — это элемент (1,1), −3 — элемент (2,2), 6 — элемент (1,2).',
          'Entry (2,1) = row 2 of the first matrix times column 1 of the second: [3 −1]·[[2; −1]] = 3·2 + (−1)(−1) = 6 + 1 = 7. 0 is entry (1,1), −3 is entry (2,2), 6 is entry (1,2).')),
      p('la-21-5', 'Let A = [[1 2; 3 −1]], B = [[2 0 1; −1 3 4]]. Compute AB. Is BA defined?', 'Вычисли AB. Определено ли BA?',
        f('Метод: сначала размеры (внутренние числа совпадают?), потом каждую строку A умножаем на каждый столбец B.', 'Method: sizes first (do the inner numbers match?), then multiply each row of A by each column of B.')),
    ],
  },
  {
    code: '2.2', deck: 'C9', page: 102, title: 'The Inverse of a Matrix', ru: 'Обратная матрица',
    notes: [
      f('A (n×n) обратима, если есть C с CA = I и AC = I; тогда C = A⁻¹.', 'A (n×n) is invertible if some C has CA = I and AC = I; then C = A⁻¹.'),
      f('2×2: A = [[a b; c d]] обратима ⇔ ad − bc ≠ 0, и A⁻¹ = 1/(ad − bc) · [[d −b; −c a]].', '2×2: A = [[a b; c d]] is invertible ⇔ ad − bc ≠ 0, and A⁻¹ = 1/(ad − bc) · [[d −b; −c a]].'),
      f('Если A обратима, Ax = b имеет единственное решение x = A⁻¹b.', 'If A is invertible, Ax = b has the unique solution x = A⁻¹b.'),
      f('(A⁻¹)⁻¹ = A, (AB)⁻¹ = B⁻¹A⁻¹ (порядок меняется), (Aᵀ)⁻¹ = (A⁻¹)ᵀ.', '(A⁻¹)⁻¹ = A, (AB)⁻¹ = B⁻¹A⁻¹ (order reverses), (Aᵀ)⁻¹ = (A⁻¹)ᵀ.'),
      f('Алгоритм: [A I] → строчными операциями → [I A⁻¹]. Если слева не получается I — A необратима. Элементарная матрица = I после одной строчной операции.', 'Algorithm: row reduce [A I] → [I A⁻¹]. If I cannot appear on the left, A is not invertible. An elementary matrix is I after one row operation.'),
    ],
    questions: [
      c('la-22-1', 'The inverse of [[3 4; 5 7]] is…', 'Обратная к [[3 4; 5 7]] —…', ['[[7 −4; −5 3]]', '[[7 4; 5 3]]', '[[−7 4; 5 −3]]', 'it does not exist'], 0,
        f('ad − bc = 3·7 − 4·5 = 1 ≠ 0, значит обратная есть. Рецепт: a и d меняем местами (7 и 3), у b и c меняем знак (−4 и −5), делим на 1. Ответ [[7 −4; −5 3]]. В [[7 4; 5 3]] забыли сменить знаки, в [[−7 4; 5 −3]] сменили знак не тем элементам.',
          'ad − bc = 3·7 − 4·5 = 1 ≠ 0, so the inverse exists. Recipe: swap a and d (7 and 3), negate b and c (−4 and −5), divide by 1. Answer [[7 −4; −5 3]]. [[7 4; 5 3]] forgets the sign change; [[−7 4; 5 −3]] negates the wrong entries.')),
      c('la-22-2', '(AB)⁻¹ equals…', '(AB)⁻¹ равно…', ['B⁻¹A⁻¹', 'A⁻¹B⁻¹', 'BA', '(BA)⁻¹ only if AB = BA'], 0,
        f('Проверим B⁻¹A⁻¹: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = A·I·A⁻¹ = AA⁻¹ = I ✓. С A⁻¹B⁻¹ так не выйдет: в серединке окажется BA⁻¹, и он не сокращается. Чтобы «снять» AB, сначала снимаем то, что надето последним, — B.',
          'Check B⁻¹A⁻¹: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = A·I·A⁻¹ = AA⁻¹ = I ✓. A⁻¹B⁻¹ does not work: BA⁻¹ ends up in the middle and does not cancel. To “undo” AB, first undo what was applied last — B.')),
      c('la-22-3', '[[2 6; 1 3]] is…', '[[2 6; 1 3]] —…', ['not invertible', 'invertible', 'its own inverse', 'the identity'], 0,
        f('ad − bc = 2·3 − 6·1 = 6 − 6 = 0, а делить на 0 нельзя — обратной нет. Видно и без формулы: первая строка = 2 × вторая, строки пропорциональны.',
          'ad − bc = 2·3 − 6·1 = 6 − 6 = 0, and we cannot divide by 0 — no inverse. You can see it without the formula: row 1 = 2 × row 2, the rows are proportional.')),
      p('la-22-4', 'Use the inverse of A = [[3 4; 5 7]] to solve 3x₁ + 4x₂ = 2, 5x₁ + 7x₂ = 1.', 'Реши систему с помощью A⁻¹.',
        f('Метод: найди A⁻¹ по формуле для 2×2 и умножь её на b СЛЕВА: x = A⁻¹b.', 'Method: find A⁻¹ with the 2×2 formula and multiply b by it ON THE LEFT: x = A⁻¹b.')),
      p('la-22-5', 'Find the inverse of A = [[1 0 −2; −3 1 4; 2 −3 4]] by row reducing [A I].', 'Найди A⁻¹, приводя [A I].',
        f('Метод: пиши [A | I], делай нули под диагональю, потом над ней, потом дели строки, чтобы на диагонали были единицы. Что стоит справа — это A⁻¹. Все операции делаются со всей строкой целиком.', 'Method: write [A | I], clear below the diagonal, then above it, then scale rows to get 1s on the diagonal. Whatever is on the right is A⁻¹. Every operation acts on the whole row.')),
    ],
  },
  {
    code: '2.8', deck: 'C10', page: 146, title: 'Subspaces of ℝⁿ', ru: 'Подпространства ℝⁿ',
    notes: [
      f('Подпространство H ⊆ ℝⁿ: (a) 0 ∈ H; (b) u, v ∈ H ⇒ u + v ∈ H; (c) u ∈ H ⇒ cu ∈ H.', 'A subspace H of ℝⁿ: (a) 0 is in H; (b) u, v in H ⇒ u + v in H; (c) u in H ⇒ cu in H.'),
      f('Col A — все комбинации столбцов (подпространство ℝᵐ). b ∈ Col A ⇔ Ax = b совместна.', 'Col A is the set of all combinations of the columns (a subspace of ℝᵐ). b is in Col A ⇔ Ax = b is consistent.'),
      f('Nul A — все решения Ax = 0 (подпространство ℝⁿ). Проверить u ∈ Nul A — просто посчитать Au.', 'Nul A is the set of all solutions of Ax = 0 (a subspace of ℝⁿ). To test u in Nul A just compute Au.'),
      f('Базис подпространства — линейно независимое множество, порождающее его. Базис Col A — ведущие столбцы самой A (не ступенчатой формы!). Базис Nul A — векторы из параметрической формы решения Ax = 0.', 'A basis of a subspace is a linearly independent set that spans it. Basis of Col A: the pivot columns of A itself (not of its echelon form!). Basis of Nul A: the vectors of the parametric form of Ax = 0.'),
      f('Если A (n×n) обратима: Col A = ℝⁿ, Nul A = {0}.', 'If A (n×n) is invertible: Col A = ℝⁿ, Nul A = {0}.'),
    ],
    questions: [
      c('la-28-1', 'For a 3×5 matrix A, Nul A is a subspace of…', 'Для A размера 3×5 Nul A — подпространство…', ['ℝ⁵', 'ℝ³', 'ℝ⁸', 'ℝ²'], 0,
        f('Nul A — это векторы x с Ax = 0. Чтобы Ax было определено, в x должно быть столько чисел, сколько столбцов у A, то есть 5. Значит, Nul A ⊆ ℝ⁵. ℝ³ — ловушка: там живёт Col A (столбцы длины 3).',
          'Nul A is the set of x with Ax = 0. For Ax to be defined, x needs as many entries as A has columns, i.e. 5. So Nul A ⊆ ℝ⁵. ℝ³ is the trap: that is where Col A lives (columns of length 3).')),
      c('la-28-2', 'A basis of Col A is formed by…', 'Базис Col A образуют…', ['the pivot columns of A', 'the pivot columns of its echelon form', 'all columns of A', 'the nonzero rows of the echelon form'], 0,
        f('Ступенчатый вид нужен, чтобы УЗНАТЬ номера ведущих столбцов, но сами векторы берём из исходной A. Строчные операции меняют столбцы (и их Span), зато сохраняют связи между ними. Все столбцы A — не базис, если среди них есть зависимые.',
          'The echelon form tells you WHICH columns are pivot columns, but the vectors themselves come from the original A. Row operations change the columns (and their span) but keep the relations between them. All columns of A are not a basis if some are dependent.')),
      c('la-28-3', 'If A is an invertible n×n matrix, Nul A is…', 'Если A обратима, Nul A —…', ['{0}', 'ℝⁿ', 'a line', 'empty'], 0,
        f('Обратимая A: из Ax = 0 следует x = A⁻¹·0 = 0. Единственное решение — нулевой вектор, Nul A = {0}. Пустым Nul A не бывает никогда: x = 0 всегда решение.',
          'Invertible A: Ax = 0 gives x = A⁻¹·0 = 0. The only solution is the zero vector, Nul A = {0}. Nul A is never empty: x = 0 is always a solution.')),
      c('la-28-4', 'Is a line in ℝ² that does not pass through the origin a subspace?', 'Является ли прямая в ℝ², не проходящая через 0, подпространством?', ['No', 'Yes', 'Only if it is horizontal', 'Only in ℝ³'], 0,
        f('Первое условие подпространства — содержать нулевой вектор. Прямая не через начало координат его не содержит, значит, это не подпространство. (Ещё и сумма двух её точек с неё уходит.)',
          'The first condition for a subspace is to contain the zero vector. A line that misses the origin does not, so it is not a subspace. (Also the sum of two of its points leaves the line.)')),
      p('la-28-5', 'Let A = [[1 −1 2; 3 0 3; −2 4 −6]] and u = [[−1; 1; 1]]. Is u in Nul A?', 'Лежит ли u в Nul A?',
        f('Метод: для Nul A ничего решать не нужно — просто умножь A на u. Получился 0 — лежит.', 'Method: for Nul A nothing needs solving — just multiply A by u. If you get 0, it is in.')),
      p('la-28-6', 'Find bases for Col A and Nul A, where A = [[1 2 0 3; 2 4 1 4; −1 −2 2 −7]].', 'Найди базисы Col A и Nul A.',
        f('Метод: одно приведение даёт оба ответа. Ведущие столбцы → берём их из исходной A (базис Col A). Свободные переменные → параметрическая форма Ax = 0 (базис Nul A).', 'Method: one row reduction gives both answers. Pivot columns → take them from the original A (basis of Col A). Free variables → parametric form of Ax = 0 (basis of Nul A).')),
    ],
  },
  {
    code: '2.9', deck: 'C11', page: 153, title: 'Dimension and Rank', ru: 'Размерность и ранг',
    notes: [
      f('Если B = {b₁,…,bₚ} — базис H и x = c₁b₁ + … + cₚbₚ, то [x]_B = [[c₁; …; cₚ]] — координаты x в базисе B.', 'If B = {b₁,…,bₚ} is a basis of H and x = c₁b₁ + … + cₚbₚ, then [x]_B = [[c₁; …; cₚ]] is the B-coordinate vector of x.'),
      f('Размерность dim H — число векторов в любом базисе. dim{0} = 0.', 'The dimension dim H is the number of vectors in any basis. dim{0} = 0.'),
      f('rank A = dim Col A = число ведущих столбцов. dim Nul A = число свободных переменных.', 'rank A = dim Col A = number of pivot columns. dim Nul A = number of free variables.'),
      f('Теорема о ранге: rank A + dim Nul A = n (число столбцов).', 'Rank Theorem: rank A + dim Nul A = n (the number of columns).'),
      f('Теорема о базисе: в p-мерном H любые p независимых векторов — базис, и любые p векторов, порождающих H, — базис. Для квадратной A: обратима ⇔ столбцы — базис ℝⁿ ⇔ rank A = n ⇔ Nul A = {0}.', 'Basis Theorem: in a p-dimensional H any p independent vectors form a basis, and any p vectors spanning H form a basis. Square A: invertible ⇔ columns are a basis of ℝⁿ ⇔ rank A = n ⇔ Nul A = {0}.'),
    ],
    questions: [
      c('la-29-1', 'A is 5×7 with rank 3. dim Nul A = ?', 'A — 5×7, ранг 3. dim Nul A = ?', ['4', '2', '3', '7'], 0,
        f('Теорема о ранге: rank A + dim Nul A = число СТОЛБЦОВ = 7. Значит, dim Nul A = 7 − 3 = 4. Ответ 2 получается, если по ошибке вычесть из числа строк (5 − 3).',
          'Rank Theorem: rank A + dim Nul A = the number of COLUMNS = 7. So dim Nul A = 7 − 3 = 4. The answer 2 comes from wrongly subtracting from the number of rows (5 − 3).')),
      c('la-29-2', 'rank A equals…', 'rank A равен…', ['the number of pivot columns', 'the number of free variables', 'the number of rows', 'det A'], 0,
        f('rank A = dim Col A, а базис Col A — ведущие столбцы, поэтому ранг = число ведущих столбцов. Число свободных переменных — это dim Nul A. Ранг может быть меньше числа строк, а det есть только у квадратной и ранг не равен ему.',
          'rank A = dim Col A, and a basis of Col A is the pivot columns, so the rank is the number of pivot columns. The number of free variables is dim Nul A. The rank can be less than the number of rows, and det exists only for square matrices and is not the rank.')),
      c('la-29-3', 'B = {[[1; 0]], [[1; 2]]}, [x]_B = [[3; 2]]. Then x = ?', 'Найди x.', ['[[5; 4]]', '[[3; 2]]', '[[4; 5]]', '[[1; 4]]'], 0,
        f('[x]_B = [[3; 2]] значит x = 3·b₁ + 2·b₂ = 3·[[1; 0]] + 2·[[1; 2]] = [[3+2; 0+4]] = [[5; 4]]. Ловушка [[3; 2]] — это сами координаты, а не вектор x.',
          '[x]_B = [[3; 2]] means x = 3·b₁ + 2·b₂ = 3·[[1; 0]] + 2·[[1; 2]] = [[3+2; 0+4]] = [[5; 4]]. The trap [[3; 2]] is the coordinates themselves, not the vector x.')),
      c('la-29-4', 'A 4×4 matrix has dim Nul A = 0. Then A is…', 'У матрицы 4×4 dim Nul A = 0. Тогда A…', ['invertible', 'not invertible', 'zero', 'of rank 0'], 0,
        f('По теореме о ранге rank A = 4 − 0 = 4 = n: ведущий элемент в каждом столбце квадратной матрицы, значит A обратима. Ранг 0 — это наоборот нулевая матрица, у неё dim Nul A = 4.',
          'By the Rank Theorem rank A = 4 − 0 = 4 = n: a pivot in every column of a square matrix, so A is invertible. Rank 0 is the opposite case, the zero matrix, which has dim Nul A = 4.')),
      p('la-29-5', 'B = {b₁, b₂} with b₁ = [[1; 2]], b₂ = [[3; 5]] is a basis of ℝ². Find [x]_B for x = [[4; 7]].', 'Найди координаты x в базисе B.',
        f('Метод: координаты — это веса c₁, c₂ в c₁b₁ + c₂b₂ = x. Это система с матрицей [b₁ b₂ | x].', 'Method: the coordinates are the weights c₁, c₂ in c₁b₁ + c₂b₂ = x. That is the system with matrix [b₁ b₂ | x].')),
      p('la-29-6', 'A is 6×9 and Ax = 0 has 4 free variables. Find rank A and dim Col A. Can Col A = ℝ⁶?', 'Найди rank A и dim Col A. Может ли Col A = ℝ⁶?',
        f('Метод: свободные переменные = dim Nul A; ранг = столбцы − свободные. Col A = ℝ⁶ только при ранге 6.', 'Method: free variables = dim Nul A; rank = columns − free variables. Col A = ℝ⁶ only if the rank is 6.')),
    ],
  },
  {
    code: '3.1', deck: 'C12', page: 164, title: 'Introduction to Determinants', ru: 'Определители',
    notes: [
      f('Определитель есть только у квадратной матрицы. det[[a b; c d]] = ad − bc.', 'Only a square matrix has a determinant. det[[a b; c d]] = ad − bc.'),
      f('Алгебраическое дополнение Cᵢⱼ = (−1)ⁱ⁺ʲ det Aᵢⱼ (Aᵢⱼ — A без строки i и столбца j). Знаки шахматкой: + − + / − + − / + − +.', 'Cofactor Cᵢⱼ = (−1)ⁱ⁺ʲ det Aᵢⱼ (Aᵢⱼ is A without row i and column j). Signs in a checkerboard: + − + / − + − / + − +.'),
      f('Разложение можно делать по любой строке или столбцу: det A = aᵢ₁Cᵢ₁ + … + aᵢₙCᵢₙ. Выгодно брать строку/столбец с нулями.', 'Cofactor expansion works along any row or column: det A = aᵢ₁Cᵢ₁ + … + aᵢₙCᵢₙ. Pick the row or column with the most zeros.'),
      f('Треугольная матрица: det = произведение диагональных элементов.', 'Triangular matrix: det = product of the diagonal entries.'),
    ],
    questions: [
      c('la-31-1', 'det [[3 −2; 4 5]] = ?', 'Вычисли определитель.', ['23', '7', '−23', '15'], 0,
        f('ad − bc = 3·5 − (−2)·4 = 15 − (−8) = 15 + 8 = 23. Ответ 7 — если потерять минус у −2 (15 − 8). 15 — если забыть про побочную диагональ.',
          'ad − bc = 3·5 − (−2)·4 = 15 − (−8) = 15 + 8 = 23. The answer 7 comes from dropping the minus on −2 (15 − 8); 15 from forgetting the second diagonal.')),
      c('la-31-2', 'The sign of the cofactor C₂₃ is…', 'Знак алгебраического дополнения C₂₃ —…', ['−', '+', 'depends on the entry', 'always 0'], 0,
        f('Знак = (−1)ⁱ⁺ʲ = (−1)²⁺³ = (−1)⁵ = −1. В шахматке: строка 2, столбец 3 — это «−». Знак зависит только от места, не от самого элемента.',
          'Sign = (−1)ⁱ⁺ʲ = (−1)²⁺³ = (−1)⁵ = −1. On the checkerboard row 2, column 3 is “−”. The sign depends only on the position, not on the entry.')),
      c('la-31-3', 'det of the upper triangular [[2 7 −1; 0 −3 4; 0 0 5]] = ?', 'Определитель треугольной матрицы = ?', ['−30', '30', '4', '−6'], 0,
        f('Под диагональю нули — матрица треугольная, det = произведение диагонали: 2·(−3)·5 = −30. Числа над диагональю (7, −1, 4) на ответ не влияют. 30 — потерян знак у −3; 4 — диагональ сложили, а не перемножили.',
          'Zeros below the diagonal — the matrix is triangular, det = product of the diagonal: 2·(−3)·5 = −30. The entries above the diagonal (7, −1, 4) do not matter. 30 loses the sign of −3; 4 adds the diagonal instead of multiplying.')),
      p('la-31-4', 'Compute |[2 0 1; 3 −1 4; 1 2 0]| by cofactor expansion.', 'Вычисли определитель разложением.',
        f('Метод: выбери строку с нулём, ставь знаки по шахматке (+ − +), для каждого элемента вычеркни его строку и столбец и посчитай оставшийся 2×2.', 'Method: choose a row with a zero, take the signs from the checkerboard (+ − +), and for each entry delete its row and column and compute the remaining 2×2.')),
      p('la-31-5', 'Compute |[1 4 0 2; 0 2 0 5; 3 −1 2 7; 0 1 0 3]| choosing the best column.', 'Вычисли определитель, выбрав удобный столбец.',
        f('Метод: ищи столбец (или строку) почти из одних нулей — тогда от разложения остаётся одно слагаемое. Повторяй, пока не дойдёшь до 2×2.', 'Method: look for a column (or row) of almost all zeros — then only one term of the expansion survives. Repeat until you reach a 2×2.')),
    ],
  },
  {
    code: '3.2', deck: 'C13', page: 169, title: 'Properties of Determinants', ru: 'Свойства определителей',
    notes: [
      f('Строчные операции: прибавление кратной строки — det не меняется; перестановка двух строк — det меняет знак; умножение строки на k — det умножается на k.', 'Row operations: adding a multiple of a row — det unchanged; swapping two rows — det changes sign; scaling a row by k — det is multiplied by k.'),
      f('Метод: привести к ступенчатому виду, следя за перестановками и множителями; det = (−1)^(число перестановок) × произведение диагонали.', 'Method: reduce to echelon form, tracking swaps and scalings; det = (−1)^(number of swaps) × product of the diagonal.'),
      f('A обратима ⇔ det A ≠ 0. Столбцы квадратной A независимы ⇔ det A ≠ 0.', 'A is invertible ⇔ det A ≠ 0. The columns of a square A are independent ⇔ det A ≠ 0.'),
      f('det Aᵀ = det A; det(AB) = det A · det B; det(A⁻¹) = 1/det A; det(kA) = kⁿ det A для n×n. Но det(A + B) ≠ det A + det B в общем случае.', 'det Aᵀ = det A; det(AB) = det A · det B; det(A⁻¹) = 1/det A; det(kA) = kⁿ det A for n×n. But det(A + B) ≠ det A + det B in general.'),
    ],
    questions: [
      c('la-32-1', 'Swapping two rows of A…', 'Перестановка двух строк A…', ['changes the sign of det A', 'leaves det A unchanged', 'doubles det A', 'makes det A zero'], 0,
        f('Каждая перестановка двух строк умножает det на −1. Не меняет det другая операция — прибавление к строке кратного другой строки. Ноль получается, когда две строки одинаковые, а не когда их переставили.',
          'Each swap of two rows multiplies det by −1. The operation that leaves det unchanged is a different one — adding a multiple of one row to another. det becomes 0 when two rows are equal, not when they are swapped.')),
      c('la-32-2', 'A is 3×3 with det A = 2. det(3A) = ?', 'A — 3×3, det A = 2. det(3A) = ?', ['54', '6', '18', '8'], 0,
        f('3A — это каждая из 3 строк, умноженная на 3, а каждая строка даёт множитель 3. Итого det(3A) = 3·3·3·det A = 27·2 = 54. Ответ 6 — частая ошибка: умножили на 3 только один раз.',
          '3A multiplies each of the 3 rows by 3, and each row contributes a factor of 3. So det(3A) = 3·3·3·det A = 27·2 = 54. The answer 6 is the common slip of multiplying by 3 only once.')),
      c('la-32-3', 'det A = 4, det B = −2 (both n×n). det(AB⁻¹) = ?', 'det A = 4, det B = −2. det(AB⁻¹) = ?', ['−2', '−8', '2', '1/2'], 0,
        f('det(AB⁻¹) = det A · det(B⁻¹) = det A · (1/det B) = 4 · (1/(−2)) = −2. Ответ −8 — если забыть про обратную и просто перемножить 4·(−2).',
          'det(AB⁻¹) = det A · det(B⁻¹) = det A · (1/det B) = 4 · (1/(−2)) = −2. The answer −8 forgets the inverse and just multiplies 4·(−2).')),
      c('la-32-4', 'If det A = 0, then…', 'Если det A = 0, то…', ['the columns of A are dependent', 'A is invertible', 'Ax = b always has one solution', 'A = 0'], 0,
        f('det A = 0 ⇔ A необратима ⇔ столбцы зависимы. Поэтому «обратима» и «всегда одно решение» — наоборот, неверно. А = 0 не обязательно: у [[1 2; 2 4]] det = 0, но матрица ненулевая.',
          'det A = 0 ⇔ A is not invertible ⇔ the columns are dependent. So “invertible” and “always one solution” are exactly wrong. A = 0 is not required: [[1 2; 2 4]] has det 0 but is not the zero matrix.')),
      p('la-32-5', 'Find |[1 2 3; 2 5 7; −1 1 4]| by row reduction.', 'Найди определитель приведением к ступенчатому виду.',
        f('Метод: делай нули под диагональю только прибавлением кратных строк (det не меняется), потом перемножь диагональ.', 'Method: clear below the diagonal using only “add a multiple of a row” (det unchanged), then multiply the diagonal.')),
      p('la-32-6', 'Use a determinant to decide if [[1; 0; 2]], [[2; 1; 3]], [[1; −1; 3]] are linearly independent.', 'С помощью определителя реши, независимы ли векторы.',
        f('Метод: поставь векторы столбцами квадратной матрицы. det ≠ 0 ⇒ независимы, det = 0 ⇒ зависимы.', 'Method: put the vectors as columns of a square matrix. det ≠ 0 ⇒ independent, det = 0 ⇒ dependent.')),
    ],
  },
  {
    code: '3.3', deck: 'C14', page: 177, title: 'Cramer’s Rule, Volume', ru: 'Правило Крамера, объём',
    notes: [
      f('Правило Крамера (A обратима): xᵢ = det Aᵢ(b) / det A, где Aᵢ(b) — A с i-м столбцом, заменённым на b.', 'Cramer’s rule (A invertible): xᵢ = det Aᵢ(b) / det A, where Aᵢ(b) is A with column i replaced by b.'),
      f('Формула обратной: A⁻¹ = (1/det A) · adj A, adj A — транспонированная матрица алгебраических дополнений.', 'Inverse formula: A⁻¹ = (1/det A) · adj A, where adj A is the transpose of the cofactor matrix.'),
      f('Площадь параллелограмма на столбцах 2×2 матрицы = |det A|; объём параллелепипеда на столбцах 3×3 = |det A|.', 'The area of the parallelogram on the columns of a 2×2 A is |det A|; the volume of the parallelepiped on the columns of a 3×3 A is |det A|.'),
      f('Линейное преобразование x ↦ Ax умножает площади (объёмы) на |det A|.', 'The linear map x ↦ Ax multiplies areas (volumes) by |det A|.'),
    ],
    questions: [
      c('la-33-1', 'Area of the parallelogram with vertices (0,0), (5,2), (6,4), (11,6)?', 'Площадь параллелограмма с вершинами (0,0), (5,2), (6,4), (11,6)?', ['8', '22', '−8', '32'], 0,
        f('Из вершины (0,0) выходят стороны (5,2) и (6,4) — четвёртая вершина (11,6) как раз их сумма. Площадь = |det[[5 6; 2 4]]| = |5·4 − 6·2| = |20 − 12| = 8. Площадь не бывает отрицательной, поэтому −8 неверно.',
          'From the vertex (0,0) the sides are (5,2) and (6,4) — the fourth vertex (11,6) is exactly their sum. Area = |det[[5 6; 2 4]]| = |5·4 − 6·2| = |20 − 12| = 8. An area is never negative, so −8 is wrong.')),
      c('la-33-2', 'In Cramer’s rule, A₂(b) is…', 'В правиле Крамера A₂(b) —…', ['A with column 2 replaced by b', 'A with row 2 replaced by b', 'A without column 2', 'b times column 2'], 0,
        f('Aᵢ(b) — это A, в которой i-й СТОЛБЕЦ заменён на b. Матрица остаётся того же размера, просто вместо коэффициентов при x₂ стоят правые части. Строки не трогаем, столбцы не выкидываем.',
          'Aᵢ(b) is A with COLUMN i replaced by b. The matrix keeps its size; the coefficients of x₂ are simply replaced by the right-hand sides. Rows are not touched and no column is deleted.')),
      c('la-33-3', 'A maps the unit square to a region of area 6 and det A < 0. det A = ?', 'A переводит единичный квадрат в фигуру площади 6, det A < 0. det A = ?', ['−6', '6', '1/6', '−1/6'], 0,
        f('Площадь единичного квадрата 1, после A она стала 1·|det A| = 6, значит |det A| = 6. По условию det A < 0, поэтому det A = −6. Знак минус значит, что A ещё и отражает фигуру.',
          'The unit square has area 1; after A it is 1·|det A| = 6, so |det A| = 6. We are told det A < 0, so det A = −6. The minus sign means A also reflects the figure.')),
      p('la-33-4', 'Use Cramer’s rule to solve 3x₁ − 2x₂ = 6, −5x₁ + 4x₂ = 8.', 'Реши систему по правилу Крамера.',
        f('Метод: сначала det A (если 0 — Крамер не работает). Потом по очереди заменяй столбец 1, столбец 2 на b, считай определители и дели на det A.', 'Method: first det A (if it is 0, Cramer does not apply). Then replace column 1, then column 2, by b, compute those determinants and divide by det A.')),
      p('la-33-5', 'Find adj A and A⁻¹ for A = [[2 1; 5 4]].', 'Найди adj A и A⁻¹.',
        f('Метод: посчитай все алгебраические дополнения (знаки по шахматке), сложи их в матрицу и ТРАНСПОНИРУЙ — это adj A; A⁻¹ = adj A / det A.', 'Method: compute every cofactor (checkerboard signs), put them in a matrix and TRANSPOSE it — that is adj A; A⁻¹ = adj A / det A.')),
    ],
  },
  {
    code: '4.1', deck: 'C15', page: 190, title: 'Vector Spaces and Subspaces', ru: 'Векторные пространства и подпространства',
    notes: [
      f('Векторное пространство V — множество с операциями + и умножением на число, для которых выполнены 10 аксиом (замкнутость, коммутативность, ассоциативность, 0, противоположный, дистрибутивность, 1·u = u).', 'A vector space V is a set with + and scalar multiplication satisfying 10 axioms (closure, commutativity, associativity, a zero, negatives, distributivity, 1·u = u).'),
      f('Примеры: ℝⁿ; Pₙ — многочлены степени ≤ n; функции на ℝ; матрицы m×n.', 'Examples: ℝⁿ; Pₙ — polynomials of degree ≤ n; functions on ℝ; m×n matrices.'),
      f('Подпространство H ⊆ V: содержит 0, замкнуто по сложению и по умножению на число.', 'A subspace H of V contains 0 and is closed under addition and scalar multiplication.'),
      f('Теорема 1: Span{v₁,…,vₚ} — всегда подпространство. Удобный приём: показать, что H = Span{…}, — и всё доказано.', 'Theorem 1: Span{v₁,…,vₚ} is always a subspace. Handy trick: show that H = Span{…} and you are done.'),
    ],
    questions: [
      c('la-41-1', 'Is H = {(a, b, 1) : a, b real} a subspace of ℝ³?', 'Является ли H подпространством ℝ³?', ['No: it does not contain 0', 'Yes', 'Yes, it is a plane', 'Only if a = b'], 0,
        f('Третья координата у всех векторов H равна 1, поэтому (0, 0, 0) в H не лежит. Без нуля подпространства не бывает. Это действительно плоскость, но она не проходит через начало координат (z = 1).',
          'Every vector in H has third entry 1, so (0, 0, 0) is not in H. No zero — no subspace. It is indeed a plane, but it misses the origin (z = 1).')),
      c('la-41-2', 'Which set is a subspace of P₂?', 'Какое множество — подпространство P₂?', ['polynomials with p(0) = 0', 'polynomials with p(0) = 1', 'polynomials of degree exactly 2', 'polynomials with positive coefficients'], 0,
        f('p(0) = 0: нулевой многочлен подходит; если p(0) = 0 и q(0) = 0, то (p + q)(0) = 0 и (cp)(0) = 0 — все условия выполнены. p(0) = 1 — нуля нет. «Степень ровно 2» — t² + (−t²) = 0 выходит из множества. «Положительные коэффициенты» — умножение на −1 выводит.',
          'p(0) = 0: the zero polynomial fits; if p(0) = 0 and q(0) = 0 then (p + q)(0) = 0 and (cp)(0) = 0 — all conditions hold. p(0) = 1 — no zero. “Degree exactly 2” — t² + (−t²) = 0 leaves the set. “Positive coefficients” — multiplying by −1 leaves it.')),
      c('la-41-3', 'Span{v₁, v₂} in a vector space V is…', 'Span{v₁, v₂} в пространстве V —…', ['always a subspace of V', 'a subspace only if v₁, v₂ are independent', 'never a subspace', 'equal to V'], 0,
        f('Теорема 1: любой Span — подпространство. 0 = 0·v₁ + 0·v₂ в нём есть, сумма двух комбинаций — снова комбинация, кратное комбинации — тоже. Независимость для этого не нужна (она нужна для базиса). Совпадает с V он не всегда.',
          'Theorem 1: every span is a subspace. 0 = 0·v₁ + 0·v₂ is in it, a sum of two combinations is a combination, and so is a multiple. Independence is not needed (that is for a basis). It need not equal V.')),
      p('la-41-4', 'Let H = {(a − 2b, b, 3a) : a, b real}. Show that H is a subspace of ℝ³.', 'Покажи, что H — подпространство ℝ³.',
        f('Метод: разложи общий вектор на «часть с a» и «часть с b» — получится Span двух векторов, а Span всегда подпространство.', 'Method: split the general vector into an “a part” and a “b part” — that gives a span of two vectors, and a span is always a subspace.')),
      p('la-41-5', 'Is W = {(x, y) : xy ≥ 0} (the 1st and 3rd quadrants) a subspace of ℝ²?', 'Является ли W подпространством ℝ²?',
        f('Метод: проверь три условия по очереди; если одно нарушено — приведи конкретный контрпример с числами.', 'Method: check the three conditions in turn; if one fails, give a concrete counterexample with numbers.')),
    ],
  },
  {
    code: '4.2', deck: 'C16', page: 198, title: 'Null Spaces, Column Spaces, Linear Transformations', ru: 'Ядро, пространство столбцов, линейные отображения',
    notes: [
      f('Nul A = {x : Ax = 0} — подпространство ℝⁿ (задано неявно, условием). Col A = Span{столбцов} — подпространство ℝᵐ (задано явно).', 'Nul A = {x : Ax = 0} is a subspace of ℝⁿ (given implicitly, by a condition). Col A = Span{columns} is a subspace of ℝᵐ (given explicitly).'),
      f('Порождающее множество Nul A: решить Ax = 0 и записать в параметрической векторной форме — векторы при свободных переменных.', 'A spanning set for Nul A: solve Ax = 0 in parametric vector form — the vectors attached to the free variables.'),
      f('Col A = ℝᵐ ⇔ Ax = b решается для каждого b. Nul A = {0} ⇔ x ↦ Ax взаимно однозначно.', 'Col A = ℝᵐ ⇔ Ax = b is solvable for every b. Nul A = {0} ⇔ x ↦ Ax is one-to-one.'),
      f('Линейное отображение T: V → W: T(u + v) = T(u) + T(v), T(cu) = cT(u). Ядро — {u : T(u) = 0}, образ — {T(x)}.', 'A linear transformation T: V → W: T(u + v) = T(u) + T(v), T(cu) = cT(u). Kernel — {u : T(u) = 0}, range — {T(x)}.'),
    ],
    questions: [
      c('la-42-1', 'A is 4×6. Col A is a subspace of ℝᵏ for k = ?', 'A — 4×6. Col A — подпространство ℝᵏ при k = ?', ['4', '6', '10', '2'], 0,
        f('Col A состоит из комбинаций столбцов A, а у каждого столбца 4 числа (по числу строк). Значит, Col A ⊆ ℝ⁴. Число 6 — это число столбцов; оно отвечает за Nul A ⊆ ℝ⁶.',
          'Col A consists of combinations of the columns of A, and each column has 4 entries (one per row). So Col A ⊆ ℝ⁴. 6 is the number of columns; it is where Nul A lives (ℝ⁶).')),
      c('la-42-2', 'Nul A = {0} means x ↦ Ax is…', 'Nul A = {0} означает, что x ↦ Ax…', ['one-to-one', 'onto', 'zero', 'not linear'], 0,
        f('Если Au = Av, то A(u − v) = 0, значит u − v ∈ Nul A = {0}, то есть u = v: разные x дают разные Ax — взаимно однозначно. «На» (onto) — это другое условие, про Col A = ℝᵐ. Отображение x ↦ Ax линейно всегда.',
          'If Au = Av then A(u − v) = 0, so u − v is in Nul A = {0}, i.e. u = v: different x give different Ax — one-to-one. “Onto” is a different condition, about Col A = ℝᵐ. The map x ↦ Ax is always linear.')),
      c('la-42-3', 'The kernel of T(x) = Ax is…', 'Ядро отображения T(x) = Ax —…', ['Nul A', 'Col A', 'Row A', 'Aᵀ'], 0,
        f('Ядро — все x, которые T переводит в 0: T(x) = Ax = 0. Это и есть определение Nul A. Col A — это образ T (все значения Ax).',
          'The kernel is every x that T sends to 0: T(x) = Ax = 0. That is exactly the definition of Nul A. Col A is the range of T (all values Ax).')),
      p('la-42-4', 'Find a spanning set for Nul A, A = [[1 −2 0 4; 0 0 1 −3]].', 'Найди порождающее множество Nul A.',
        f('Метод: ведущие переменные выражаем через свободные, x записываем столбцом и раскладываем по свободным переменным.', 'Method: express the basic variables through the free ones, write x as a column and split it by the free variables.')),
      p('la-42-5', 'A = [[1 −1 2; 3 0 3; −2 4 −6]]. Is w = [[1; 3; −2]] in Col A? Is it in Nul A?', 'Лежит ли w в Col A? В Nul A?',
        f('Метод: для Col A посмотри, нельзя ли сразу увидеть w как комбинацию столбцов (иначе реши Ax = w); для Nul A просто посчитай Aw.', 'Method: for Col A see whether w is visibly a combination of the columns (otherwise solve Ax = w); for Nul A just compute Aw.')),
    ],
  },
  {
    code: '4.3', deck: 'C17', page: 208, title: 'Linearly Independent Sets; Bases', ru: 'Независимые множества, базисы',
    notes: [
      f('Базис H — линейно независимое множество, которое порождает H. Стандартный базис ℝⁿ — e₁,…,eₙ; P₂ — {1, t, t²}.', 'A basis of H is a linearly independent set that spans H. Standard basis of ℝⁿ: e₁,…,eₙ; of P₂: {1, t, t²}.'),
      f('Теорема об остове: если vₖ — комбинация остальных, его можно выкинуть, Span не изменится. Из любого конечного порождающего множества можно выбрать базис.', 'Spanning Set Theorem: if vₖ is a combination of the others, drop it — the span is the same. Any finite spanning set contains a basis.'),
      f('Базис Col A — ведущие столбцы A. Строчные операции не меняют линейных соотношений между столбцами.', 'A basis of Col A is the pivot columns of A. Row operations keep the linear relations between columns.'),
      f('Базис — «самое большое независимое» и «самое маленькое порождающее» множество. n векторов в ℝⁿ — базис ⇔ det ≠ 0.', 'A basis is a largest independent set and a smallest spanning set. n vectors in ℝⁿ form a basis ⇔ det ≠ 0.'),
    ],
    questions: [
      c('la-43-1', 'Can 2 vectors be a basis of ℝ³?', 'Могут ли 2 вектора быть базисом ℝ³?', ['No: they cannot span ℝ³', 'Yes, if independent', 'Yes, if orthogonal', 'Only the standard ones'], 0,
        f('Два вектора порождают максимум плоскость, а не всё ℝ³: в матрице 3×2 не больше 2 ведущих на 3 строки. Любой базис ℝ³ состоит ровно из 3 векторов. Независимость или ортогональность тут не помогут.',
          'Two vectors span at most a plane, not all of ℝ³: a 3×2 matrix has at most 2 pivots for 3 rows. Every basis of ℝ³ has exactly 3 vectors. Being independent or orthogonal does not help.')),
      c('la-43-2', 'Are [[1; 0; 2]], [[2; 1; 3]], [[1; −1; 3]] a basis of ℝ³?', 'Образуют ли эти векторы базис ℝ³?', ['No: the determinant is 0', 'Yes', 'Yes, they are nonzero', 'Cannot tell'], 0,
        f('det[[1 2 1; 0 1 −1; 2 3 3]] = 1·(3 + 3) − 2·(0 + 2) + 1·(0 − 2) = 6 − 4 − 2 = 0. Значит, векторы зависимы: третий = 3·первый − второй. Зависимые векторы — не базис. «Ненулевые» недостаточно.',
          'det[[1 2 1; 0 1 −1; 2 3 3]] = 1·(3 + 3) − 2·(0 + 2) + 1·(0 − 2) = 6 − 4 − 2 = 0. So the vectors are dependent: the third = 3·first − second. Dependent vectors are not a basis. “Nonzero” is not enough.')),
      c('la-43-3', 'A standard basis of P₂ is…', 'Стандартный базис P₂ —…', ['{1, t, t²}', '{t, t², t³}', '{1, t}', '{1, 2, 3}'], 0,
        f('P₂ — многочлены a + bt + ct², каждый из них — комбинация 1, t, t² (с весами a, b, c), и эти три независимы. {t, t², t³}: t³ не из P₂, и константу 1 не получить. {1, t} не даёт t². {1, 2, 3} — одни константы, зависимы.',
          'P₂ is the polynomials a + bt + ct²; each is a combination of 1, t, t² (weights a, b, c), and these three are independent. {t, t², t³}: t³ is not in P₂ and the constant 1 cannot be made. {1, t} misses t². {1, 2, 3} are all constants and dependent.')),
      p('la-43-4', 'Find a basis for Col A, A = [[1 −2 3 1; 2 −4 7 4; −1 2 0 5]].', 'Найди базис Col A.',
        f('Метод: приведением найди НОМЕРА ведущих столбцов, а векторы бери из исходной A.', 'Method: row reduce to find WHICH columns are pivot columns, then take those vectors from the original A.')),
      p('la-43-5', 'Do the columns of A = [[1 2 0; −2 1 5; 3 0 −3]] form a basis of ℝ³?', 'Образуют ли столбцы A базис ℝ³?',
        f('Метод: 3 вектора в ℝ³ — считаем определитель. det ≠ 0 ⇒ независимы ⇒ базис (их ровно столько, сколько нужно).', 'Method: 3 vectors in ℝ³ — compute the determinant. det ≠ 0 ⇒ independent ⇒ a basis (there are exactly as many as needed).')),
    ],
  },
  {
    code: '4.4', deck: 'C18', page: 216, title: 'Coordinate Systems', ru: 'Системы координат',
    notes: [
      f('Теорема о единственности: каждый x ∈ V единственным образом записывается как x = c₁b₁ + … + cₙbₙ. Числа cᵢ — координаты [x]_B.', 'Unique Representation Theorem: every x in V is written in exactly one way as x = c₁b₁ + … + cₙbₙ. The cᵢ are the coordinates [x]_B.'),
      f('В ℝⁿ: x = P_B [x]_B, где P_B = [b₁ … bₙ] — матрица перехода; значит [x]_B = P_B⁻¹ x.', 'In ℝⁿ: x = P_B [x]_B with P_B = [b₁ … bₙ] the change-of-coordinates matrix; so [x]_B = P_B⁻¹ x.'),
      f('Отображение x ↦ [x]_B — взаимно однозначное линейное отображение V на ℝⁿ (изоморфизм). Поэтому задачи про многочлены сводятся к векторам коэффициентов.', 'The map x ↦ [x]_B is a one-to-one linear map of V onto ℝⁿ (an isomorphism). So questions about polynomials become questions about coefficient vectors.'),
      f('Пример: в базисе {1, t, t²} многочлен 3 − 2t + t² имеет координаты [[3; −2; 1]].', 'Example: in the basis {1, t, t²}, 3 − 2t + t² has coordinates [[3; −2; 1]].'),
    ],
    questions: [
      c('la-44-1', 'B = {1, t, t²}. [p]_B for p(t) = 5 − t² is…', 'B = {1, t, t²}. Координаты p(t) = 5 − t² —…', ['[[5; 0; −1]]', '[[5; −1; 0]]', '[[−1; 0; 5]]', '[[5; −1]]'], 0,
        f('Запиши p полностью: 5 − t² = 5·1 + 0·t + (−1)·t². Координаты — коэффициенты при 1, t, t² по порядку: [[5; 0; −1]]. Ловушка [[5; −1; 0]] — пропущен 0 при t; [[−1; 0; 5]] — обратный порядок; [[5; −1]] — не хватает третьей координаты.',
          'Write p in full: 5 − t² = 5·1 + 0·t + (−1)·t². The coordinates are the coefficients of 1, t, t² in order: [[5; 0; −1]]. The trap [[5; −1; 0]] skips the 0 for t; [[−1; 0; 5]] reverses the order; [[5; −1]] is missing a coordinate.')),
      c('la-44-2', 'If P_B = [b₁ b₂], then [x]_B = ?', 'Если P_B = [b₁ b₂], то [x]_B = ?', ['P_B⁻¹ x', 'P_B x', 'x P_B', 'P_Bᵀ x'], 0,
        f('P_B переводит координаты в вектор: x = P_B·[x]_B (это просто x = c₁b₁ + c₂b₂). Чтобы получить координаты, умножаем обе части слева на P_B⁻¹: [x]_B = P_B⁻¹x. P_B·x — обратное направление, x·P_B вообще не определено.',
          'P_B turns coordinates into the vector: x = P_B·[x]_B (that is just x = c₁b₁ + c₂b₂). To get the coordinates, multiply both sides on the left by P_B⁻¹: [x]_B = P_B⁻¹x. P_B·x goes the wrong way, and x·P_B is not even defined.')),
      c('la-44-3', 'The coordinate mapping x ↦ [x]_B is…', 'Отображение x ↦ [x]_B —…', ['linear, one-to-one and onto ℝⁿ', 'not linear', 'linear but not one-to-one', 'only defined in ℝⁿ'], 0,
        f('Оно линейно ([u + v]_B = [u]_B + [v]_B), взаимно однозначно (у каждого x единственные координаты) и «на» ℝⁿ (любой набор чисел — координаты какого-то x). Это изоморфизм V → ℝⁿ, и работает для любого V с базисом, не только ℝⁿ.',
          'It is linear ([u + v]_B = [u]_B + [v]_B), one-to-one (each x has unique coordinates) and onto ℝⁿ (any list of numbers is the coordinates of some x). It is an isomorphism V → ℝⁿ, and it works for any V with a basis, not just ℝⁿ.')),
      p('la-44-4', 'B = {b₁, b₂}, b₁ = [[1; 3]], b₂ = [[2; 7]], x = [[4; 13]]. Find [x]_B.', 'Найди [x]_B.',
        f('Метод: P_B = [b₁ b₂], [x]_B = P_B⁻¹x; для 2×2 обратную берём по формуле. В конце обязательно проверка c₁b₁ + c₂b₂ = x.', 'Method: P_B = [b₁ b₂], [x]_B = P_B⁻¹x; for a 2×2 use the inverse formula. Always finish with the check c₁b₁ + c₂b₂ = x.')),
      p('la-44-5', 'B = {1 + t², 1 + t, t + t²} is a basis of P₂. Find the coordinates of p(t) = 4 + t + 3t².', 'Найди координаты p(t) в базисе B.',
        f('Метод: запиши p как комбинацию базисных многочленов с неизвестными весами и приравняй коэффициенты при 1, t, t² — получится система 3×3.', 'Method: write p as a combination of the basis polynomials with unknown weights and match the coefficients of 1, t, t² — that gives a 3×3 system.')),
    ],
  },
  {
    code: '4.5', deck: 'C19', page: 225, title: 'The Dimension of a Vector Space', ru: 'Размерность векторного пространства',
    notes: [
      f('Если у V базис из n векторов, то любое множество из более чем n векторов зависимо, и любой базис V состоит из n векторов. dim V = n.', 'If V has a basis of n vectors, any set of more than n vectors is dependent, and every basis has n vectors. dim V = n.'),
      f('dim ℝⁿ = n, dim Pₙ = n + 1, dim{0} = 0. P (все многочлены) бесконечномерно.', 'dim ℝⁿ = n, dim Pₙ = n + 1, dim{0} = 0. P (all polynomials) is infinite-dimensional.'),
      f('Подпространства ℝ³: 0-мерное — {0}; 1-мерные — прямые через 0; 2-мерные — плоскости через 0; 3-мерное — ℝ³.', 'Subspaces of ℝ³: 0-dimensional — {0}; 1-dimensional — lines through 0; 2-dimensional — planes through 0; 3-dimensional — ℝ³ itself.'),
      f('dim Nul A = число свободных переменных, dim Col A = число ведущих столбцов. Теорема о базисе: в p-мерном V p независимых векторов (или p порождающих) — базис.', 'dim Nul A = number of free variables, dim Col A = number of pivot columns. Basis Theorem: in a p-dimensional V, p independent vectors (or p spanning vectors) form a basis.'),
    ],
    questions: [
      c('la-45-1', 'dim P₃ = ?', 'dim P₃ = ?', ['4', '3', '2', 'infinite'], 0,
        f('P₃ — многочлены степени ≤ 3, базис {1, t, t², t³} — это 4 вектора, значит dim P₃ = 4. Ответ 3 — классическая ловушка: забыли константу 1. Бесконечномерно только P — все многочлены без ограничения степени.',
          'P₃ is the polynomials of degree ≤ 3; the basis {1, t, t², t³} has 4 vectors, so dim P₃ = 4. The answer 3 is the classic trap: forgetting the constant 1. Only P — all polynomials with no degree limit — is infinite-dimensional.')),
      c('la-45-2', 'A 2-dimensional subspace of ℝ³ is…', 'Двумерное подпространство ℝ³ —…', ['a plane through the origin', 'a line through the origin', 'any plane', 'ℝ²'], 0,
        f('Два независимых направления в ℝ³ дают плоскость, и как подпространство она обязана содержать 0. «Любая плоскость» — нет, плоскость не через 0 не подпространство. ℝ² — не подмножество ℝ³ (там векторы из 2 чисел, а не из 3). Прямая — одномерная.',
          'Two independent directions in ℝ³ give a plane, and as a subspace it must contain 0. “Any plane” — no, a plane missing 0 is not a subspace. ℝ² is not a subset of ℝ³ (its vectors have 2 entries, not 3). A line is 1-dimensional.')),
      c('la-45-3', 'Five vectors in a 4-dimensional space V are…', 'Пять векторов в 4-мерном V…', ['linearly dependent', 'a basis', 'independent', 'spanning V'], 0,
        f('В n-мерном пространстве больше n векторов всегда зависимы: 5 > 4. Базисом они быть не могут (базис — ровно 4). А вот порождать V они могут, но не обязаны — поэтому «spanning V» не «всегда».',
          'In an n-dimensional space more than n vectors are always dependent: 5 > 4. They cannot be a basis (a basis has exactly 4). They may span V but need not — so “spanning V” is not guaranteed.')),
      c('la-45-4', 'Echelon form of A has 3 pivots and A has 7 columns. dim Nul A = ?', 'У A 3 ведущих элемента и 7 столбцов. dim Nul A = ?', ['4', '3', '7', '10'], 0,
        f('Столбцы без ведущих — это свободные переменные: 7 − 3 = 4. dim Nul A = число свободных переменных = 4. Число 3 — это ранг (dim Col A).',
          'Columns without pivots are the free variables: 7 − 3 = 4. dim Nul A = number of free variables = 4. The number 3 is the rank (dim Col A).')),
      p('la-45-5', 'Find the dimension of H = {(a − 3b + 6c, 5a + 4d, b − 2c − d, 5d) : a, b, c, d real}.', 'Найди размерность подпространства H.',
        f('Метод: «разрежь» общий вектор на части при a, b, c, d — это порождающие векторы. Выкинь кратные/зависимые и посчитай оставшиеся.', 'Method: “cut” the general vector into its a, b, c, d parts — those are the spanning vectors. Drop multiples / dependent ones and count what remains.')),
    ],
  },
  {
    code: '5.1', deck: 'C20', page: 265, title: 'Eigenvectors and Eigenvalues', ru: 'Собственные векторы и значения',
    notes: [
      f('Собственный вектор: x ≠ 0 с Ax = λx; λ — собственное значение. λ — собственное ⇔ (A − λI)x = 0 имеет нетривиальное решение.', 'An eigenvector is x ≠ 0 with Ax = λx; λ is the eigenvalue. λ is an eigenvalue ⇔ (A − λI)x = 0 has a nontrivial solution.'),
      f('Собственное подпространство для λ — Nul(A − λI) (вместе с 0). Базис — решить (A − λI)x = 0.', 'The eigenspace for λ is Nul(A − λI) (including 0). For a basis, solve (A − λI)x = 0.'),
      f('Проверить, что x — собственный: посчитать Ax и сравнить с x.', 'To test an eigenvector: compute Ax and compare it with x.'),
      f('У треугольной матрицы собственные значения — диагональ. 0 — собственное значение ⇔ A необратима.', 'A triangular matrix has its diagonal entries as eigenvalues. 0 is an eigenvalue ⇔ A is not invertible.'),
      f('Собственные векторы для разных собственных значений линейно независимы.', 'Eigenvectors for distinct eigenvalues are linearly independent.'),
    ],
    questions: [
      c('la-51-1', 'Is [[1; 1]] an eigenvector of [[2 1; 1 2]]? If so, for which λ?', 'Является ли [[1; 1]] собственным вектором? Для какого λ?', ['Yes, λ = 3', 'Yes, λ = 1', 'Yes, λ = 2', 'No'], 0,
        f('Считаем: [[2 1; 1 2]]·[[1; 1]] = [[2+1; 1+2]] = [[3; 3]] = 3·[[1; 1]]. Результат кратен исходному вектору с множителем 3 — значит, собственный, λ = 3. λ = 2 — ловушка: это просто число на диагонали, у этой матрицы она не треугольная.',
          'Compute: [[2 1; 1 2]]·[[1; 1]] = [[2+1; 1+2]] = [[3; 3]] = 3·[[1; 1]]. The result is the original vector times 3 — an eigenvector with λ = 3. λ = 2 is a trap: it is just the diagonal entry, and this matrix is not triangular.')),
      c('la-51-2', 'Eigenvalues of [[4 −1 6; 0 2 5; 0 0 −3]] are…', 'Собственные значения треугольной матрицы —…', ['4, 2, −3', '4, −1, 6', '0', '1, 2, 3'], 0,
        f('Матрица верхнетреугольная, поэтому A − λI тоже треугольная и det(A − λI) = (4 − λ)(2 − λ)(−3 − λ). Корни — числа на диагонали: 4, 2, −3. Ответ 4, −1, 6 — это первая строка, а не диагональ.',
          'The matrix is upper triangular, so A − λI is too and det(A − λI) = (4 − λ)(2 − λ)(−3 − λ). The roots are the diagonal entries: 4, 2, −3. The answer 4, −1, 6 is the first row, not the diagonal.')),
      c('la-51-3', '0 is an eigenvalue of A exactly when…', '0 — собственное значение A ровно тогда, когда…', ['A is not invertible', 'A is invertible', 'A = 0', 'A is triangular'], 0,
        f('λ = 0 означает Ax = 0·x = 0 при ненулевом x — у Ax = 0 есть нетривиальное решение, а это бывает ровно у необратимых матриц (det A = 0). A = 0 не обязательно: у [[1 1; 1 1]] тоже есть λ = 0.',
          'λ = 0 means Ax = 0·x = 0 for some nonzero x — Ax = 0 has a nontrivial solution, which happens exactly for non-invertible matrices (det A = 0). A = 0 is not required: [[1 1; 1 1]] also has λ = 0.')),
      c('la-51-4', 'The eigenspace of A for λ is…', 'Собственное подпространство для λ —…', ['Nul(A − λI)', 'Col(A − λI)', 'Nul A', 'Span{λ}'], 0,
        f('Собственные векторы для λ — это решения Ax = λx, то есть (A − λI)x = 0. Все решения однородной системы — это Nul(A − λI). Nul A — частный случай только при λ = 0. λ — число, а не вектор, Span{λ} не имеет смысла.',
          'Eigenvectors for λ are solutions of Ax = λx, i.e. (A − λI)x = 0. All solutions of a homogeneous system form Nul(A − λI). Nul A is the special case λ = 0 only. λ is a number, not a vector, so Span{λ} makes no sense.')),
      p('la-51-5', 'A = [[4 −2; 1 1]] has eigenvalues 2 and 3. Find a basis of each eigenspace.', 'Найди базис каждого собственного подпространства.',
        f('Метод: для каждого λ вычти λ из диагонали, реши (A − λI)x = 0, свободную переменную возьми равной 1.', 'Method: for each λ subtract λ from the diagonal, solve (A − λI)x = 0, and set the free variable to 1.')),
      p('la-51-6', 'Is λ = 4 an eigenvalue of A = [[3 0 −1; 2 3 1; −3 4 5]]? If so, find one eigenvector.', 'Является ли 4 собственным значением? Если да, найди собственный вектор.',
        f('Метод: составь A − 4I и приведи. Появилась нулевая строка (свободная переменная) ⇒ 4 — собственное значение; решение системы даёт собственный вектор.', 'Method: form A − 4I and row reduce. A zero row (a free variable) ⇒ 4 is an eigenvalue; solving the system gives an eigenvector.')),
    ],
  },
  {
    code: '5.2', deck: 'C21', page: 273, title: 'The Characteristic Equation', ru: 'Характеристическое уравнение',
    notes: [
      f('λ — собственное значение ⇔ det(A − λI) = 0 (характеристическое уравнение). det(A − λI) — характеристический многочлен степени n.', 'λ is an eigenvalue ⇔ det(A − λI) = 0 (the characteristic equation). det(A − λI) is the characteristic polynomial, of degree n.'),
      f('Для 2×2: λ² − (tr A)λ + det A = 0, где tr A = a + d.', 'For 2×2: λ² − (tr A)λ + det A = 0, where tr A = a + d.'),
      f('Алгебраическая кратность λ — кратность корня характеристического многочлена. У треугольной матрицы: (λ − aᵢᵢ) по диагонали.', 'The algebraic multiplicity of λ is its multiplicity as a root. For a triangular matrix the factors are (λ − aᵢᵢ).'),
      f('Подобные матрицы (B = P⁻¹AP) имеют одинаковый характеристический многочлен и собственные значения. Если дискриминант < 0 — вещественных собственных значений нет.', 'Similar matrices (B = P⁻¹AP) have the same characteristic polynomial and eigenvalues. Negative discriminant — no real eigenvalues.'),
    ],
    questions: [
      c('la-52-1', 'The characteristic polynomial of [[5 3; 3 5]] is…', 'Характеристический многочлен [[5 3; 3 5]] —…', ['λ² − 10λ + 16', 'λ² + 10λ + 16', 'λ² − 10λ + 34', 'λ² − 16'], 0,
        f('Шаблон λ² − (след)λ + det: след = 5 + 5 = 10, det = 5·5 − 3·3 = 16. Получаем λ² − 10λ + 16 (корни 2 и 8). +10λ — потерян минус перед следом; 34 — det посчитан как 25 + 9 вместо 25 − 9.',
          'Template λ² − (trace)λ + det: trace = 5 + 5 = 10, det = 5·5 − 3·3 = 16. We get λ² − 10λ + 16 (roots 2 and 8). +10λ loses the minus before the trace; 34 computes det as 25 + 9 instead of 25 − 9.')),
      c('la-52-2', 'Real eigenvalues of [[1 −4; 4 2]]?', 'Вещественные собственные значения [[1 −4; 4 2]]?', ['none', '1 and 2', '−4 and 4', '3 and 18'], 0,
        f('След = 1 + 2 = 3, det = 1·2 − (−4)·4 = 2 + 16 = 18. Уравнение λ² − 3λ + 18 = 0, дискриминант 9 − 4·18 = −63 < 0 — вещественных корней нет. «1 и 2» — просто диагональ, но матрица не треугольная; «3 и 18» — это след и det, а не корни.',
          'Trace = 1 + 2 = 3, det = 1·2 − (−4)·4 = 2 + 16 = 18. The equation λ² − 3λ + 18 = 0 has discriminant 9 − 4·18 = −63 < 0 — no real roots. “1 and 2” is just the diagonal, but the matrix is not triangular; “3 and 18” are the trace and det, not the roots.')),
      c('la-52-3', 'Eigenvalues of [[2 0 0; 1 3 0; 4 −1 2]] with multiplicities?', 'Собственные значения с кратностями?', ['2 (twice), 3', '2, 3, 4', '1, 2, 3', '2 (three times)'], 0,
        f('Над диагональю нули — матрица нижнетреугольная, det(A − λI) = (2 − λ)(3 − λ)(2 − λ) = (λ − 2)²(λ − 3). На диагонали 2, 3, 2: значение 2 встречается дважды (кратность 2), 3 — один раз. Числа 1, 4 стоят под диагональю и на ответ не влияют.',
          'Zeros above the diagonal — the matrix is lower triangular, det(A − λI) = (2 − λ)(3 − λ)(2 − λ) = (λ − 2)²(λ − 3). The diagonal reads 2, 3, 2: eigenvalue 2 appears twice (multiplicity 2), 3 once. The 1 and 4 sit below the diagonal and do not matter.')),
      c('la-52-4', 'If B = P⁻¹AP, then A and B have…', 'Если B = P⁻¹AP, то у A и B…', ['the same eigenvalues', 'the same eigenvectors', 'the same entries', 'nothing in common'], 0,
        f('det(B − λI) = det(P⁻¹(A − λI)P) = det P⁻¹ · det(A − λI) · det P = det(A − λI). Характеристические многочлены совпадают, значит, совпадают и собственные значения. Собственные векторы обычно разные: если Ax = λx, то у B собственный вектор P⁻¹x.',
          'det(B − λI) = det(P⁻¹(A − λI)P) = det P⁻¹ · det(A − λI) · det P = det(A − λI). The characteristic polynomials match, so the eigenvalues match. The eigenvectors usually differ: if Ax = λx, then B has eigenvector P⁻¹x.')),
      p('la-52-5', 'Find the characteristic equation and the eigenvalues of A = [[3 −2; 1 0]].', 'Найди характеристическое уравнение и собственные значения.',
        f('Метод: вычти λ из диагонали, посчитай определитель 2×2 (или сразу шаблон λ² − (след)λ + det) и разложи на множители.', 'Method: subtract λ on the diagonal, compute the 2×2 determinant (or use the template λ² − (trace)λ + det) and factor.')),
      p('la-52-6', 'Find the characteristic polynomial of A = [[2 0 0; 1 3 0; 4 −1 2]] and list the eigenvalues with multiplicities.', 'Найди характеристический многочлен и собственные значения с кратностями.',
        f('Метод: у треугольной матрицы det(A − λI) = произведение (aᵢᵢ − λ) по диагонали. Одинаковые множители дают кратность.', 'Method: for a triangular matrix det(A − λI) = the product of (aᵢᵢ − λ) along the diagonal. Repeated factors give the multiplicity.')),
    ],
  },
];

export const LINEAR: LaSection[] = SECTIONS.map((s) => ({ ...s, guide: LA_GUIDE[s.code] ?? [] }));

export const ALL_LINEAR = (): MicroQ[] => LINEAR.flatMap((s) => s.questions);
export const LINEAR_EXAM_SIZE = 30;
