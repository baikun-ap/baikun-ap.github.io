import { toneOfSyl } from './listening-book';

/**
 * Two-syllable words for the tone ear trainer, all from 《汉语听力教程》
 * Book 1, lessons 8–15: the minimal pairs of the pronunciation tasks and the
 * 听后跟读 tone-pair sets. Words with a neutral tone, erhua or a reading the
 * browser voice tends to get wrong (调, 将, 数, 壳…) are left out.
 *
 * `heard` is what the ear gets: written 3 + 3 is said 2 + 3.
 */

export type T4 = 1 | 2 | 3 | 4;
export interface ToneWord { zh: string; py: string; syl: [string, string]; written: [T4, T4]; heard: [T4, T4]; lesson: number }

const ROWS: [number, string][] = [
  [8, '歌厅 gē tīng|客厅 kè tīng|借口 jiè kǒu|结构 jié gòu|快速 kuài sù|归宿 guī sù|共同 gòng tóng|空投 kōng tóu|鼓励 gǔ lì|苦力 kǔ lì|挡驾 dǎng jià|躺下 tǎng xià|贪图 tān tú|单独 dān dú|团结 tuán jié|断绝 duàn jué|退伍 tuì wǔ'],
  [8, '卫国 wèi guó|外国 wài guó|北部 běi bù|摆布 bǎi bù|耐心 nài xīn|内心 nèi xīn|奶油 nǎi yóu|没有 méi yǒu|白天 bái tiān|中药 zhōng yào|政要 zhèng yào|没空 méi kòng|易懂 yì dǒng|松子 sōng zǐ|小村 xiǎo cūn|小葱 xiǎo cōng'],
  [9, '发音 fā yīn|话音 huà yīn|欢迎 huān yíng|反映 fǎn yìng|欢呼 huān hū|普通 pǔ tōng|浮动 fú dòng|辅导 fǔ dǎo|公费 gōng fèi|工会 gōng huì|正式 zhèng shì|盛事 shèng shì|容易 róng yì|猎人 liè rén'],
  [9, '优先 yōu xiān|优选 yōu xuǎn|全部 quán bù|前部 qián bù|研修 yán xiū|艰险 jiān xiǎn|捐款 juān kuǎn|省略 shěng lüè|决定 jué dìng|确定 què dìng|结束 jié shù|解决 jiě jué|节约 jié yuē'],
  [10, '要求 yāo qiú|悠久 yōu jiǔ|洗脚 xǐ jiǎo|喜酒 xǐ jiǔ|教室 jiào shì|就是 jiù shì|支票 zhī piào|直角 zhí jiǎo|六天 liù tiān|信任 xìn rèn|运行 yùn xíng|引擎 yǐn qíng|群情 qún qíng|进行 jìn xíng|人群 rén qún|人均 rén jūn|运输 yùn shū'],
  [11, '去年 qù nián|去皮 qù pí|破门 pò mén|破床 pò chuáng|饭前 fàn qián|饭局 fàn jú|犯难 fàn nán|纪元 jì yuán|寄钱 jì qián|寄回 jì huí|健全 jiàn quán|见习 jiàn xí'],
  [11, '看我 kàn wǒ|看景 kàn jǐng|敬酒 jìng jiǔ|敬礼 jìng lǐ|竟敢 jìng gǎn|面粉 miàn fěn|面点 miàn diǎn|面饼 miàn bǐng|像鬼 xiàng guǐ|向往 xiàng wǎng|像马 xiàng mǎ'],
  [12, '阖家 hé jiā|合拍 hé pāi|核心 hé xīn|平安 píng ān|平均 píng jūn|平分 píng fēn|前天 qián tiān|前瞻 qián zhān|前襟 qián jīn|白烟 bái yān|白花 bái huā'],
  [12, '拿笔 ná bǐ|拿纸 ná zhǐ|拿起 ná qǐ|杨柳 yáng liǔ|阳伞 yáng sǎn|扬土 yáng tǔ|全奖 quán jiǎng|全体 quán tǐ|泉眼 quán yǎn|旋转 xuán zhuǎn|悬赏 xuán shǎng|玄武 xuán wǔ'],
  [13, '恭敬 gōng jìng|攻克 gōng kè|开战 kāi zhàn|开会 kāi huì|开课 kāi kè|兵变 bīng biàn|天外 tiān wài|天亮 tiān liàng'],
  [13, '英雄 yīng xióng|英明 yīng míng|英灵 yīng líng|工程 gōng chéng|公平 gōng píng|工龄 gōng líng|分成 fēn chéng|纷繁 fēn fán|分别 fēn bié|清明 qīng míng|清洁 qīng jié|青云 qīng yún'],
  [14, '可以 kě yǐ|可口 kě kǒu|可喜 kě xǐ|苦果 kǔ guǒ|苦恼 kǔ nǎo|苦想 kǔ xiǎng|美满 měi mǎn|美好 měi hǎo|美展 měi zhǎn|整理 zhěng lǐ|整改 zhěng gǎi|整点 zhěng diǎn'],
  [14, '华表 huá biǎo|滑雪 huá xuě|滑倒 huá dǎo|良好 liáng hǎo|粮草 liáng cǎo|凉爽 liáng shuǎng|回想 huí xiǎng|回访 huí fǎng|回请 huí qǐng|瞄准 miáo zhǔn|苗圃 miáo pǔ|描写 miáo xiě'],
  [15, '录音 lù yīn|路边 lù biān|路灯 lù dēng|夜光 yè guāng|夜间 yè jiān|夜莺 yè yīng|信心 xìn xīn|信箱 xìn xiāng|信息 xìn xī|电灯 diàn dēng|电梯 diàn tī|奠基 diàn jī'],
  [15, '军医 jūn yī|军工 jūn gōng|军风 jūn fēng|三厅 sān tīng|三叔 sān shū|三天 sān tiān|天骄 tiān jiāo|天空 tiān kōng|天边 tiān biān|空间 kōng jiān|空军 kōng jūn|空虚 kōng xū'],
];

const seen = new Set<string>();
export const TONE_WORDS: ToneWord[] = ROWS.flatMap(([lesson, row]) => row.split('|').flatMap((cell): ToneWord[] => {
  const [zh, a, b] = cell.trim().split(/\s+/);
  if (seen.has(zh)) return [];
  seen.add(zh);
  const written = [toneOfSyl(a), toneOfSyl(b)] as [T4, T4];
  const heard: [T4, T4] = written[0] === 3 && written[1] === 3 ? [2, 3] : written;
  return [{ zh, syl: [a, b], py: `${a}${/^[aeoāáǎàēéěèōóǒò]/.test(b) ? '’' : ''}${b}`, written, heard, lesson }];
}));
