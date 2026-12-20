/**
 * Answer key for the blank workbook in listening-book.ts: 《汉语听力教程》
 * (3rd ed.) Book 1, lessons 8–15, copied from the book's own 文本与答案
 * (recording texts and answers) pages. One entry per recording number; the
 * list follows the section's items in order, `null` leaves an item as it is.
 *
 * - gap: "a,b" — one answer per blank; "a/b" accepts either;
 * - pick: option index (A = 0), written as a letter string with `abcd()`;
 * - tf: true/false, written as ✓/✗ with `tfk()`;
 * - tone: `{ py }` — the syllables with their tones, for an unmarked item;
 * - free: `{ say }` is marked (normalized match); `{ say, open: true }` is a
 *   model answer, shown after checking but not marked;
 * - stress: `{ stress }` — the stressed words (characters for Chinese lines).
 */

export type Key =
  | { gap: string; note?: string }
  | { pick: number }
  | { tf: boolean }
  | { py: string }
  | { say: string; open?: true }
  | { stress: string[] }
  | null;

export interface SectionKey { items: Key[]; note?: { ru: string; en: string } }

const fin = (...xs: string[]): Key[] => xs.map((gap) => ({ gap }));
const abcd = (s: string): Key[] => [...s].map((c) => ({ pick: 'ABCD'.indexOf(c) }));
const tfk = (s: string): Key[] => [...s.replace(/\s/g, '')].map((c) => ({ tf: c === '✓' }));
const say = (...xs: string[]): Key[] => xs.map((x) => ({ say: x }));
const open = (...xs: string[]): Key[] => xs.map((x) => ({ say: x, open: true }));
const stress = (...xs: string[][]): Key[] => xs.map((x) => ({ stress: x }));
const only = (n: number, at: Record<number, Key>): Key[] => Array.from({ length: n }, (_, i) => at[i] ?? null);

export const KEYS: Record<string, SectionKey> = {
  /* ---------- lesson 8 ---------- */
  '8-2': { items: fin('èi,ài', 'ái,èi', 'ēi,ái', 'ǎi,éi', 'ún,óng', 'ùn,òng', 'ūn,ōng', 'ěi,ǎi', 'uài,uì', 'ài,èi', 'ái,ěi', 'ōng,èng', 'ǒng,ěng', 'ūn,ōng') },
  '8-3': { items: only(14, { 0: { py: 'chū.rù-wú.zǔ' } }) },
  '8-4': { items: say('xǐhuan', 'kāfēi', 'lǜchá', 'huāchá', 'wūlóngchá', 'júhuāchá', 'bīngshuǐ', 'báishuǐ', 'kuàngquánshuǐ', 'bīngjīlíng', 'xuěgāo', 'kělè') },
  '8-7': { items: abcd('BBBCDACDBB') },
  '8-8': { items: abcd('CBBDCCADAD') },
  '8-9': { items: abcd('CDCCA') },
  '8-10': { items: say('白酒', '山田和玛丽') },

  /* ---------- lesson 9 ---------- */
  '9-1': { items: only(10, {
    3: { gap: 'zh,sh', note: '正式 — 盛事' }, 4: { gap: 'r,sh', note: '猎人 — 劣绅' },
    8: { gap: 'r,zh', note: '容易 — 中意' }, 9: { gap: 'zh,r', note: '这么 — 热吗' },
  }) },
  '9-2': { items: fin('iān,uǎn', 'uán,án', 'üè,iè', 'ié,ué', 'uán,ián', 'iān,uān', 'ué,uè', 'ué,uē') },
  '9-6': { items: abcd('BCBADDAABC') },
  '9-7': { items: abcd('ACCBCDBABC') },
  '9-8': { items: say('rénmín', 'rénmínbì', 'měiyuán', 'yíhuìr', 'xiānsheng', 'bú kèqi', 'xiǎojiě', 'túshūguǎn', 'qiānbǐ', 'duìhuànlǜ', 'jiāojuǎnr', 'jīdàntāng') },
  '9-9': { items: say('4.5', '3', '4.2', '4.5', '78', '88', '9', '9', '8.4', '18', '78', '88') },

  /* ---------- lesson 10 ---------- */
  '10-1': { items: fin('āo,ōu', 'iào,iù', 'iāo,iū', 'ìn,ùn', 'īn,ún', 'ún,ūn', 'iǎo,iǔ', 'iào,iǎo', 'iáo,iù', 'ùn,ǐn', 'ún,ìn', 'ìn,ùn') },
  '10-2': { items: abcd('BABAAABBAB') },
  '10-5': { items: tfk('✗✓✓✓✓✗✗✗') },
  '10-6': { items: abcd('BBDCCADBCD') },
  '10-7': { items: abcd('BBACABACBA') },
  '10-9': { items: open('去中国银行。', '花了十三块四，买了四斤水果。', '在银行工作。') },
  '10-10': { items: abcd('BAABBABBBA') },

  /* ---------- lesson 11 ---------- */
  '11-1': { items: abcd('BBABBAAABB') },
  '11-4': { items: stress(['kànguo'], ['Shuí'], ['jǐ'], ['xīn'], ['bù'], ['Zuótiān', 'jīntiān'], ['zài', 'nǎr'], ['Lìli'], ['liǎng', 'sān']) },
  '11-5': { items: open('你们学校里有一个什么银行？', '王记者是谁的朋友？', '你有他的电话号码吗？', '那种水果叫什么？', '他们在不在？', '这些都是你的同学吗？', '哪位是王教授？', '这是哪国的水果？') },
  '11-6': { items: open('对不起，我不知道张老师的，我知道王老师的。', '不是，他是我姐姐的朋友。', '王老师住3号楼。', '李老师的办公室是105号。', '这是王先生的家。',
    '我的房间是230号。', '他在1207班。', '我住4门9号。', '这是我弟弟的手机。', '不是，我的手机号码是13911234675。') },
  '11-7': { items: abcd('CCBBCACCCB') },
  '11-8': { items: abcd('BCDC') },
  '11-9': { items: say('王老师的家') },

  /* ---------- lesson 12 ---------- */
  '12-1': { items: abcd('ABBAABBBAA') },
  '12-4': { items: stress(['shuí'], ['jīngjì', 'màoyì'], ['nǎge'], ['Nàli', 'nǎli'], ['jiāli'], ['méi'], ['Zhèxiē'], ['bú'], ['Tāmen', 'liǎ'], ['bàngōngshì', 'ménpái']) },
  '12-5': { items: abcd('AABBABABAA') },
  '12-7': { items: open('小张是谁的秘书？', '张文是谁？', '“你们”做什么？', '李老师的妹妹是哪国留学生？', '他住几号楼？', '他家谁是大夫？', '哪个班是李老师的班？', '“我们”先去哪儿？', '这个学校的老师都是中国人吗？', '谁是护士？') },
  '12-8': { items: abcd('CCDACBAABD'), note: {
    ru: 'Скобка с ответом на диалог 10 на фото книги видна наполовину (похоже на D, и это сходится с текстом диалога).',
    en: 'The answer bracket of dialogue 10 is half hidden in the photo of the book (it looks like D, which fits the dialogue).' } },
  '12-9': { items: tfk('✗✗✓✓ ✓✓✓✗') },
  '12-10': { items: fin('律师,工程师', '都是', '啤酒', '校长', '换钱', '等一下儿/等一下') },

  /* ---------- lesson 13 ---------- */
  '13-1': { items: abcd('BABABAABBB') },
  '13-4': { items: abcd('ABBABAAB') },
  '13-5': { items: stress(['Rìyǔ'], ['Zhāng', 'Lì'], ['xǐ', 'xǐhuan'], ['bù'], ['nǎr'], ['Shāngyè', 'Dàshà'], ['zhù'], ['Bú', 'wàibian'], ['Shénme'], ['Dàochù']) },
  '13-7': { items: open('箱子里有什么？', '中药怎么样？', '小李有什么？', '这是你的书吗？', '日用品放哪儿？书放哪儿？', '箱子重不重？', '这是谁的词典？', '黑的是茶叶吗？', '这是什么光盘？', '你为什么要去买衣服？') },
  '13-8': { items: abcd('BCABCDABBB') },
  '13-9': { items: tfk('✓✓✗✓ ✗✓✗✓✓ ✗✓✓ ✗✓✓') },
  '13-10': { items: fin('衣服,伞,日用品,东西') },
  '13-11': { items: say('优盘', '箱子') },

  /* ---------- lesson 14 ---------- */
  '14-1': { items: abcd('BBBABBAAAB') },
  '14-4': { items: abcd('AABABABA') },
  '14-5': { items: open('新车。/ 旧车。', '是。/ 不是。', '是。/ 不是。', '星期一 / ……', '是不太好。/ 挺好的。', '语法 / 发音比较难。', '行。/ 还是听旧的吧。', '在。/ 不在。') },
  '14-7': { items: abcd('ACBCDCAACB') },
  '14-8': { items: abcd('CBDBACADCD'), note: {
    ru: 'Ответы 7–10 на фото книги скрыты сгибом страницы; они выбраны по тексту диалогов из книги.',
    en: 'Answers 7–10 are hidden by the page curl in the photo of the book; they are taken from the book’s dialogue texts.' } },
  '14-9': { items: fin('律师,忙,换,旧,蓝色') },
  '14-10': { items: [{ say: '胖' }, { say: '四种颜色，两种水果。', open: true }, { say: '小黄' }, { say: '小黄不买黄的，小红不买红的。', open: true }] },
  '14-12': { items: tfk('✓✗✓ ✗✓✗✓ ✗✗✗✓') },

  /* ---------- lesson 15 ---------- */
  '15-1': { items: abcd('ABAAABAABB') },
  '15-4': { items: abcd('AABAABABAA') },
  '15-5': { items: stress(['多', '少', '人'], ['全', '公', '司'], ['八', '百'], ['很', '有', '名'], ['大', '概'], ['几', '个'], ['世', '界'], ['律', '师'], ['家'], ['外', '国']) },
  '15-7': { items: abcd('CBCDBCCADB') },
  '15-8': { items: abcd('ABACCABCDA') },
  '15-9': { items: say('1800') },
  '15-11': { items: tfk('✓✗✗✓ ✗✓✗✓ ✗✓✗✓') },
  '15-12': { items: open('女的的丈夫。', '不大，有十几个人。', '因为律师事务所的工作很忙。', '还可以。') },
  '15-13': { items: fin('外贸公司,1100,日本人,韩国人,别的国家') },
};
