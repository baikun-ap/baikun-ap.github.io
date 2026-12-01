import type { MicroQ } from './micro';
import type { Bi } from './culture';

/**
 * Linear Algebra final (14 December): David C. Lay, Linear Algebra and Its
 * Applications, as taught on the course slides C4–C21 (sections 1.3–5.2).
 * The slides themselves are not copied here: the notes retell each section,
 * and the problems are the site's own, built on the slides' exercise types
 * with fresh numbers. Every number was checked with a computer algebra system.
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
  notes: Bi[];
  questions: MicroQ[];
}

const f = (ru: string, en: string): Bi => ({ ru, en });
/** Multiple choice: `a` is the index of the right option. */
const c = (id: string, q: string, ru: string, options: string[], a: number, explain: string): MicroQ => ({ id, q, ru, options, answer: a, explain });
/** A problem to solve on paper: the worked solution is shown on reveal. */
const p = (id: string, q: string, ru: string, solution: string): MicroQ => ({ id, q, ru, answer: solution });

export const LINEAR: LaSection[] = [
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
      c('la-13-1', 'Compute 2u − v for u = [[1; 2]], v = [[3; −1]].', 'Вычисли 2u − v.', ['[[−1; 5]]', '[[5; 3]]', '[[−1; 3]]', '[[1; 5]]'], 0, '2u = [[2; 4]], minus v: [[2−3; 4+1]] = [[−1; 5]].'),
      c('la-13-2', 'For one nonzero vector v in ℝ³, Span{v} is…', 'Для ненулевого v ∈ ℝ³ Span{v} — это…', ['a line through the origin', 'a plane through the origin', 'all of ℝ³', 'just the vector v'], 0, 'All multiples cv: a line through 0.'),
      c('la-13-3', 'Is the zero vector in Span{v₁, v₂, v₃}?', 'Лежит ли нулевой вектор в Span{v₁, v₂, v₃}?', ['Always', 'Only if the vectors are dependent', 'Never', 'Only in ℝ²'], 0, 'Take all weights 0: 0·v₁ + 0·v₂ + 0·v₃ = 0.'),
      c('la-13-4', 'b is a linear combination of a₁, a₂, a₃ exactly when…', 'b — линейная комбинация a₁, a₂, a₃ ровно тогда, когда…', ['[a₁ a₂ a₃ b] is a consistent system', 'b has three entries', 'a₁, a₂, a₃ are independent', 'det[a₁ a₂ a₃] = 0'], 0, 'The vector equation and the augmented system have the same solution set.'),
      p('la-13-5', 'Determine if b = [[2; 3; 9]] is a linear combination of the columns of A = [[1 2 −1; 0 1 3; 2 5 1]].', 'Является ли b линейной комбинацией столбцов A?',
        'Row reduce [A b]:\n[[1 2 −1 2; 0 1 3 3; 2 5 1 9]] → R3 − 2R1 → [[1 2 −1 2; 0 1 3 3; 0 1 3 5]] → R3 − R2 → [[1 2 −1 2; 0 1 3 3; 0 0 0 2]].\nThe last row says 0 = 2: the system is inconsistent.\nAnswer: no, b is NOT a linear combination of the columns of A.'),
      p('la-13-6', 'For what value(s) of h is y = [[2; 1; h]] in Span{v₁, v₂, v₃}, where v₁ = [[1; −1; 2]], v₂ = [[3; −2; 5]], v₃ = [[1; 0; 1]]?', 'При каких h вектор y лежит в Span{v₁, v₂, v₃}?',
        'Row reduce [v₁ v₂ v₃ y]:\n[[1 3 1 2; −1 −2 0 1; 2 5 1 h]] → R2 + R1, R3 − 2R1 → [[1 3 1 2; 0 1 1 3; 0 −1 −1 h−4]] → R3 + R2 → [[1 3 1 2; 0 1 1 3; 0 0 0 h−1]].\nConsistent only if h − 1 = 0.\nAnswer: h = 1.'),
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
      c('la-14-1', 'Compute [[1 2; 0 −1; 3 4]] [[2; −1]].', 'Вычисли произведение.', ['[[0; 1; 2]]', '[[4; 1; 10]]', '[[0; −1; 2]]', 'undefined'], 0, '2·[[1; 0; 3]] − 1·[[2; −1; 4]] = [[0; 1; 2]].'),
      c('la-14-2', 'A is 2×3 and x is in ℝ². Then Ax is…', 'A размера 2×3, x ∈ ℝ². Тогда Ax…', ['undefined', 'in ℝ²', 'in ℝ³', 'a number'], 0, 'A has 3 columns but x has 2 entries.'),
      c('la-14-3', 'Can the columns of a 3×2 matrix span ℝ³?', 'Могут ли столбцы матрицы 3×2 порождать ℝ³?', ['No', 'Yes, always', 'Yes, if they are independent', 'Only if det ≠ 0'], 0, 'Two columns give at most 2 pivots, but spanning ℝ³ needs a pivot in each of 3 rows.'),
      c('la-14-4', 'The columns of A span ℝᵐ exactly when…', 'Столбцы A порождают ℝᵐ ровно тогда, когда…', ['A has a pivot in every row', 'A has a pivot in every column', '[A b] has a pivot in every row', 'A is square'], 0, 'Theorem 4 (d).'),
      p('la-14-5', 'Write the augmented matrix for Ax = b and solve it: A = [[1 3 −2; 2 7 −1; −1 −2 4]], b = [[1; 5; 0]].', 'Запиши расширенную матрицу и реши систему.',
        '[A b] = [[1 3 −2 1; 2 7 −1 5; −1 −2 4 0]]\nR2 − 2R1, R3 + R1 → [[1 3 −2 1; 0 1 3 3; 0 1 2 1]]\nR3 − R2 → [[1 3 −2 1; 0 1 3 3; 0 0 −1 −2]] ⇒ x₃ = 2\nx₂ = 3 − 3·2 = −3, x₁ = 1 − 3(−3) + 2·2 = 14.\nAnswer: x = [[14; −3; 2]].'),
      p('la-14-6', 'Let A = [[1 −2; −3 6]], b = [[b₁; b₂]]. Show that Ax = b is not solvable for every b, and describe the b for which it is.', 'Покажи, что Ax = b решается не при всех b, и опиши те b, при которых решается.',
        '[[1 −2 b₁; −3 6 b₂]] → R2 + 3R1 → [[1 −2 b₁; 0 0 b₂+3b₁]].\nThe second row of A has no pivot, so some b fail.\nSolvable ⇔ b₂ + 3b₁ = 0, i.e. b₂ = −3b₁: the line of multiples of [[1; −3]] (the span of the columns of A).'),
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
      c('la-15-1', 'Ax = 0 has a nontrivial solution exactly when…', 'Ax = 0 имеет нетривиальное решение ровно тогда, когда…', ['the system has at least one free variable', 'A is square', 'A has a pivot in every row', 'b ≠ 0'], 0, 'Free variables can be set to nonzero values.'),
      c('la-15-2', 'A homogeneous system of 3 equations in 5 unknowns…', 'Однородная система из 3 уравнений с 5 неизвестными…', ['always has a nontrivial solution', 'never has a nontrivial solution', 'may be inconsistent', 'has exactly one solution'], 0, 'At most 3 pivots among 5 variables, so at least 2 free variables.'),
      c('la-15-3', 'The solution set of a consistent Ax = b is…', 'Множество решений совместной Ax = b — это…', ['p + (solutions of Ax = 0)', 'always a single point', 'always a plane through 0', 'the span of the columns of A'], 0, 'Theorem 6: x = p + vₕ.'),
      p('la-15-4', 'Write the solution set of x₁ + 3x₂ − 2x₃ = 0, 2x₁ + 6x₂ − 4x₃ = 0, −x₁ − 3x₂ + 2x₃ = 0 in parametric vector form.', 'Запиши решение однородной системы в параметрической векторной форме.',
        'The matrix reduces to [[1 3 −2; 0 0 0; 0 0 0]]: one equation x₁ = −3x₂ + 2x₃, with x₂, x₃ free.\nx = [[−3x₂+2x₃; x₂; x₃]] = x₂[[−3; 1; 0]] + x₃[[2; 0; 1]].\nThe solution set is a plane through 0: Span{[[−3; 1; 0]], [[2; 0; 1]]}.'),
      p('la-15-5', 'Solve and write in parametric vector form: x₁ + 2x₂ − x₃ = 4, 2x₁ + 5x₂ + x₃ = 9, x₁ + 3x₂ + 2x₃ = 5.', 'Реши систему и запиши ответ в параметрической векторной форме.',
        '[[1 2 −1 4; 2 5 1 9; 1 3 2 5]] → RREF [[1 0 −7 2; 0 1 3 1; 0 0 0 0]].\nx₁ = 2 + 7x₃, x₂ = 1 − 3x₃, x₃ free.\nx = [[2; 1; 0]] + x₃[[7; −3; 1]]: a line through p = [[2; 1; 0]] parallel to [[7; −3; 1]].'),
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
      c('la-17-1', 'Four vectors in ℝ³ are…', 'Четыре вектора в ℝ³…', ['always linearly dependent', 'always independent', 'independent if none is zero', 'a basis of ℝ³'], 0, 'p = 4 > n = 3.'),
      c('la-17-2', 'A set containing the zero vector is…', 'Множество, содержащее нулевой вектор,…', ['dependent', 'independent', 'independent if it has 2 vectors', 'a basis'], 0, '1·0 = 0 is a nontrivial relation.'),
      c('la-17-3', 'Are [[2; −4]] and [[−3; 6]] linearly independent?', 'Независимы ли [[2; −4]] и [[−3; 6]]?', ['No, they are multiples', 'Yes', 'Only in ℝ³', 'Cannot tell'], 0, '[[−3; 6]] = −1.5·[[2; −4]].'),
      c('la-17-4', 'The columns of A are independent exactly when…', 'Столбцы A независимы ровно тогда, когда…', ['A has a pivot in every column', 'A has a pivot in every row', 'Ax = b is consistent for all b', 'A has more columns than rows'], 0, 'No free variables in Ax = 0.'),
      p('la-17-5', 'For what value(s) of h are v₁ = [[1; −1; 3]], v₂ = [[2; 1; −1]], v₃ = [[4; h; 5]] linearly dependent?', 'При каких h векторы зависимы?',
        'Three vectors in ℝ³ are dependent ⇔ det[v₁ v₂ v₃] = 0.\ndet = 7h + 7 (expand, or row reduce [v₁ v₂ v₃]).\n7h + 7 = 0 ⇒ h = −1.\nAnswer: dependent only for h = −1; for every other h they are independent.'),
      p('la-17-6', 'Determine if the columns of A = [[1 2 0; −2 1 5; 3 0 −3]] form a linearly independent set.', 'Образуют ли столбцы A независимое множество?',
        'Row reduce A: R2 + 2R1, R3 − 3R1 → [[1 2 0; 0 5 5; 0 −6 −3]] → R3 + (6/5)R2 → [[1 2 0; 0 5 5; 0 0 3]].\nA pivot in every column, so Ax = 0 has only the trivial solution.\nAnswer: yes, the columns are linearly independent.'),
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
      c('la-21-1', 'A is 3×4 and B is 4×2. The size of AB is…', 'A — 3×4, B — 4×2. Размер AB —…', ['3×2', '4×4', '2×3', 'undefined'], 0, '(3×4)(4×2) = 3×2.'),
      c('la-21-2', '(AB)ᵀ equals…', '(AB)ᵀ равно…', ['BᵀAᵀ', 'AᵀBᵀ', 'BA', 'AB'], 0, 'The order reverses.'),
      c('la-21-3', 'For square matrices A, B, which is always true?', 'Что всегда верно для квадратных A, B?', ['A(BC) = (AB)C', 'AB = BA', 'AB = 0 ⇒ A = 0 or B = 0', '(A + B)² = A² + 2AB + B²'], 0, 'Multiplication is associative but not commutative, so (A + B)² = A² + AB + BA + B².'),
      c('la-21-4', 'Entry (2,1) of [[1 2; 3 −1]] [[2 0; −1 3]] is…', 'Элемент (2,1) произведения равен…', ['7', '0', '−3', '6'], 0, 'Row 2 · column 1 = 3·2 + (−1)(−1) = 7.'),
      p('la-21-5', 'Let A = [[1 2; 3 −1]], B = [[2 0 1; −1 3 4]]. Compute AB. Is BA defined?', 'Вычисли AB. Определено ли BA?',
        'A is 2×2, B is 2×3, so AB is 2×3.\nRow 1: [1·2 + 2(−1), 1·0 + 2·3, 1·1 + 2·4] = [0, 6, 9]\nRow 2: [3·2 + (−1)(−1), 0 − 3, 3 − 4] = [7, −3, −1]\nAB = [[0 6 9; 7 −3 −1]].\nBA is (2×3)(2×2): 3 ≠ 2, so BA is undefined.'),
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
      c('la-22-1', 'The inverse of [[3 4; 5 7]] is…', 'Обратная к [[3 4; 5 7]] —…', ['[[7 −4; −5 3]]', '[[7 4; 5 3]]', '[[−7 4; 5 −3]]', 'it does not exist'], 0, 'det = 21 − 20 = 1, so A⁻¹ = [[7 −4; −5 3]].'),
      c('la-22-2', '(AB)⁻¹ equals…', '(AB)⁻¹ равно…', ['B⁻¹A⁻¹', 'A⁻¹B⁻¹', 'BA', '(BA)⁻¹ only if AB = BA'], 0, 'Check: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = I.'),
      c('la-22-3', '[[2 6; 1 3]] is…', '[[2 6; 1 3]] —…', ['not invertible', 'invertible', 'its own inverse', 'the identity'], 0, 'ad − bc = 6 − 6 = 0.'),
      p('la-22-4', 'Use the inverse of A = [[3 4; 5 7]] to solve 3x₁ + 4x₂ = 2, 5x₁ + 7x₂ = 1.', 'Реши систему с помощью A⁻¹.',
        'det A = 3·7 − 4·5 = 1, A⁻¹ = [[7 −4; −5 3]].\nx = A⁻¹b = [[7 −4; −5 3]] [[2; 1]] = [[14−4; −10+3]] = [[10; −7]].\nCheck: 3·10 + 4(−7) = 2 ✓, 5·10 + 7(−7) = 1 ✓.'),
      p('la-22-5', 'Find the inverse of A = [[1 0 −2; −3 1 4; 2 −3 4]] by row reducing [A I].', 'Найди A⁻¹, приводя [A I].',
        '[A I] → R2 + 3R1, R3 − 2R1 → [[1 0 −2 1 0 0; 0 1 −2 3 1 0; 0 −3 8 −2 0 1]]\nR3 + 3R2 → [[1 0 −2 1 0 0; 0 1 −2 3 1 0; 0 0 2 7 3 1]]\nR3 ÷ 2 → row 3 = [0 0 1 | 7/2 3/2 1/2]\nR2 + 2R3 → [0 1 0 | 10 4 1], R1 + 2R3 → [1 0 0 | 8 3 1]\nA⁻¹ = [[8 3 1; 10 4 1; 7/2 3/2 1/2]] (det A = 2).'),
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
      c('la-28-1', 'For a 3×5 matrix A, Nul A is a subspace of…', 'Для A размера 3×5 Nul A — подпространство…', ['ℝ⁵', 'ℝ³', 'ℝ⁸', 'ℝ²'], 0, 'x in Ax = 0 has 5 entries; Col A lives in ℝ³.'),
      c('la-28-2', 'A basis of Col A is formed by…', 'Базис Col A образуют…', ['the pivot columns of A', 'the pivot columns of its echelon form', 'all columns of A', 'the nonzero rows of the echelon form'], 0, 'Row operations change the column space, so take the columns of A itself.'),
      c('la-28-3', 'If A is an invertible n×n matrix, Nul A is…', 'Если A обратима, Nul A —…', ['{0}', 'ℝⁿ', 'a line', 'empty'], 0, 'Ax = 0 has only the trivial solution.'),
      c('la-28-4', 'Is a line in ℝ² that does not pass through the origin a subspace?', 'Является ли прямая в ℝ², не проходящая через 0, подпространством?', ['No', 'Yes', 'Only if it is horizontal', 'Only in ℝ³'], 0, 'It does not contain the zero vector.'),
      p('la-28-5', 'Let A = [[1 −1 2; 3 0 3; −2 4 −6]] and u = [[−1; 1; 1]]. Is u in Nul A?', 'Лежит ли u в Nul A?',
        'Compute Au: row 1: −1 − 1 + 2 = 0; row 2: −3 + 0 + 3 = 0; row 3: 2 + 4 − 6 = 0.\nAu = 0, so yes, u is in Nul A.'),
      p('la-28-6', 'Find bases for Col A and Nul A, where A = [[1 2 0 3; 2 4 1 4; −1 −2 2 −7]].', 'Найди базисы Col A и Nul A.',
        'RREF of A: [[1 2 0 3; 0 0 1 −2; 0 0 0 0]]. Pivot columns: 1 and 3.\nCol A: basis {[[1; 2; −1]], [[0; 1; 2]]} (columns 1 and 3 of A).\nNul A: x₁ = −2x₂ − 3x₄, x₃ = 2x₄, x₂ and x₄ free ⇒ basis {[[−2; 1; 0; 0]], [[−3; 0; 2; 1]]}.\ndim Col A = 2, dim Nul A = 2 (2 + 2 = 4 columns).'),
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
      c('la-29-1', 'A is 5×7 with rank 3. dim Nul A = ?', 'A — 5×7, ранг 3. dim Nul A = ?', ['4', '2', '3', '7'], 0, 'Rank Theorem: 3 + dim Nul A = 7.'),
      c('la-29-2', 'rank A equals…', 'rank A равен…', ['the number of pivot columns', 'the number of free variables', 'the number of rows', 'det A'], 0, 'rank A = dim Col A.'),
      c('la-29-3', 'B = {[[1; 0]], [[1; 2]]}, [x]_B = [[3; 2]]. Then x = ?', 'Найди x.', ['[[5; 4]]', '[[3; 2]]', '[[4; 5]]', '[[1; 4]]'], 0, 'x = 3[[1; 0]] + 2[[1; 2]] = [[5; 4]].'),
      c('la-29-4', 'A 4×4 matrix has dim Nul A = 0. Then A is…', 'У матрицы 4×4 dim Nul A = 0. Тогда A…', ['invertible', 'not invertible', 'zero', 'of rank 0'], 0, 'rank = 4 − 0 = 4 = n.'),
      p('la-29-5', 'B = {b₁, b₂} with b₁ = [[1; 2]], b₂ = [[3; 5]] is a basis of ℝ². Find [x]_B for x = [[4; 7]].', 'Найди координаты x в базисе B.',
        'Solve c₁b₁ + c₂b₂ = x: [[1 3 4; 2 5 7]] → R2 − 2R1 → [[1 3 4; 0 −1 −1]] ⇒ c₂ = 1, c₁ = 4 − 3 = 1.\n[x]_B = [[1; 1]]. Check: b₁ + b₂ = [[4; 7]] ✓.'),
      p('la-29-6', 'A is 6×9 and Ax = 0 has 4 free variables. Find rank A and dim Col A. Can Col A = ℝ⁶?', 'Найди rank A и dim Col A. Может ли Col A = ℝ⁶?',
        'dim Nul A = 4 free variables.\nrank A = 9 − 4 = 5 = dim Col A.\nCol A is a 5-dimensional subspace of ℝ⁶, so Col A ≠ ℝ⁶.'),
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
      c('la-31-1', 'det [[3 −2; 4 5]] = ?', 'Вычисли определитель.', ['23', '7', '−23', '15'], 0, '3·5 − (−2)·4 = 15 + 8 = 23.'),
      c('la-31-2', 'The sign of the cofactor C₂₃ is…', 'Знак алгебраического дополнения C₂₃ —…', ['−', '+', 'depends on the entry', 'always 0'], 0, '(−1)²⁺³ = −1.'),
      c('la-31-3', 'det of the upper triangular [[2 7 −1; 0 −3 4; 0 0 5]] = ?', 'Определитель треугольной матрицы = ?', ['−30', '30', '4', '−6'], 0, '2·(−3)·5 = −30.'),
      p('la-31-4', 'Compute |[2 0 1; 3 −1 4; 1 2 0]| by cofactor expansion.', 'Вычисли определитель разложением.',
        'Expand along row 1 (it has a zero):\n2·|[−1 4; 2 0]| − 0 + 1·|[3 −1; 1 2]|\n= 2(0 − 8) + (6 + 1) = −16 + 7 = −9.'),
      p('la-31-5', 'Compute |[1 4 0 2; 0 2 0 5; 3 −1 2 7; 0 1 0 3]| choosing the best column.', 'Вычисли определитель, выбрав удобный столбец.',
        'Column 3 has only one nonzero entry: a₃₃ = 2, sign (−1)³⁺³ = +.\ndet = 2·|[1 4 2; 0 2 5; 0 1 3]| — now expand down column 1:\n= 2·1·|[2 5; 1 3]| = 2·(6 − 5) = 2.'),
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
      c('la-32-1', 'Swapping two rows of A…', 'Перестановка двух строк A…', ['changes the sign of det A', 'leaves det A unchanged', 'doubles det A', 'makes det A zero'], 0, 'Each swap multiplies det by −1.'),
      c('la-32-2', 'A is 3×3 with det A = 2. det(3A) = ?', 'A — 3×3, det A = 2. det(3A) = ?', ['54', '6', '18', '8'], 0, 'det(kA) = k³ det A = 27·2 = 54.'),
      c('la-32-3', 'det A = 4, det B = −2 (both n×n). det(AB⁻¹) = ?', 'det A = 4, det B = −2. det(AB⁻¹) = ?', ['−2', '−8', '2', '1/2'], 0, '4 · (1/(−2)) = −2.'),
      c('la-32-4', 'If det A = 0, then…', 'Если det A = 0, то…', ['the columns of A are dependent', 'A is invertible', 'Ax = b always has one solution', 'A = 0'], 0, 'det A = 0 ⇔ A is not invertible ⇔ columns dependent.'),
      p('la-32-5', 'Find |[1 2 3; 2 5 7; −1 1 4]| by row reduction.', 'Найди определитель приведением к ступенчатому виду.',
        'R2 − 2R1, R3 + R1 (no change to det): [[1 2 3; 0 1 1; 0 3 7]]\nR3 − 3R2: [[1 2 3; 0 1 1; 0 0 4]]\nNo swaps, no scaling: det = 1·1·4 = 4.'),
      p('la-32-6', 'Use a determinant to decide if [[1; 0; 2]], [[2; 1; 3]], [[1; −1; 3]] are linearly independent.', 'С помощью определителя реши, независимы ли векторы.',
        'Put them as columns: A = [[1 2 1; 0 1 −1; 2 3 3]].\ndet A = 1(3 + 3) − 2(0 + 2) + 1(0 − 2) = 6 − 4 − 2 = 0.\ndet = 0 ⇒ the columns are linearly dependent (indeed the third vector is 3v₁ − v₂).'),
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
      c('la-33-1', 'Area of the parallelogram with vertices (0,0), (5,2), (6,4), (11,6)?', 'Площадь параллелограмма с вершинами (0,0), (5,2), (6,4), (11,6)?', ['8', '22', '−8', '32'], 0, 'Sides (5,2) and (6,4): |5·4 − 2·6| = 8.'),
      c('la-33-2', 'In Cramer’s rule, A₂(b) is…', 'В правиле Крамера A₂(b) —…', ['A with column 2 replaced by b', 'A with row 2 replaced by b', 'A without column 2', 'b times column 2'], 0, 'Replace a column, not a row.'),
      c('la-33-3', 'A maps the unit square to a region of area 6 and det A < 0. det A = ?', 'A переводит единичный квадрат в фигуру площади 6, det A < 0. det A = ?', ['−6', '6', '1/6', '−1/6'], 0, 'Area scales by |det A| = 6, and the sign is negative.'),
      p('la-33-4', 'Use Cramer’s rule to solve 3x₁ − 2x₂ = 6, −5x₁ + 4x₂ = 8.', 'Реши систему по правилу Крамера.',
        'det A = |[3 −2; −5 4]| = 12 − 10 = 2.\ndet A₁(b) = |[6 −2; 8 4]| = 24 + 16 = 40 ⇒ x₁ = 40/2 = 20.\ndet A₂(b) = |[3 6; −5 8]| = 24 + 30 = 54 ⇒ x₂ = 54/2 = 27.'),
      p('la-33-5', 'Find adj A and A⁻¹ for A = [[2 1; 5 4]].', 'Найди adj A и A⁻¹.',
        'Cofactors: C₁₁ = 4, C₁₂ = −5, C₂₁ = −1, C₂₂ = 2.\nadj A = transpose of [[4 −5; −1 2]] = [[4 −1; −5 2]].\ndet A = 8 − 5 = 3 ⇒ A⁻¹ = (1/3)[[4 −1; −5 2]].'),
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
      c('la-41-1', 'Is H = {(a, b, 1) : a, b real} a subspace of ℝ³?', 'Является ли H подпространством ℝ³?', ['No: it does not contain 0', 'Yes', 'Yes, it is a plane', 'Only if a = b'], 0, 'The third entry is always 1, so (0,0,0) is not in H.'),
      c('la-41-2', 'Which set is a subspace of P₂?', 'Какое множество — подпространство P₂?', ['polynomials with p(0) = 0', 'polynomials with p(0) = 1', 'polynomials of degree exactly 2', 'polynomials with positive coefficients'], 0, 'p(0) = 0 contains the zero polynomial and is closed under + and scaling.'),
      c('la-41-3', 'Span{v₁, v₂} in a vector space V is…', 'Span{v₁, v₂} в пространстве V —…', ['always a subspace of V', 'a subspace only if v₁, v₂ are independent', 'never a subspace', 'equal to V'], 0, 'Theorem 1.'),
      p('la-41-4', 'Let H = {(a − 2b, b, 3a) : a, b real}. Show that H is a subspace of ℝ³.', 'Покажи, что H — подпространство ℝ³.',
        'Split by the parameters: (a − 2b, b, 3a) = a·(1, 0, 3) + b·(−2, 1, 0).\nSo H = Span{[[1; 0; 3]], [[−2; 1; 0]]}, and every span is a subspace (Theorem 1).'),
      p('la-41-5', 'Is W = {(x, y) : xy ≥ 0} (the 1st and 3rd quadrants) a subspace of ℝ²?', 'Является ли W подпространством ℝ²?',
        'It contains 0 and is closed under scaling, but not under addition:\n(1, 0) and (0, −1) are in W (product 0), yet (1, 0) + (0, −1) = (1, −1) has xy = −1 < 0.\nSo W is not a subspace.'),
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
      c('la-42-1', 'A is 4×6. Col A is a subspace of ℝᵏ for k = ?', 'A — 4×6. Col A — подпространство ℝᵏ при k = ?', ['4', '6', '10', '2'], 0, 'The columns have 4 entries.'),
      c('la-42-2', 'Nul A = {0} means x ↦ Ax is…', 'Nul A = {0} означает, что x ↦ Ax…', ['one-to-one', 'onto', 'zero', 'not linear'], 0, 'Only 0 maps to 0, so different x give different Ax.'),
      c('la-42-3', 'The kernel of T(x) = Ax is…', 'Ядро отображения T(x) = Ax —…', ['Nul A', 'Col A', 'Row A', 'Aᵀ'], 0, 'Kernel = Nul A, range = Col A.'),
      p('la-42-4', 'Find a spanning set for Nul A, A = [[1 −2 0 4; 0 0 1 −3]].', 'Найди порождающее множество Nul A.',
        'A is already in reduced echelon form; pivots in columns 1 and 3.\nx₁ = 2x₂ − 4x₄, x₃ = 3x₄, x₂, x₄ free.\nx = x₂[[2; 1; 0; 0]] + x₄[[−4; 0; 3; 1]] ⇒ Nul A = Span{[[2; 1; 0; 0]], [[−4; 0; 3; 1]]}.'),
      p('la-42-5', 'A = [[1 −1 2; 3 0 3; −2 4 −6]]. Is w = [[1; 3; −2]] in Col A? Is it in Nul A?', 'Лежит ли w в Col A? В Nul A?',
        'Col A: w is the first column of A, so yes.\nNul A: Aw = [[1−3−4; 3+0−6; −2+12+12]] = [[−6; −3; 22]] ≠ 0, so no.'),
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
      c('la-43-1', 'Can 2 vectors be a basis of ℝ³?', 'Могут ли 2 вектора быть базисом ℝ³?', ['No: they cannot span ℝ³', 'Yes, if independent', 'Yes, if orthogonal', 'Only the standard ones'], 0, 'A basis of ℝ³ has exactly 3 vectors.'),
      c('la-43-2', 'Are [[1; 0; 2]], [[2; 1; 3]], [[1; −1; 3]] a basis of ℝ³?', 'Образуют ли эти векторы базис ℝ³?', ['No: the determinant is 0', 'Yes', 'Yes, they are nonzero', 'Cannot tell'], 0, 'det = 0, so they are dependent (the third equals 3v₁ − v₂).'),
      c('la-43-3', 'A standard basis of P₂ is…', 'Стандартный базис P₂ —…', ['{1, t, t²}', '{t, t², t³}', '{1, t}', '{1, 2, 3}'], 0, 'Polynomials of degree ≤ 2: three basis vectors.'),
      p('la-43-4', 'Find a basis for Col A, A = [[1 −2 3 1; 2 −4 7 4; −1 2 0 5]].', 'Найди базис Col A.',
        'Row reduce: RREF = [[1 −2 0 −5; 0 0 1 2; 0 0 0 0]]. Pivot columns: 1 and 3.\nBasis of Col A: {[[1; 2; −1]], [[3; 7; 0]]} — columns 1 and 3 of A (not of the RREF!).'),
      p('la-43-5', 'Do the columns of A = [[1 2 0; −2 1 5; 3 0 −3]] form a basis of ℝ³?', 'Образуют ли столбцы A базис ℝ³?',
        'det A = 1(−3 − 0) − 2(6 − 15) + 0 = −3 + 18 = 15 ≠ 0.\nSo the 3 columns are linearly independent, and 3 independent vectors in the 3-dimensional ℝ³ form a basis (Basis Theorem).\nAnswer: yes.'),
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
      c('la-44-1', 'B = {1, t, t²}. [p]_B for p(t) = 5 − t² is…', 'B = {1, t, t²}. Координаты p(t) = 5 − t² —…', ['[[5; 0; −1]]', '[[5; −1; 0]]', '[[−1; 0; 5]]', '[[5; −1]]'], 0, 'Coefficients of 1, t, t² in order: 5, 0, −1.'),
      c('la-44-2', 'If P_B = [b₁ b₂], then [x]_B = ?', 'Если P_B = [b₁ b₂], то [x]_B = ?', ['P_B⁻¹ x', 'P_B x', 'x P_B', 'P_Bᵀ x'], 0, 'x = P_B[x]_B, so [x]_B = P_B⁻¹x.'),
      c('la-44-3', 'The coordinate mapping x ↦ [x]_B is…', 'Отображение x ↦ [x]_B —…', ['linear, one-to-one and onto ℝⁿ', 'not linear', 'linear but not one-to-one', 'only defined in ℝⁿ'], 0, 'It is an isomorphism V → ℝⁿ.'),
      p('la-44-4', 'B = {b₁, b₂}, b₁ = [[1; 3]], b₂ = [[2; 7]], x = [[4; 13]]. Find [x]_B.', 'Найди [x]_B.',
        'P_B = [[1 2; 3 7]], det = 7 − 6 = 1, P_B⁻¹ = [[7 −2; −3 1]].\n[x]_B = P_B⁻¹x = [[28−26; −12+13]] = [[2; 1]].\nCheck: 2b₁ + b₂ = [[2+2; 6+7]] = [[4; 13]] ✓.'),
      p('la-44-5', 'B = {1 + t², 1 + t, t + t²} is a basis of P₂. Find the coordinates of p(t) = 4 + t + 3t².', 'Найди координаты p(t) в базисе B.',
        'Want c₁(1 + t²) + c₂(1 + t) + c₃(t + t²) = 4 + t + 3t².\nCompare coefficients: 1: c₁ + c₂ = 4; t: c₂ + c₃ = 1; t²: c₁ + c₃ = 3.\nAdd all: 2(c₁ + c₂ + c₃) = 8 ⇒ sum 4 ⇒ c₃ = 0, c₁ = 3, c₂ = 1.\n[p]_B = [[3; 1; 0]].'),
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
      c('la-45-1', 'dim P₃ = ?', 'dim P₃ = ?', ['4', '3', '2', 'infinite'], 0, 'Basis {1, t, t², t³}.'),
      c('la-45-2', 'A 2-dimensional subspace of ℝ³ is…', 'Двумерное подпространство ℝ³ —…', ['a plane through the origin', 'a line through the origin', 'any plane', 'ℝ²'], 0, 'ℝ² is not a subset of ℝ³; planes through 0 are.'),
      c('la-45-3', 'Five vectors in a 4-dimensional space V are…', 'Пять векторов в 4-мерном V…', ['linearly dependent', 'a basis', 'independent', 'spanning V'], 0, 'More than dim V vectors are always dependent.'),
      c('la-45-4', 'Echelon form of A has 3 pivots and A has 7 columns. dim Nul A = ?', 'У A 3 ведущих элемента и 7 столбцов. dim Nul A = ?', ['4', '3', '7', '10'], 0, '7 − 3 = 4 free variables.'),
      p('la-45-5', 'Find the dimension of H = {(a − 3b + 6c, 5a + 4d, b − 2c − d, 5d) : a, b, c, d real}.', 'Найди размерность подпространства H.',
        'H = Span{v₁, v₂, v₃, v₄} for the coefficient vectors of a, b, c, d:\nv₁ = [[1; 5; 0; 0]], v₂ = [[−3; 0; 1; 0]], v₃ = [[6; 0; −2; 0]], v₄ = [[0; 4; −1; 5]].\nv₃ = −2v₂, so drop it. v₁, v₂, v₄ are independent (rank of [v₁ v₂ v₃ v₄] = 3).\ndim H = 3.'),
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
      c('la-51-1', 'Is [[1; 1]] an eigenvector of [[2 1; 1 2]]? If so, for which λ?', 'Является ли [[1; 1]] собственным вектором? Для какого λ?', ['Yes, λ = 3', 'Yes, λ = 1', 'Yes, λ = 2', 'No'], 0, 'A[[1; 1]] = [[3; 3]] = 3[[1; 1]].'),
      c('la-51-2', 'Eigenvalues of [[4 −1 6; 0 2 5; 0 0 −3]] are…', 'Собственные значения треугольной матрицы —…', ['4, 2, −3', '4, −1, 6', '0', '1, 2, 3'], 0, 'Triangular: the diagonal.'),
      c('la-51-3', '0 is an eigenvalue of A exactly when…', '0 — собственное значение A ровно тогда, когда…', ['A is not invertible', 'A is invertible', 'A = 0', 'A is triangular'], 0, 'Ax = 0x has a nontrivial solution ⇔ det A = 0.'),
      c('la-51-4', 'The eigenspace of A for λ is…', 'Собственное подпространство для λ —…', ['Nul(A − λI)', 'Col(A − λI)', 'Nul A', 'Span{λ}'], 0, 'All solutions of (A − λI)x = 0.'),
      p('la-51-5', 'A = [[4 −2; 1 1]] has eigenvalues 2 and 3. Find a basis of each eigenspace.', 'Найди базис каждого собственного подпространства.',
        'λ = 2: A − 2I = [[2 −2; 1 −1]] ⇒ x₁ = x₂ ⇒ basis {[[1; 1]]}.\nλ = 3: A − 3I = [[1 −2; 1 −2]] ⇒ x₁ = 2x₂ ⇒ basis {[[2; 1]]}.\nCheck: A[[2; 1]] = [[6; 3]] = 3[[2; 1]] ✓.'),
      p('la-51-6', 'Is λ = 4 an eigenvalue of A = [[3 0 −1; 2 3 1; −3 4 5]]? If so, find one eigenvector.', 'Является ли 4 собственным значением? Если да, найди собственный вектор.',
        'A − 4I = [[−1 0 −1; 2 −1 1; −3 4 1]]. Row reduce: it has a free variable (rank 2), so yes, 4 is an eigenvalue.\nSolve: x₁ = −x₃, x₂ = −x₃ ⇒ eigenvector [[−1; −1; 1]].\nCheck: A[[−1; −1; 1]] = [[−4; −4; 4]] = 4[[−1; −1; 1]] ✓.'),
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
      c('la-52-1', 'The characteristic polynomial of [[5 3; 3 5]] is…', 'Характеристический многочлен [[5 3; 3 5]] —…', ['λ² − 10λ + 16', 'λ² + 10λ + 16', 'λ² − 10λ + 34', 'λ² − 16'], 0, 'tr = 10, det = 25 − 9 = 16. Roots 2 and 8.'),
      c('la-52-2', 'Real eigenvalues of [[1 −4; 4 2]]?', 'Вещественные собственные значения [[1 −4; 4 2]]?', ['none', '1 and 2', '−4 and 4', '3 and 18'], 0, 'λ² − 3λ + 18: discriminant 9 − 72 < 0.'),
      c('la-52-3', 'Eigenvalues of [[2 0 0; 1 3 0; 4 −1 2]] with multiplicities?', 'Собственные значения с кратностями?', ['2 (twice), 3', '2, 3, 4', '1, 2, 3', '2 (three times)'], 0, 'Triangular: (λ − 2)²(λ − 3).'),
      c('la-52-4', 'If B = P⁻¹AP, then A and B have…', 'Если B = P⁻¹AP, то у A и B…', ['the same eigenvalues', 'the same eigenvectors', 'the same entries', 'nothing in common'], 0, 'Similar matrices share the characteristic polynomial.'),
      p('la-52-5', 'Find the characteristic equation and the eigenvalues of A = [[3 −2; 1 0]].', 'Найди характеристическое уравнение и собственные значения.',
        'det(A − λI) = |[3−λ −2; 1 −λ]| = (3 − λ)(−λ) + 2 = λ² − 3λ + 2.\nλ² − 3λ + 2 = (λ − 1)(λ − 2) = 0 ⇒ λ = 1, λ = 2.'),
      p('la-52-6', 'Find the characteristic polynomial of A = [[2 0 0; 1 3 0; 4 −1 2]] and list the eigenvalues with multiplicities.', 'Найди характеристический многочлен и собственные значения с кратностями.',
        'A is lower triangular, so A − λI is too: det = (2 − λ)(3 − λ)(2 − λ).\nCharacteristic polynomial: (λ − 2)²(λ − 3) = λ³ − 7λ² + 16λ − 12.\nEigenvalues: 2 (multiplicity 2), 3 (multiplicity 1).'),
    ],
  },
];

export const ALL_LINEAR = (): MicroQ[] => LINEAR.flatMap((s) => s.questions);
export const LINEAR_EXAM_SIZE = 30;
