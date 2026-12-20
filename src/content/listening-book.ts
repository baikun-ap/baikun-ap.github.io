import { REPLIES, TALKS, type Reply, type Talk } from './listening-midterm';
import { FINAL_REPLIES, FINAL_TALKS } from './listening-final';
import { KEYS } from './listening-book-keys';

/**
 * 《汉语听力教程》 (3rd ed.) Book 1, lessons 8–15 (pp. 32–78), as a blank
 * workbook: every listening task of those pages, in the book's order, with
 * the number of its recording (8-1 is HTJ3-1-8-1 on the publisher's page).
 * The learner plays the book's own recording elsewhere and answers here.
 *
 * Only what is printed is copied. The keys given here are those that do not
 * depend on the recording (tones of real words and idioms, initials of
 * minimal pairs of real words); every other answer comes from the book's
 * own 文本与答案 pages, in listening-book-keys.ts, and is merged in by
 * `keyed()` below.
 *
 * Notation:
 * - gap text: `_` is a blank;
 * - tone items: syllables carry their tones, `.` joins the syllables of one
 *   printed word, `a/b` accepts either tone (zhè.xiē/zhèi.xiē);
 * - line items: the underlined part is in [brackets], marked the same way.
 */

export type Item =
  | { k: 'gap'; text: string; key?: string[]; note?: string }
  | { k: 'tone'; py: string; key: boolean }
  | { k: 'line'; n: string; text: string }
  | { k: 'pick'; n: string; opts: string[]; a?: number }
  | { k: 'tf'; n: string; text: string; a?: boolean }
  | { k: 'free'; n: string; label?: string; a?: string; open?: boolean }
  | { k: 'stress'; n: string; text: string; a?: string[] }
  | { k: 'show'; text: string; note?: string };

export type Task =
  | 'initials' | 'finals' | 'tones' | 'dictate' | 'underline' | 'words' | 'reply' | 'talk' | 'guess'
  | 'saytones' | 'prices' | 'pickword' | 'heardword' | 'same' | 'sentence' | 'written' | 'readafter'
  | 'stress' | 'askstress' | 'quick' | 'askquick' | 'tf' | 'fill' | 'picksent' | 'answerstress' | 'pickq' | 'answer';

export interface Section { task: Task; track: string; page: number; part: 1 | 2 | 3; items: Item[]; note?: { ru: string; en: string } }
export interface BookLesson { n: number; pages: string; secs: Section[] }

/** The book's instruction for each kind of task, with a translation. */
export const TASKS: Record<Task, { zh: string; en: string; ru: string }> = {
  initials: { zh: '在横线上填出你听到的声母', en: 'Fill in the blanks with the initials you hear.', ru: 'Впиши инициали, которые слышишь.' },
  finals: { zh: '在横线上填出你听到的韵母及声调', en: 'Fill in the blanks with the finals you hear and mark their tones.', ru: 'Впиши финали, которые слышишь, с тонами (uan2 → uán).' },
  tones: { zh: '听后标出声调', en: 'Mark the tones of the following syllables.', ru: 'Послушай и поставь тоны.' },
  dictate: { zh: '听写下列音节', en: 'Write down the syllables you hear.', ru: 'Запиши слоги, которые слышишь.' },
  underline: { zh: '听后标出句中画线词语的声调', en: 'Listen to the sentences and mark the tones of the underlined words or phrases.', ru: 'Послушай и поставь тоны в подчёркнутых словах.' },
  words: { zh: '生词', en: 'New words', ru: 'Новые слова' },
  reply: { zh: '听后选择合适的回答', en: 'Listen and choose the appropriate answers.', ru: 'Послушай и выбери подходящий ответ.' },
  talk: { zh: '听下列对话，选择正确答案', en: 'Listen to the conversations and choose the right answers.', ru: 'Послушай диалоги и выбери правильный ответ.' },
  guess: { zh: '听一听，猜一猜', en: 'Listen and guess.', ru: 'Послушай и угадай.' },
  saytones: { zh: '听词语，说出它们的声调', en: 'Listen to the words or phrases and say out their tones.', ru: 'Послушай слова и назови их тоны (можно записать).' },
  prices: { zh: '边听边在横线上填出各种商品的价钱并计算', en: 'Listen and fill in the blanks with the prices of the following articles and then calculate the costs.', ru: 'Впиши цены товаров и посчитай, сколько стоит покупка.' },
  pickword: { zh: '选择你听到的词语', en: 'Choose the words or phrases you hear.', ru: 'Выбери слово, которое слышишь.' },
  heardword: { zh: '选择你在句中听到的词语', en: 'Choose the words or phrases you hear in the sentences.', ru: 'Выбери слово, которое звучит в предложении.' },
  same: { zh: '判断下列句子与你听到的是否一致（一致的画√，不一致的画×）', en: 'Decide whether the following sentences are identical with those you hear in the recording. (Tick if the same, cross if different.)', ru: 'Совпадает ли предложение с записью? ✓ — да, ✗ — нет.' },
  sentence: { zh: '听句子，选择正确答案', en: 'Listen to the sentences and choose the right answers.', ru: 'Послушай предложение и выбери правильный ответ.' },
  written: { zh: '听后书面回答问题', en: 'Listen and write the answers to the questions.', ru: 'Послушай и письменно ответь на вопросы.' },
  readafter: { zh: '听后跟读', en: 'Read after the recording.', ru: 'Повторяй за записью вслух.' },
  stress: { zh: '听后标出句重音并跟读', en: 'Listen to the following sentences, mark the sentence stresses and read after the recording.', ru: 'Отметь ударное слово (нажми на него) и повтори вслух.' },
  askstress: { zh: '听下列句子，根据句重音提问', en: 'Listen to the sentences and ask a question about the stressed part of each sentence.', ru: 'Задай вопрос к ударной части предложения.' },
  quick: { zh: '听后根据所给提示快速回答问题', en: 'Listen and answer the questions immediately based on the clues given.', ru: 'Быстро ответь на вопрос по подсказке.' },
  askquick: { zh: '听后快速提问（注意句重音）', en: 'Listen and ask questions immediately. (Pay attention to the sentence stress.)', ru: 'Быстро задай вопрос (следи за ударением).' },
  tf: { zh: '听下列对话，判断正误（对的画√，错的画×）', en: 'Listen to the conversations and decide whether the statements are true or false.', ru: 'Верно (✓) или неверно (✗)?' },
  fill: { zh: '听后填空', en: 'Listen to the recording and fill in the blanks.', ru: 'Послушай и заполни пропуски.' },
  picksent: { zh: '选择你听到的句子', en: 'Choose the sentences you hear.', ru: 'Выбери предложение, которое слышишь.' },
  answerstress: { zh: '听下列句子，根据句重音回答问题', en: 'Listen to the sentences and answer the questions about the stressed part of each sentence.', ru: 'Ответь на вопрос по ударной части предложения.' },
  pickq: { zh: '听后选择合适的提问', en: 'Listen and choose the appropriate questions.', ru: 'Выбери подходящий вопрос к услышанному ответу.' },
  answer: { zh: '听下列对话，回答问题', en: 'Listen to the conversation and answer the questions.', ru: 'Послушай диалог и ответь на вопросы.' },
};

/** The three parts of every lesson in the book. */
export const PARTS = {
  1: { zh: '一、语音语调练习', en: 'Pronunciation and intonation', ru: 'Произношение и интонация' },
  2: { zh: '二、听力理解练习', en: 'Listening comprehension', ru: 'Понимание на слух' },
  3: { zh: '课外练习', en: 'Homework', ru: 'Домашнее задание' },
} as const;

/* ---------- small builders ---------- */

const gap = (text: string, key?: string, note?: string): Item => ({ k: 'gap', text, key: key?.split(','), note });
const gaps = (...xs: string[]): Item[] => xs.map((x) => gap(x));
const tone = (py: string): Item => ({ k: 'tone', py, key: true });
const toneQ = (py: string): Item => ({ k: 'tone', py, key: false });
const lines = (...xs: string[]): Item[] => xs.map((text, i) => ({ k: 'line', n: String(i + 1), text }));
const pick = (n: string | number, ...opts: string[]): Item => ({ k: 'pick', n: String(n), opts });
const tf = (n: string, text: string): Item => ({ k: 'tf', n, text });
const free = (count: number, labels?: string[]): Item[] => Array.from({ length: count }, (_, i) => ({ k: 'free', n: String(i + 1), label: labels?.[i] }));
const stress = (...xs: string[]): Item[] => xs.map((text, i) => ({ k: 'stress', n: String(i + 1), text }));
const show = (text: string, note?: string): Item => ({ k: 'show', text, note });
/** 听后跟读: "四声+二声", then "qu: nian hur pi", … */
const read = (head: string, ...rows: string[]): Item[] => [show(head), ...rows.map((r) => { const [a, b] = r.split(':'); return show(`${a.trim()} + ${b.trim().split(/\s+/).join(' / ')}`); })];
/** "A. … B. …" pairs: each string "1|A|B". */
const pairs = (...xs: string[]): Item[] => xs.map((x) => { const [n, ...o] = x.split('|'); return pick(n, ...o); });
/** True/false sets: "1|（1）…|（2）…" */
const tfs = (...xs: string[]): Item[] => xs.flatMap((x) => { const [n, ...s] = x.split('|'); return s.map((text, i) => tf(`${n}(${i + 1})`, text)); });

/** Options already on the site (copied from the same book pages earlier). */
const site = (list: (Reply | Talk)[], lesson: number, keep: (n: string) => boolean): Item[] =>
  list.filter((x) => x.lesson === lesson && keep(String(x.n)))
    .map((x) => pick(String(x.n).replace(/^(课外|句)\s*/, ''), ...x.options));
const plain = (n: string) => /^\d+$/.test(n);
const homework = (n: string) => n.startsWith('课外');
const sentenceN = (n: string) => n.startsWith('句');

/* ---------- lessons ---------- */

export const BOOK: BookLesson[] = [
  {
    n: 8, pages: '32–36', secs: [
      { task: 'initials', track: '8-1', page: 32, part: 1, items: [
        gap('_ētīng — _ètīng', 'g,k', '歌厅 — 客厅'),
        gap('_uàisù — _uīsù', 'k,g', '快速 — 归宿'),
        gap('_ǔlì — _ǔlì', 'g,k', '鼓励 — 苦力'),
        gap('_iàolí — _iáolǐ', 'd,t', '调离 — 调理'),
        gap('_uánjié — _uànjué', 't,d', '团结 — 断绝'),
        gap('jiè_ǒu — jié_òu', 'k,g', '借口 — 结构'),
        gap('_òngtóng — _ōngtóu', 'g,k', '共同 — 空投'),
        gap('_ǎng jià — _ǎngxià', 'd,t', '挡驾 — 躺下'),
        gap('_āntú — _āndú', 't,d', '滩涂 — 单独'),
        gap('_uìfu — _uì wǔ', 'd,t', '对付 — 退伍'),
      ] },
      { task: 'finals', track: '8-2', page: 32, part: 1, items: gaps(
        'w_guó — w_guó', 'l_le — l_le', 'b_zi — p_zi', 'n_yóu — m_yǒu', 'l_zi — l_zi', 'méi k_ — méi k_', 's_zi — s_zǐ',
        'b_bù — b_bù', 'h_le — h_le', 'n_xīn — n_xīn', 'b_tiān — b_bian', 'zh_yào — zh_yào', 'yì d_ — yī d_', 'xiǎo c_ — xiǎoc_') },
      { task: 'tones', track: '8-3', page: 32, part: 1, items: [
        toneQ('chu.ru-wu.zu'), tone('zǒu.tóu-wú.lù'), tone('fù.xí xiǎo.zǔ'), tone('kè.kǔ dú.shū'),
        tone('xiān.rù-wéi.zhǔ'), tone('hù.xiāng bāng.zhù'), tone('qián.chē.zhī.jiàn'), tone('kuài.rén-kuài.yǔ'), tone('huà.xiǎn.wéi.yí'),
        tone('shēn.rù-qiǎn.chū'), tone('hé.mù xiāng.chǔ'), tone('yì.wù zhí.shù'), tone('bǎi.yī-bǎi.shùn'), tone('quán.lì.yǐ.fù'),
      ] },
      { task: 'dictate', track: '8-4', page: 33, part: 1, items: free(12) },
      { task: 'underline', track: '8-5', page: 33, part: 1, items: lines(
        '[Zhè] zhǒng [chá] hěn hǎohē.',
        'Nǐ mǎi [yóu.piào] le ma?',
        'Nàge shāngdiàn yǒu hěn duō [shuǐ.guǒ].',
        'Bàba zuìjìn [gōng.zuò] hěn máng.',
        '[Wáng lǎo.shī] xǐhuan hē kāfēi.',
        'Zhèxiē dōngxi yígòng [duō.shao qián]?',
        'Nǐ [hē bu hē] diǎnr chá?',
        'Nǐ zhèyàng shuō tài [kè.qi] le.',
        'Kuài [qǐng jìn]! Huānyíng! Huānyíng!',
        'Nǐ māma [shēn.tǐ] zhēn hǎo!') },
      { task: 'words', track: '8-6', page: 34, part: 2, items: [show('咖啡 kāfēi', 'coffee')] },
      { task: 'reply', track: '8-7', page: 34, part: 2, items: site(REPLIES, 8, plain) },
      { task: 'talk', track: '8-8', page: 35, part: 2, items: site(TALKS, 8, plain) },
      { task: 'talk', track: '8-9', page: 36, part: 3, items: site(TALKS, 8, homework) },
      { task: 'guess', track: '8-10', page: 36, part: 3, items: free(2) },
    ],
  },
  {
    n: 9, pages: '37–41', secs: [
      { task: 'initials', track: '9-1', page: 37, part: 1, items: [
        gap('_āyīn — _uàyīn', 'f,h', '发音 — 话音'),
        gap('huān_ū — guǎ_u', 'h,f', '欢呼 — 寡妇'),
        gap('_ǔdǎo — _útao', 'f,p', '辅导 — 葡萄'),
        gap('_èngshì — _èngshì'),
        gap('liè_én — liè_ēn'),
        gap('_uānyíng — _ǎnyìng', 'h,f', '欢迎 — 反映'),
        gap('_ǔtōng — _údòng', 'p,f', '普通 — 浮动'),
        gap('gōng_èi — gōng_uì', 'f,h', '公费 — 工会'),
        gap('_óngyì — _òng yì'),
        gap('_ème — _è ma'),
      ] },
      { task: 'finals', track: '9-2', page: 37, part: 1, items: gaps(
        'yōux_ — yōux_', 'y_qiū — y_xiū', 'shěngl_ — hángl_', 'j_shù — j_bù',
        'q_bù — q_bù', 'j_xiǎn — j_kuǎn', 'j_dìng — q_dìng', 'jiěj_ — jiéy_') },
      { task: 'tones', track: '9-3', page: 37, part: 1, items: [
        tone('fā.fèn-tú.qiáng'), tone('fān.tiān-fù.dì'), tone('hōng.hōng.liè.liè'), tone('huā.yán-qiǎo.yǔ'),
        tone('fǎn.fù-wú.cháng'), tone('fēng.yī-zú.shí'), tone('hēi.bái-fēn.míng'), tone('hé.qù-hé.cóng'),
        tone('lì.zhēng-shàng.yóu'), tone('liàn.liàn-bù.shě'), tone('rè.nao fēi.fán'), tone('ruò.míng-ruò.àn'),
        tone('luò.huā-liú.shuǐ'), tone('lì.lì-zài.mù'), tone('rén.dìng.shèng.tiān'), tone('rù.qíng-rù.lǐ'),
      ] },
      { task: 'underline', track: '9-4', page: 38, part: 1, items: lines(
        '[Qǐng nín] shāo děng yíhuìr.',
        'Wǒ qù yínháng [huàn qián].',
        'Wǒ [yòng rì.yuán] huàn rénmínbì.',
        '[Jīn.tiān] měiyuán hé rénmínbì de páijià shì duōshao?',
        'Xiānsheng, [zhè shì nín de qián].',
        'Xiǎojiě, [gěi wǒ yì/yī zhāng] duìhuàndān.',
        'Zhè shì wǒ xiānsheng [Wáng Wèi.guó].',
        'Nǐ huàn [duō.shao] ōuyuán?') },
      { task: 'words', track: '9-5', page: 38, part: 2, items: [show('香蕉 xiāngjiāo', 'banana'), show('葡萄 pútao', 'grape'), show('价钱 jiàqian', 'price'), show('两 liǎng', 'a unit of weight (= 50 g)')] },
      { task: 'reply', track: '9-6', page: 39, part: 2, items: site(FINAL_REPLIES, 9, plain) },
      { task: 'talk', track: '9-7', page: 40, part: 2, items: site(FINAL_TALKS, 9, plain) },
      { task: 'saytones', track: '9-8', page: 41, part: 3, items: free(12) },
      { task: 'prices', track: '9-9', page: 41, part: 3, items: free(12, ['苹果：元/斤', '香蕉：元/斤', '面包：元/个', '啤酒：元/瓶', '茶：元/斤', '咖啡：元/瓶',
        '合计 苹果', '合计 香蕉', '合计 面包', '合计 啤酒', '合计 茶', '合计 咖啡']) },
    ],
  },
  {
    n: 10, pages: '42–47', secs: [
      { task: 'finals', track: '10-1', page: 42, part: 1, items: gaps(
        'y_qiú — y_jiǔ', 'j_shì — j_shì', 'x_xi — x_xi', 'x_rèn — x_rén', 'j_zi — q_zi', 'rénq_ — rénj_',
        'xǐj_ — xǐj_', 'zhīp_ — zhíj_', 'l_tiānr — l_tiān', 'y_xíng — y_qíng', 'q_qíng — j_xíng', 'y_shū — y_shū') },
      { task: 'pickword', track: '10-2', page: 42, part: 1, items: pairs(
        '1|huà|huàr', '2|xiànr|xiàn', '3|yǐngr|yǐng', '4|Cáo|cáor', '5|biānr|biān', '6|yī diǎn|yìdiǎnr', '7|yí kuài|yíkuàir',
        '8|báilián|báiliǎnr', '9|jiāo shuǐ|jiāoshuǐr', '10|mànmàn|mànmānr') },
      { task: 'tones', track: '10-3', page: 43, part: 1, items: [
        tone('yī.fu'), tone('hái.zi'), tone('jiè.zhi'), tone('dì.dao'), tone('shēn.shang'), tone('wǎn.shang'), tone('míng.bai'), tone('nǎo.dai'),
        tone('bà.le'), tone('méi le'), tone('kuài.zi'), tone('gē.ge'), tone('dōng.xi'), tone('mǎi.mai'), tone('pú.tao'), tone('dà.yi'),
      ] },
      { task: 'underline', track: '10-4', page: 43, part: 1, items: lines(
        'Qǐngwèn, zhè shì [Hàn.yǔ Xué.yuàn] bàngōngshì ma?',
        'Wǒ péngyou jiā zhù [shí.liù lóu] èr mén sì hào.',
        'Wǒ méiyǒu [nà.ge gōng.sī] de diànhuà hàomǎ.',
        'Wǒ de tóngxué bú [zhù.zài/zai] xuéxiào.',
        'Nǐ [gěi shuí] dǎ diànhuà?',
        'Zhè shì èr líng bā hào, nǐ [zhǎo shuí]?',
        'Wǒ qù [jiào.shī/shì sù.shè], nǐ ne?',
        'Yǒu rén zài sān lóu [děng nǐ].',
        'Wǒ gěi [fù.mǔ] dǎ diànhuà.',
        'Èr hào [chuāng.kǒu] huàn wàihuì.') },
      { task: 'same', track: '10-5', page: 44, part: 1, items: [
        'Wǒ mǎi shūbāo.', 'Tā zài xuéxiào xuéxí zhīshi.', 'Wǒ qù kàn Měiméi.', 'Wǎnshang méiyǒu diànyǐngr.',
        'Diànchí duōshao qián yì jié?', 'Dàxué hěn piàoliang.', 'Zhè shì tā de diànhuà hàomǎ?', 'Tāmen dōu shuō Hànyǔ.',
      ].map((text, i) => tf(String(i + 1), text)) },
      { task: 'sentence', track: '10-6', page: 44, part: 2, items: site(FINAL_TALKS, 10, sentenceN) },
      { task: 'talk', track: '10-7', page: 45, part: 2, items: site(FINAL_TALKS, 10, plain) },
      { task: 'words', track: '10-8', page: 46, part: 3, items: [show('工商银行 Gōngshāng Yínháng', 'Industrial and Commercial Bank of China')] },
      { task: 'written', track: '10-9', page: 46, part: 3, items: free(3) },
      { task: 'heardword', track: '10-10', page: 47, part: 3, items: pairs(
        '1|bēizhe|bèizhe', '2|bùgǎn|bú gàn', '3|chēngwéi|chēngwèi', '4|chéngshì|chéngshí', '5|dōngxi|dōngxī',
        '6|fānyì|fānyìn', '7|hǎochī|hào chī', '8|bàozhǐ|bāozi', '9|fā chóu|fā chòu', '10|chūjí|chùjí') },
    ],
  },
  {
    n: 11, pages: '48–52', secs: [
      { task: 'heardword', track: '11-1', page: 48, part: 1, items: pairs(
        '1|shèngzàn|chēngzàn', '2|dǎidú|tàidu', '3|zìzhuàn|jìsuàn', '4|Ānkāng|Āngāng', '5|dàgài|dǎ kāi',
        '6|chūnjuǎnr|chūnjuǎn', '7|yùjì|yùqī', '8|chízǎo|qǐzǎo', '9|huìyì|huíyì', '10|yuàn lái|yuánlái') },
      { task: 'readafter', track: '11-2', page: 48, part: 1, items: [
        ...read('四声 + 二声', 'qu: nian hur pi', 'po: men chuang ke', 'fan: qian ju nan', 'ji: yuan qian hui', 'jian: quan xi'),
        ...read('四声 + 三声', 'kan: nar wo jing', 'jing: jiu li gan', 'mian: fen dian bing', 'xiang: gui wang ma'),
      ] },
      { task: 'underline', track: '11-3', page: 49, part: 1, items: lines(
        'Hánjià wǒ huí jiā [guò nián].',
        'Huǒchē [yùn.xíng] liánghǎo.',
        'Wǒ péngyou bú zài [diàn li].',
        'Qù bu qù, [suí nǐ].',
        'Lǐ lǎoshī jiā zài [Shàng.hǎi].',
        'Tā māma shēntǐ [bú tài hǎo].',
        'Tā shì yí gè [guò.hé-chāi.qiáo] de rén.',
        'Wǒmen [zuò chuán] qù [Hàn.kǒu].') },
      { task: 'stress', track: '11-4', page: 49, part: 1, items: stress(
        'Nǐ kànguo zhè běn shū ma?', 'Shuí zài fángjiān li?', 'Nǐ kànle jǐ bù diànyǐng?', 'Zhè shì wǒ de xīn tóngxué.',
        'Wǒ bù xiǎng gěi tā dǎ diànhuà.', 'Zuótiān 28 hào, nǐ shuō jīntiān jǐ hào?', 'Nǐ bàba zài nǎr gōngzuò?',
        'Lìli yě zhùzài zhèr.', 'Wǒ mǎi liǎng jīn píngguǒ、sān jīn xiāngjiāo.') },
      { task: 'askstress', track: '11-5', page: 50, part: 1, items: free(8) },
      { task: 'quick', track: '11-6', page: 50, part: 2, items: free(10, ['王老师的', '姐姐的朋友', '3号楼', '105号', '王先生的家', '230号', '1207班', '4门9号', '我弟弟的手机', '13911234675']) },
      { task: 'talk', track: '11-7', page: 50, part: 2, items: site(FINAL_TALKS, 11, plain) },
      { task: 'talk', track: '11-8', page: 52, part: 3, items: site(FINAL_TALKS, 11, homework) },
      { task: 'guess', track: '11-9', page: 52, part: 3, items: free(1) },
    ],
  },
  {
    n: 12, pages: '53–58', secs: [
      { task: 'heardword', track: '12-1', page: 53, part: 1, items: pairs(
        '1|běnshi|běnzhì', '2|chīpàng|chìbǎng', '3|chījǐn|chī jīng', '4|chóngxīn|cóngxīn', '5|jiàn miàn|qiánmiàn',
        '6|hàohàn|hǎokàn', '7|zì zào|zhìzào', '8|ēnwēi|ānwèi', '9|cídiǎn|zìdiǎn', '10|bèitòng|bèi téng') },
      { task: 'readafter', track: '12-2', page: 53, part: 1, items: [
        ...read('二声 + 一声', 'he: jia pai xin', 'ping: an jun fen', 'qian: tian zhan jin', 'bai: tian yan hua'),
        ...read('二声 + 三声', 'na: bi zhi qi', 'yang: liu san tu', 'quan: jiang ti yan', 'xuan: zhuan shang wu'),
      ] },
      { task: 'underline', track: '12-3', page: 54, part: 1, items: lines(
        'Diànhuàjú [quán tiān] fúwù.',
        'Wǒmen lǎoshī shì [nán.fāng] rén.',
        'Wǒ qù shāngdiàn mǎi [niú.nǎi].',
        'Tā de [guó.jiā] zài Yàzhōu.',
        'Lǐ Lì bú shì Běijīng rén, tā shì [Hú.běi] rén.',
        'Nǐ shénme shíhou [huí jiā]?',
        'Nǐ xǐhuan [yóu yǒng] ma?',
        'Qǐng gěi wǒ yí gè [píng.guǒ].',
        'Tā qù [Wáng.fǔ.jǐng] mǎi dōngxi le.',
        'Gēge shì [chǎng.zhǎng], dìdi shì gōngrén.') },
      { task: 'stress', track: '12-4', page: 54, part: 1, items: stress(
        'Wáng lǎoshī shì shuí de lǎoshī?', 'Wǒ xuéxí jīngjì, bù xuéxí màoyì.', 'Nǐ zhǎo nǎge Wáng lǎoshī?',
        'Nàli de dōngxi guì, nǎli de piányi?', 'Wǒ méiyǒu tā jiāli de diànhuà hàomǎ.', 'Shāntián méi zài fángjiān.',
        'Zhèxiē yě shì wǒ de péngyou.', 'Wǒ mèimei bú zài Běi Dà xuéxí.', 'Tāmen liǎ bú zài zhèr zhù.',
        'Zhè shì tā bàngōngshì de hàomǎ, bú shì tā jiā de ménpái hàomǎ.') },
      { task: 'picksent', track: '12-5', page: 55, part: 1, items: pairs(
        '1|Nàge rén mài pútaogānr.|Nàge rén mǎi pútaogānr.',
        '2|Qián fàngzài sùshè, méi zài jiàoshì.|Xiàn fàngzài sùshè, méi zài jiàoshì.',
        '3|Shuí qù Wáng Qiáng de bàngōngshì?|Shuí qù Wáng Jiāng de bàngōngshì?',
        '4|Nàge xiǎojiě hái yǒu bié de shū.|Nàge xiǎojiě hái yào bié de shū.',
        '5|Nǐ zhǎo shuí jiā?|Nǐ jiào shuí jiā?',
        '6|Tiān hǎo qǐng gàosu wǒ.|Tiánhǎo qǐng gàosu wǒ.',
        '7|Qǐng nǐ gěi wǒ, hǎo ma?|Qǐng nǐ gěi wǒ hàomǎ.',
        '8|Wǔ mén shì Wàn lǎoshī jiā.|Wǔ mén shì Wáng lǎoshī jiā.',
        '9|Zhù yì àihù yǎnjing.|Zhù yì àihù yǎnjìng.',
        '10|Yì céng jǐ gè rén zhù?|Yī céng jǐ gè rén zhù?') },
      { task: 'words', track: '12-6', page: 56, part: 2, items: [show('记者 jìzhě', 'reporter'), show('工程师 gōngchéngshī', 'engineer')] },
      { task: 'askquick', track: '12-7', page: 56, part: 2, items: free(10) },
      { task: 'talk', track: '12-8', page: 56, part: 2, items: site(FINAL_TALKS, 12, plain) },
      { task: 'tf', track: '12-9', page: 57, part: 3, items: tfs(
        '1|他们两个人都是学生。|女的是北京大学的学生。|女的的朋友在北京大学。|女的不是日本人。',
        '2|这两个人不在一个班。|女的的朋友和男的在一个班。|他们都认识罗兰（Luólán）。|男的在2012班学习。') },
      { task: 'fill', track: '12-10', page: 58, part: 3, items: [
        gap('王老师的爱人是_，不是_。'), gap('他们_韩国人吗？'), gap('服务员，请给我一瓶_。'),
        gap('对不起，_不在。'), gap('我和同屋去银行_。'), gap('请您_，我一会儿回来。'),
      ] },
    ],
  },
  {
    n: 13, pages: '59–64', secs: [
      { task: 'heardword', track: '13-1', page: 59, part: 1, items: pairs(
        '1|chuánbō|zhuǎnbō', '2|bù yuǎn|bú yuàn', '3|yì táng|yí tàng', '4|Chūnjié|chúnjié', '5|chǔfá|chùfā',
        '6|dádào|dǎ dǎo', '7|dǎtīng|dàtīng', '8|dàliàng|dǎliang', '9|dàyí|dàyī', '10|dāngshì|dāngshí') },
      { task: 'readafter', track: '13-2', page: 59, part: 1, items: [
        ...read('一声 + 四声', 'gong: jing ke hui', 'kai: zhan hui ke', 'bing: jiang kuair bian', 'tian: wai shu liang'),
        ...read('一声 + 二声', 'ying: xiong ming ling', 'gong: cheng ping ling', 'fen: cheng fan bie', 'qing: ming jie yun'),
      ] },
      { task: 'underline', track: '13-3', page: 60, part: 1, items: lines(
        'Tā huì zuò [jiān.dàn].',
        'Xuéshengmen [zhèng.zài] cāoliàn.',
        'Xiǎo Lǐ hé Xiǎo Zhāng [xǐ jié] yīnyuán.',
        'Tā shì yí gè [fēi.cháng] hǎo de rén.',
        'Wǒ xiǎng qù [gōng.diàn] kànkan.',
        '[Huān.yíng] nǐmen lái wǒmen xuéxiào.',
        'Nǐ yào nǎ zhǒng [jī.xíng]?',
        'Niǎo zài [tiān.shang/shàng] fēi.',
        'Jīntiān de wǎnhuì nǐ bù néng [tuī.cí].') },
      { task: 'picksent', track: '13-4', page: 60, part: 1, items: pairs(
        '1|Gè dì dàduō yǒu zhèyàng de xíguàn.|Gè dì dàdōu yǒu zhèyàng de xíguàn.',
        '2|Dāngshí wǒ bù lǐjiě tā de zuòfǎ.|Dànshì wǒ bù lǐjiě tā de zuòfǎ.',
        '3|Dàwèi gěi wǒ kànle yí gè chúfáng.|Dàwèi gěi wǒ kànle yí gè chǔfāng.',
        '4|Nàge xuéxiào hěn zhòngshì déyù.|Nàge xuéxiào hěn zhòngshì Déyǔ.',
        '5|Zǒngsuàn duǒguòle nàge nánguān.|Zǒngsuàn dùguòle nàge nánguān.',
        '6|Tā dīng de hěn jǐn.|Tā dìng de hěn jǐn.',
        '7|Yínháng suíshí kěyǐ duìfù.|Yínháng suíshí kěyǐ duìfu.',
        '8|Wǒ hái méi kàndào fāpiào.|Wǒ hái méi kàndào fābiǎo.') },
      { task: 'stress', track: '13-5', page: 61, part: 1, items: stress(
        'A: Shuí huì shuō Rìyǔ?', 'B: Zhāng Lì huì shuō Rìyǔ.',
        'A: Nǐ xǐ bu xǐhuan zhè běn shū?', 'B: Wǒ bù xǐhuan.',
        'A: Nǐ qù nǎr mǎi dōngxi?', 'B: Wǒ qù Shāngyè Dàshà mǎi.',
        'A: Màikè zhù bu zhù xuéxiào li?', 'B: Bú zhù, tā zhù xuéxiào wàibian.',
        'A: Shénme dìfang yǒu guǎnggào?', 'B: Dàochù dōu yǒu guǎnggào.').map((x, i) => ({ ...x, n: `${Math.floor(i / 2) + 1}${i % 2 ? 'B' : 'A'}` })) },
      { task: 'words', track: '13-6', page: 62, part: 2, items: [show('光盘 guāngpán', 'CD'), show('香水儿 xiāngshuǐr', 'perfume'), show('包 bāo', 'bag')] },
      { task: 'askquick', track: '13-7', page: 62, part: 2, items: free(10) },
      { task: 'talk', track: '13-8', page: 62, part: 2, items: site(FINAL_TALKS, 13, plain) },
      { task: 'tf', track: '13-9', page: 63, part: 2, items: tfs(
        '1|女的说西班牙语。|女的的同屋说西班牙语。|他们都不学汉语。|男的要找一个西班牙语老师。',
        '2|女的的包很旧。|男的觉得那个包太贵。|男的的旧包200块钱。|商店的这个包890块。|男的今天不买包。',
        '3|这是汉英词典。|汉英词典是小李的。|小李的同屋有一本英汉词典。',
        '4|这个箱子不太重。|女的要买轻点儿的箱子。|这儿没有轻点儿的箱子。') },
      { task: 'fill', track: '13-10', page: 64, part: 3, items: [
        gap('这个商店不太大，东西可不少。有_、书、本子、_，还有西药。同学们都来这儿买东西，星期天我和玛丽也来这儿买东西。我买了两瓶啤酒，玛丽买了一些_，还买了一张星期天的报纸和别的_。'),
      ] },
      { task: 'guess', track: '13-11', page: 64, part: 3, items: free(2) },
    ],
  },
  {
    n: 14, pages: '65–71', secs: [
      { task: 'heardword', track: '14-1', page: 65, part: 1, items: pairs(
        '1|yóujì|yóujú', '2|zhǔyì|zhù yì', '3|xiā xiě|xià xuě', '4|yìxiē|yíqiè', '5|dúzhí|dúzhě',
        '6|qīngxié|qǐng xiě', '7|fāyáng|fā yán', '8|bù quán|bǔquán', '9|máoyī|màoyì', '10|fā lǎn|fā lěng') },
      { task: 'readafter', track: '14-2', page: 65, part: 1, items: [
        ...read('三声 + 三声', 'ke: yi kou xi', 'ku: guo nao xiang', 'mei: man hao zhan', 'zheng: li gai dian'),
        ...read('二声 + 三声', 'hua: biao xue dao', 'hui: xiang fang qing', 'liang: hao cao shuang', 'miao: zhun pu xie'),
      ] },
      { task: 'underline', track: '14-3', page: 66, part: 1, items: lines(
        '[Hǎo.jiǔ] méi jiàn, shēntǐ hǎo ma?',
        'Hànyǔ [yǔ.fǎ] nán ma?',
        'Wǒ méiyǒu Hàn-Yīng [cí.diǎn].',
        'Nǐ [hái mǎi] bié de dōngxi ma?',
        'Nǐ chī [jǐ wǎn] mǐfàn?',
        'Wǒ yòng [máo.bǐ] xiě zì.',
        'Xiǎo Lǐ huì shuō [Fǎ.yǔ].',
        'Tiān’ān Mén de [huá.biǎo] hěn piàoliang.') },
      { task: 'picksent', track: '14-4', page: 66, part: 1, items: pairs(
        '1|Gēge gěi wǒ yì zhī bǐ.|Gēge gāi wǒ yì zhī bǐ.',
        '2|Zhè shì wǒmen de zhèngdàng fángwèi.|Zhè shì wǒmen de zhèngdàng fǎngwèn.',
        '3|Nàli de fēngsú fēicháng jīngrén.|Nàli de fēngsù fēicháng jīngrén.',
        '4|Chúle fúshì hái yǒu bié de dōngxi.|Chúle fùshí hái yǒu bié de dōngxi.',
        '5|Zhème dà de gēzi hěn shǎojiàn.|Zhème dà de gèzi hěn shǎojiàn.',
        '6|Xuéshengmen zuìjìn gāng kāi xué.|Xuéshengmen zuìjìn gāng huì xiě.',
        '7|Xiǎo chéngshì li méiyǒu gōngyǎn.|Xiǎo chéngshì li méiyǒu gōngyuán.',
        '8|Zhè liǎng gè cí de yòngfǎ shì xiāngtóng de.|Zhè liǎng gè cí de yòngfǎ shì xiāngtōng de.') },
      { task: 'answerstress', track: '14-5', page: 67, part: 1, items: free(8) },
      { task: 'words', track: '14-6', page: 67, part: 2, items: [show('电动车 diàndòngchē', 'electric scooter'), show('摩托车 mótuōchē', 'motorcycle'), show('胖 pàng', 'fat')] },
      { task: 'pickq', track: '14-7', page: 68, part: 2, items: [
        pick(1, '那个黑箱子重吗？', '那个箱子是什么颜色的？', '黑箱子里有什么？', '衣服在哪儿？'),
        pick(2, '你有中药吗？', '茶在哪儿？', '这些是茶还是中药？', '中药有颜色吗？'),
        pick(3, '你有哥哥吗？', '你家谁是律师？', '他们是谁？', '他们在哪儿？'),
        pick(4, '这些车是什么颜色的？', '那辆车是谁的？', '蓝车是你的还是红车是你的？', '你有蓝色的车吗？'),
        pick(5, '那是图书馆吗？', '图书馆的书好吗？', '图书馆新吗？', '哪本书是图书馆的？'),
        pick(6, '你最近好吗？', '你工作忙吗？', '能一起出去喝杯咖啡吗？', '我们明天见。'),
        pick(7, '买自行车还是电动车？', '这儿有自行车吗？', '自行车多少钱一辆？', '电动车在哪儿买？'),
        pick(8, '爱德华怎么样？', '爱德华在学校吗？', '爱德华是谁？', '爱德华身体怎么样？'),
        pick(9, '这是谁的手机？', '你有手机吗？', '这是你的手机吗？', '你的手机是不是新的？'),
        pick(10, '这是什么颜色？', '这个颜色怎么样？', '他喜欢什么颜色？', '你身体怎么样？'),
      ] },
      { task: 'talk', track: '14-8', page: 69, part: 2, items: [
        pick(1, '那个人是小李', '那个人是麦克', '那个人是小王', '小李的衣服是黑色的'),
        pick(2, '这个苹果是红的', '这个苹果是绿的', '这个苹果是黄的', '这不是苹果'),
        pick(3, '小张没有黑摩托车', '这辆摩托车是小张的', '小张的摩托车不是黑的', '这辆摩托车不是小张的'),
        pick(4, '女的不认识山田', '山田是女的的新朋友', '他们都不认识山田', '男的和山田是老朋友'),
        pick(5, '这不是小张的车', '女的认识小李的车', '小张和小李的车都在这儿', '小张没有车'),
        pick(6, '女的现在是律师', '男的不知道女的是做什么的', '女的换工作了', '女的喜欢她现在的工作'),
        pick(7, '给爸爸、妈妈买什么东西', '给爸爸买什么东西', '什么茶好', '买什么笔'),
        pick(8, '现在他们在张经理家', '有人打电话找张经理', '女的在办公室等张经理', '女的今天要见张经理'),
        pick(9, '麦克喜欢汉英词典', '麦克要一本英汉词典', '麦克给女的介绍词典', '他们不知道买什么词典'),
        pick(10, '他们一会儿喝咖啡', '他们先喝咖啡，再去学校', '女的不喜欢喝咖啡', '他们晚上喝咖啡'),
      ] },
      { task: 'fill', track: '14-9', page: 70, part: 2, items: [
        gap('谢觉东是一名_，他每天都很_，他觉得律师工作很累。朋友问他为什么不_一个工作，他说，他喜欢这个工作，工作很有意思。他觉得他的那辆车太_了，换了一辆新的，新车是_的，很漂亮。'),
      ], note: { ru: 'Края строк на фото срезаны: «工作很累», «工作很有意思» и «新车» восстановлены по смыслу.', en: 'The photo cuts the line ends: “工作很累”, “工作很有意思” and “新车” are restored from the context.' } },
      { task: 'guess', track: '14-10', page: 70, part: 2, items: ['1', '2', '3（1）', '3（2）'].map((n): Item => ({ k: 'free', n })) },
      { task: 'words', track: '14-11', page: 70, part: 3, items: [show('搬家 bān jiā', 'to move (house)'), show('那时候 nà shíhou', 'at that time')] },
      { task: 'tf', track: '14-12', page: 70, part: 3, items: tfs(
        '1|男的有自行车，女的没有。|男的喜欢绿颜色，女的不喜欢。|女的也要去买一辆这个颜色的自行车。',
        '2|男的最近工作很忙。|他现在有一个新家。|他的新家不大。|他给女的一个新电话号码。',
        '3|现在中国人每家都有一辆自行车。|男的家有三辆自行车。|男的不喜欢汽车。|现在男的有汽车。') },
    ],
  },
  {
    n: 15, pages: '72–78', secs: [
      { task: 'heardword', track: '15-1', page: 72, part: 1, items: pairs(
        '1|yǒngyuǎn|yǒuyuán', '2|gōngzī|gōngsī', '3|kōngjiān|kòngxián', '4|gǔ zhǎng|gùzhàng', '5|guà hào|guàhǎo',
        '6|hóu nián|hòunián', '7|qīngshuǐ|jǐng shuǐ', '8|jiā yóu|jiāyáo', '9|qīnjìn|qīngjìng', '10|qīxī|jíqí') },
      { task: 'readafter', track: '15-2', page: 72, part: 1, items: [
        ...read('四声 + 一声', 'lu: yin bian deng', 'ye: guang jian ying', 'xin: xin xiang xi', 'dian: deng ti ji'),
        ...read('一声 + 一声', 'jun: yi gong feng', 'san: ting shu tian', 'tian: jiao kong bian', 'kong: jian jun xu'),
      ] },
      { task: 'underline', track: '15-3', page: 73, part: 1, items: lines(
        'Tā àiren zài [yī.yuàn] gōngzuò.',
        'Tā Xīngqītiān bú qù [gōng.sī].',
        'Wǒ de [zhè.xiē] péngyou dōu hěn hǎo.',
        'Nǐ [zhī.dao/dào] tā shì shuí ma?',
        'Xiǎo Wáng bù xǐhuan chī [jī.dàn].',
        'Zhè shì [jīn.tiān] de bàozhǐ ma?',
        'Màikè shì Zhōngwén [fān.yì] ma?',
        'Wǒmen zuò [fēi.jī] qù Shànghǎi.',
        'Wáng lǎoshī shì [yī bān] de lǎoshī.',
        'Tóngxuémen yìqǐ tīng [yīn.yuè].') },
      { task: 'picksent', track: '15-4', page: 73, part: 1, items: pairs(
        '1|Tāmen jíshí huílai le.|Tāmen jǐ shí huílai de?',
        '2|Qǐng jièshào yíxià tiānqì.|Qǐng jièshào yíxià diànqì.',
        '3|Zhèli méiyǒu qìjié biànhuà.|Zhèli méiyǒu jìjié biànhuà.',
        '4|Tā xǐhuan shuì jiào.|Tā xǐhuan shuǐjiǎo.',
        '5|Luàn tíng chē de xiànxiàng jiǎnshǎo le.|Luàn tíng chē de xiànxiàng jiànxiào le.',
        '6|Wáng jiàoshòu zhēnbiéguo le.|Wáng jiàoshòu jiànbiéguo le.',
        '7|Zhè shuāng xuēzi shì dìdi de.|Zhè shuāng xiézi shì dìdi de.',
        '8|Wǒmen bǎ tā jiédào dàtīng.|Wǒmen bǎ tā jiēdào dàtīng.',
        '9|Wǒ yǐjīng jìnxíng le.|Wǒ yǐjīng jìn xīn le.',
        '10|Bié jùjué tā le.|Bié jǔjué tā le.') },
      { task: 'stress', track: '15-5', page: 74, part: 1, items: stress(
        '多少人在图书馆看书？', '全公司的人都不喜欢他。', '这个外贸公司有八百多人。', '北医三院是一家很有名的医院。',
        '这本画报大概是玛丽的。', '你有几个妹妹、几个弟弟？', '你有世界地图吗？', '王先生是我们公司的律师。',
        '小王，你有没有张经理家的电话？', '那个公司没有外国职员。') },
      { task: 'words', track: '15-6', page: 75, part: 2, items: [
        show('拼音 pīnyīn', 'pinyin, the phonetic system for transcribing Chinese characters'), show('照相机 zhàoxiàngjī', 'camera'),
        show('世界 shìjiè', 'world'), show('地图 dìtú', 'map'), show('大约 dàyuē', 'approximately'), show('服装 fúzhuāng', 'clothing'),
      ] },
      { task: 'sentence', track: '15-7', page: 75, part: 2, items: [
        pick(1, '外国公司', '在家', '外贸公司', '他不工作'),
        pick(2, '那家公司有20个外国员工', '那家公司有25个员工', '那家公司有25个外国员工', '那是一家中国公司'),
        pick(3, '姐姐是大夫', '姐姐在公司工作', '姐姐在医院工作', '说话人在医院工作'),
        pick(4, '他们班没有人说法语', '他们班的人都说英语', '他们只说法语', '他们班有一个人说法语'),
        pick(5, '“我”的照片不多', '每张照片麦克都有', '麦克的照片很多', '这不是“我”的照片'),
        pick(6, '1020个', '1050个', '990个', '30个'),
        pick(7, '三口', '四口', '五口', '六口'),
        pick(8, '有的欧洲学生不会汉字', '有些欧洲学生来中国学汉字', '欧洲学生都不学汉字', '他们拼音和汉字都学'),
        pick(9, '有人要玛丽公司的电话', '玛丽不认识麦克的家', '麦克要玛丽的电话', '有人要玛丽家的电话'),
        pick(10, '韩国', '日本', '欧洲', '美国'),
      ] },
      { task: 'talk', track: '15-8', page: 76, part: 2, items: [
        pick(1, '她有两个姐姐', '两个姐姐都在北京', '她和姐姐在北京', '姐姐都不在家'),
        pick(2, '这儿有一个小照相机', '两个照相机一个大，一个小', '男的没有照相机', '大照相机是女的的'),
        pick(3, '在医院', '在学校', '在公司', '在银行'),
        pick(4, '男的没有世界地图', '男的有两本世界地图', '男的喜欢这本地图', '他们现在在书店'),
        pick(5, '女的学校学生有一万名', '男的学校大概有两万名学生', '女的学校学生多，男的学校学生少', '女的学校有1500个学生'),
        pick(6, '男的是外贸公司的经理', '他是公司员工', '他的公司不卖日用品', '他们公司只卖衣服'),
        pick(7, '女的有27本书', '这些书不都是女的的', '这些书不知道是谁的', '这些书都是朋友的'),
        pick(8, '女的想买一件红衣服', '他们喜欢这个商店的衣服', '两个人都不喜欢红色衣服', '他们只去一个商店'),
        pick(9, '在图书馆', '在学校', '在房间', '在书店'),
        pick(10, '那个经理是张东的大学同学', '张东是外贸公司的经理', '张东和女的是大学同学', '张东不认识那个经理'),
      ] },
      { task: 'guess', track: '15-9', page: 77, part: 2, items: free(1) },
      { task: 'words', track: '15-10', page: 77, part: 3, items: [show('丈夫 zhàngfu', 'husband'), show('累 lèi', 'tired'), show('常常 chángcháng', 'often')] },
      { task: 'tf', track: '15-11', page: 77, part: 3, items: tfs(
        '1|男的的女朋友很漂亮。|男的和他的女朋友刚认识。|男的和玛丽是大学同学。|男的和他女朋友都是大夫。',
        '2|小李的爱人常常做饭。|小李下午不工作。|小李的爱人是老师。|女的现在没有丈夫。',
        '3|小王不认识女的的哥哥。|女的的哥哥认识小王。|小王和女的都在北京外贸公司工作。|女的的哥哥是那个公司的经理。') },
      { task: 'answer', track: '15-12', page: 78, part: 3, items: free(4) },
      { task: 'fill', track: '15-13', page: 78, part: 3, items: [
        gap('这是我哥哥全家的照片。这是我哥哥，这是他爱人和他们的孩子。我哥哥在一家_工作。这家公司很大，有_多人。公司里有很多_，还有中国人和_。他们有的说日语，有的说英语，我哥哥说日语。他工作很忙，常常去日本和_。哥哥的爱人在图书馆工作，她不太忙。'),
      ] },
    ],
  },
];

/* ---------- answer key ---------- */

/** A section with the book's answers (listening-book-keys.ts) filled in. */
export function keyed(sec: Section): Section & { keyNote?: { ru: string; en: string } } {
  const K = KEYS[sec.track];
  if (!K) return sec;
  const items = sec.items.map((it, i): Item => {
    const k = K.items[i];
    if (!k) return it;
    if ('gap' in k && it.k === 'gap') return { ...it, key: k.gap.split(','), note: k.note ?? it.note };
    if ('pick' in k && it.k === 'pick') return { ...it, a: k.pick };
    if ('tf' in k && it.k === 'tf') return { ...it, a: k.tf };
    if ('py' in k && it.k === 'tone') return { k: 'tone', py: k.py, key: true };
    if ('say' in k && it.k === 'free') return { ...it, a: k.say, open: k.open };
    if ('stress' in k && it.k === 'stress') return { ...it, a: k.stress };
    return it;
  });
  return { ...sec, items, keyNote: K.note };
}

/* ---------- tones ---------- */

const MARKS: Record<string, number> = { '̄': 1, '́': 2, '̌': 3, '̀': 4 };
/** Tone of one written syllable: 1–4, or 5 for none. */
export const toneOfSyl = (s: string) => { for (const ch of s.normalize('NFD')) if (MARKS[ch]) return MARKS[ch]; return 5; };
export const bare = (s: string) => s.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC');

/** A tone task as printed: syllables to mark and the glue between them. */
export interface Syl { text: string; tones: number[] }
export type Piece = string | Syl;

/** "fā.fèn-tú.qiáng" → syllables (each with the tones it accepts) and joiners. */
export function splitTones(py: string): Piece[] {
  const out: Piece[] = [];
  for (const part of py.split(/([.\s\-’']+)/)) {
    if (!part) continue;
    if (/^[.\s\-’']+$/.test(part)) { const glue = part.replace(/\./g, ''); if (glue) out.push(glue); continue; }
    const alts = part.split('/');
    // "zhù.zài/zai": the alternative after the slash is for this syllable only.
    out.push({ text: bare(alts[0]), tones: alts.map(toneOfSyl) });
  }
  return out;
}

/** A sentence with [underlined] parts → plain text and tone pieces. */
export function splitLine(text: string): (string | { u: Piece[] })[] {
  return text.split(/(\[[^\]]+\])/).filter(Boolean).map((x) => (x.startsWith('[') ? { u: splitTones(x.slice(1, -1)) } : x));
}

export const BOOK_URL = 'http://www.blcup.com/MobileResSeries?rid=80cc9b94-f95a-4423-bd42-8af592efdc9f';
