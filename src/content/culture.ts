import type { MicroQ } from './micro';

/**
 * Chinese Culture final (8 January). No textbook was named, so the topics
 * follow the usual course for international students in China, 中国概况 /
 * 中国文化概况 ("China Panorama"): land and people, history, thought,
 * language, literature, arts, science and medicine, festivals, food and tea,
 * architecture, customs, modern China. The notes and questions are written
 * for this site from general knowledge, not copied from a book. Questions are
 * in English, as in an English-taught course, with a Russian gloss.
 */

export interface Bi { ru: string; en: string }
export interface Term { zh: string; py: string; en: string; ru: string }
export interface CultureTopic {
  id: string;
  zh: string;
  title: Bi;
  facts: Bi[];
  terms: Term[];
  questions: MicroQ[];
  /** Built on the course's own slides (SCUT 中国文化概况), not only on the usual syllabus. */
  slides?: boolean;
}

const f = (ru: string, en: string): Bi => ({ ru, en });
const tm = (zh: string, py: string, en: string, ru: string): Term => ({ zh, py, en, ru });
/** One question: options with the right one first; they are kept in this order, so `a` says which is right. */
const q = (id: string, text: string, ru: string, options: string[], a: number, explain: string): MicroQ => ({ id, q: text, ru, options, answer: a, explain });

export const CULTURE: CultureTopic[] = [
  {
    id: 'clothing', zh: '衣', slides: true, title: f('Китайская одежда', 'Chinese clothing'),
    facts: [
      f('Лекция из трёх частей: 1) развитие китайской одежды; 2) её отличительные черты — шёлк и вышивка; 3) типичные костюмы.', 'The lecture has three parts: 1) the development of Chinese clothing; 2) its distinct features — silk and embroidery; 3) typical Chinese costumes.'),
      f('Ханьфу 汉服 — традиционная одежда ханьцев: запахнутый воротник 交领, запах на правую сторону 右衽 (как буква «y»), широкие рукава, пояс. ★ История ханьфу — более 3000 лет (по преданию — со времён Жёлтого императора). Обычай: с приходом новой династии меняли стиль одежды народа. При Цин — маньчжурская одежда: халат 长袍, куртка магуа 马褂.', 'Hanfu 汉服 is the traditional dress of the Han: a crossed collar 交领 closing to the right 右衽 (a “y” shape), wide sleeves, a sash. ★ Hanfu has a history of more than 3,000 years (by tradition, from the Yellow Emperor). Custom: when a new dynasty was established, the style of the people’s clothes was changed. Under the Qing — Manchu dress: the long gown 长袍 and the magua jacket 马褂.'),
      f('Шёлк 丝绸: Китай — родина шёлка. Легенда: Лэйцзу 嫘祖, жена Жёлтого императора, научила разводить шелкопряда. ★ Родина шёлка (ответ преподавателя): Сучжоу 苏州 / Ханчжоу 杭州 — низовья Янцзы. В тесте с вариантами Guangzhou / Suzhou / Beijing / Shanghai — Suzhou.', 'Silk 丝绸: China is the home of silk. Legend: Leizu 嫘祖, wife of the Yellow Emperor, taught people to raise silkworms. ★ The home of silk (the teacher’s answer): Suzhou 苏州 / Hangzhou 杭州, on the lower Yangtze. In the test with Guangzhou / Suzhou / Beijing / Shanghai — Suzhou.'),
      f('Как делают шёлк: шелкопряд ест листья шелковицы 桑叶 → плетёт кокон → коконы варят (размягчить и убить куколку) → разматывают нить → скручивают в пряжу → красят → ткут. ★ С одного кокона разматывается около 1000 метров нити.', 'How silk is made: silkworms eat mulberry leaves 桑叶 → spin cocoons → the cocoons are boiled (to soften them and kill the pupa) → the filament is unwound (reeled) → twisted into thread → dyed → woven. ★ About 1,000 metres of silk can be unwound from one cocoon.'),
      f('Шёлковый путь 丝绸之路: торговый путь из Чанъаня (Сиань) через Центральную Азию до Средиземноморья, открыт при Хань (Чжан Цянь). Название придумал немецкий географ Фердинанд фон Рихтгофен в 1877.', 'The Silk Road 丝绸之路: a trade route from Chang’an (Xi’an) across Central Asia to the Mediterranean, opened under the Han (Zhang Qian). The name was coined by the German geographer Ferdinand von Richthofen in 1877.'),
      f('Вышивка 刺绣 — ремесло: цветы, птицы, пейзажи на шёлке; ей больше 2000 лет, у разных регионов и народов свой стиль. ★ Четыре самые известные: сучжоуская 苏绣 — тонкие стежки; сычуаньская 蜀绣 — простота; хунаньская 湘绣 — богатые цвета; гуандунская 粤绣 — сложные узоры.', 'Embroidery 刺绣 is a handicraft of flowers, birds and scenery on silk; it dates back over 2,000 years and has distinct regional and ethnic styles. ★ The four most famous: Suzhou 苏绣 — delicate stitches; Sichuan 蜀绣 — simplicity; Hunan 湘绣 — rich colours; Guangdong 粤绣 — complicated patterns.'),
      f('★ Френч-«чжуншань» 中山装 (Chinese tunic suit) — форма, которую любил носить и советовал всем д-р Сунь Ятсен 孙中山. Революция 1911 под его руководством свергла Цин и основала Китайскую Республику; члены Гоминьдана предложили сменить национальный костюм. Сунь взял за основу повседневную одежду, распространённую в Гуандуне, с изменениями. Френч и сегодня надевают на официальные мероприятия (руководители страны — на парады и церемонии). Символы (часто спрашивают): 4 кармана — 4 добродетели 礼义廉耻, 5 пуговиц спереди — 5 ветвей власти, 3 пуговицы на рукаве — «Три народных принципа» 三民主义.', '★ The Chinese tunic suit 中山装 was a uniform that Dr. Sun Yat-sen 孙中山 liked to wear and recommended to the whole country. The 1911 Revolution he led overthrew the Qing and founded the Republic of China; members of his Kuomintang proposed a change to the national costume. Dr. Sun favoured the casual dress prevalent in Guangdong, with certain modifications. Tunic suits are still worn on formal occasions today (state leaders at parades and ceremonies). Symbols (often asked): 4 pockets — the 4 virtues 礼义廉耻, 5 front buttons — the 5 branches of government, 3 cuff buttons — the Three Principles of the People 三民主义.'),
      f('★ Ципао 旗袍: его «зародыш» — длинный халат маньчжурских «знамённых» женщин 旗人 эпохи Цин, т. е. народ — маньчжуры; современный облегающий вид — Шанхай 1920–30-х: высокий воротник, разрезы по бокам. Таншуан 唐装 — куртка со стоячим воротником и пуговицами-узелками 盘扣, выросла из цинского магуа; «Тан» — от «танских людей» (так называли китайцев за границей); прославилась на саммите АТЭС 2001 в Шанхае.', '★ The qipao 旗袍 (cheongsam): its “embryo” is the long gown of Manchu “banner” women 旗人 of the Qing — the ethnic group is the Manchu; its modern fitted form comes from 1920s–30s Shanghai: high collar, side slits. The Tang suit 唐装 is a jacket with a mandarin collar and knot buttons 盘扣, developed from the Qing magua; “Tang” refers to “Tang people”, a name for Chinese abroad; it became famous at the 2001 APEC summit in Shanghai.'),
    ],
    terms: [
      tm('汉服', 'Hànfú', 'Hanfu, Han clothing', 'ханьфу'),
      tm('丝绸', 'sīchóu', 'silk', 'шёлк'),
      tm('刺绣', 'cìxiù', 'embroidery', 'вышивка'),
      tm('苏绣', 'Sūxiù', 'Suzhou embroidery', 'сучжоуская вышивка'),
      tm('湘绣', 'Xiāngxiù', 'Hunan embroidery', 'хунаньская вышивка'),
      tm('蜀绣', 'Shǔxiù', 'Sichuan embroidery', 'сычуаньская вышивка'),
      tm('粤绣', 'Yuèxiù', 'Guangdong embroidery', 'гуандунская вышивка'),
      tm('中山装', 'Zhōngshān zhuāng', 'Chinese tunic suit', 'френч чжуншань'),
      tm('旗袍', 'qípáo', 'qipao, cheongsam', 'ципао'),
      tm('唐装', 'Tángzhuāng', 'Tang suit', 'таншуан'),
    ],
    questions: [
      q('cul-cl-1', 'The Chinese tunic suit 中山装 was a uniform that ___ liked to wear and recommended to the people of the country.', 'Френч 中山装 любил носить и советовал всем…', ['Mao Zedong', 'Dr. Sun Yat-sen', 'Emperor Qianlong', 'Deng Xiaoping'], 1, 'Zhongshan 中山 is Sun Yat-sen’s name — 孙中山. (On the slide this name is highlighted.)'),
      q('cul-cl-2', 'The 1911 Revolution led by Dr. Sun Yat-sen…', 'Революция 1911 под руководством Сунь Ятсена…', ['overthrew the Ming and founded the Qing', 'overthrew the Qing and founded the Republic of China', 'founded the People’s Republic', 'ended the Opium War'], 1, 'Xinhai Revolution: end of the Qing, Republic of China from 1912.'),
      q('cul-cl-3', 'For the tunic suit, Dr. Sun favoured the casual dress prevalent in which province, with modifications?', 'Повседневную одежду какой провинции Сунь взял за основу френча?', ['Zhejiang', 'Guangdong', 'Sichuan', 'Shandong'], 1, 'Guangdong — Sun Yat-sen was himself from Xiangshan (Zhongshan), Guangdong.'),
      q('cul-cl-4', 'In ancient China, when a new dynasty was established, it was customary to…', 'В древнем Китае при установлении новой династии было принято…', ['move the capital to Xi’an', 'change the style of the people’s clothes', 'ban silk', 'rewrite the Analects'], 1, 'A new dynasty marked itself with a new dress style.'),
      q('cul-cl-5', 'Which is NOT one of the four most famous types of Chinese embroidery?', 'Что НЕ входит в четыре знаменитые вышивки?', ['Suzhou 苏绣', 'Hunan 湘绣', 'Beijing 京绣', 'Guangdong 粤绣'], 2, 'The four: Sichuan 蜀绣, Suzhou 苏绣, Hunan 湘绣 and Guangdong 粤绣.'),
      q('cul-cl-6', 'Suzhou embroidery 苏绣 is famous for its…', 'Сучжоуская вышивка 苏绣 знаменита…', ['simplicity', 'delicate stitches', 'rich colours', 'complicated patterns'], 1, 'Sichuan — simplicity; Suzhou — delicate stitches; Hunan — rich colours; Guangdong — complicated patterns.'),
      q('cul-cl-7', 'Hunan embroidery 湘绣 is famous for its…', 'Хунаньская вышивка 湘绣 знаменита…', ['rich colours', 'simplicity', 'delicate stitches', 'gold thread only'], 0, 'Hunan — rich colours.'),
      q('cul-cl-8', 'Guangdong embroidery 粤绣 is famous for its…', 'Гуандунская вышивка 粤绣 знаменита…', ['simplicity', 'delicate stitches', 'complicated patterns', 'black-and-white style'], 2, 'Guangdong — complicated patterns.'),
      q('cul-cl-9', 'Sichuan embroidery 蜀绣 is famous for its…', 'Сычуаньская вышивка 蜀绣 знаменита…', ['simplicity', 'rich colours', 'complicated patterns', 'delicate stitches'], 0, 'Sichuan — simplicity.'),
      q('cul-cl-10', 'Chinese embroidery dates back…', 'Китайской вышивке…', ['about 200 years', 'about 500 years', 'over 2,000 years', 'only to the Qing dynasty'], 2, 'Over 2,000 years, with distinct regional and ethnic characteristics.'),
      q('cul-cl-11', 'Silkworms feed on the leaves of…', 'Шелкопряд питается листьями…', ['the tea plant', 'the mulberry tree', 'bamboo', 'the lotus'], 1, 'Mulberry 桑 leaves; then the worm spins its cocoon.'),
      q('cul-cl-12', 'Which order of silk-making is right?', 'Какой порядок изготовления шёлка верный?', ['cocoon → boil → unwind the thread → weave', 'weave → boil → cocoon → dye', 'unwind → cocoon → boil → weave', 'boil the leaves → spin → cocoon'], 0, 'Raise silkworms → cocoons → boil → reel (unwind) → twist → dye → weave.'),
      q('cul-cl-13', 'Roughly how long a silk filament can be unwound from one cocoon?', 'Примерно какой длины нить можно размотать с одного кокона?', ['about 10 m', 'about 100 m', 'about 1,000 m', 'about 10 km'], 2, 'About 1,000 metres — the teacher’s answer on the review slide.'),
      q('cul-cl-14', 'Who gave the Silk Road its name, and when?', 'Кто и когда дал название «Шёлковый путь»?', ['Marco Polo, 1295', 'Ferdinand von Richthofen, 1877', 'Zhang Qian, 138 BC', 'Sun Yat-sen, 1911'], 1, 'The German geographer Richthofen coined “Seidenstraße” in 1877; the route itself opened under the Han with Zhang Qian.'),
      q('cul-cl-15', 'According to legend, who first taught people to raise silkworms?', 'По легенде, кто научил людей разводить шелкопряда?', ['Leizu, wife of the Yellow Emperor', 'Chang’e', 'Confucius', 'Empress Wu Zetian'], 0, 'Leizu 嫘祖.'),
      q('cul-cl-16', 'The qipao 旗袍 grew out of the clothing of…', 'Ципао 旗袍 выросло из одежды…', ['the Han scholars', 'the Manchu “banner people”', 'Tang court ladies', 'Mongol soldiers'], 1, '旗人 = banner people of the Qing; the modern fitted qipao comes from 1920s Shanghai.'),
      q('cul-cl-17', 'The four pockets of the Zhongshan suit are said to stand for…', 'Четыре кармана френча чжуншань символизируют…', ['the four seasons', 'the four virtues 礼义廉耻', 'the four great inventions', 'the four classic novels'], 1, 'Propriety, justice, honesty, sense of shame; 5 front buttons — the 5 branches of government; 3 cuff buttons — the Three Principles of the People.'),
      q('cul-cl-18', 'Where is the home of silk?', 'Где родина шёлка?', ['Guangzhou 广州', 'Suzhou 苏州', 'Beijing 北京', 'Shanghai 上海'], 1, 'Teacher’s answer: Suzhou / Hangzhou (雨课堂 P75).'),
      q('cul-cl-19', 'True or false: about 1,000 metres of silk can be unwound from one cocoon.', 'Верно или нет: с одного кокона можно размотать около 1000 м шёлка.', ['True', 'False'], 0, 'True (雨课堂 P76).'),
      q('cul-cl-20', 'True or false: Sun Yat-sen recommended the Chinese tunic suit to the people of the country to wear.', 'Верно или нет: Сунь Ятсен советовал всем носить френч.', ['True', 'False'], 0, 'True (雨课堂 P77).'),
      q('cul-cl-21', 'Which ethnic group is the origin of the cheongsam (qipao) traditionally associated with?', 'С каким народом связано происхождение ципао?', ['Han', 'Manchu', 'Mongol', 'Tibetan'], 1, 'Manchu: the qipao grew from the gown of the Qing “banner people” 旗人 (雨课堂 P79).'),
      q('cul-cl-22', 'Are Chinese people still found wearing tunic suits on formal occasions?', 'Носят ли китайцы френч на официальных мероприятиях сейчас?', ['Yes, on formal occasions such as state ceremonies', 'No, it was banned in 1949', 'Only in Taiwan', 'Only students wear it'], 0, 'Yes — leaders wear it at parades and state ceremonies.'),
      q('cul-cl-23', 'How long is the history of Hanfu?', 'Насколько долгая история у ханьфу?', ['about 100 years', 'about 300 years', 'about 1,000 years', 'more than 3,000 years'], 3, 'More than 3,000 years — by tradition it goes back to the Yellow Emperor.'),
      q('cul-cl-24', 'What is the “embryo” (origin) of the cheongsam?', 'Что было «зародышем» ципао?', ['the long gown of Manchu banner women', 'the Tang dynasty court dress', 'the Western evening dress', 'the Zhongshan suit'], 0, 'The Qing banner women’s gown 旗装; the modern fitted qipao came in 1920s Shanghai.'),
    ],
  },
  {
    id: 'geo', zh: '地', title: f('Земля и люди', 'Land and people'),
    facts: [
      f('Площадь около 9,6 млн км² — одна из трёх крупнейших стран мира. Столица — Пекин 北京.', 'About 9.6 million km² — one of the three largest countries. The capital is Beijing 北京.'),
      f('34 единицы провинциального уровня: 23 провинции, 5 автономных районов, 4 города центрального подчинения (Пекин, Тяньцзинь, Шанхай, Чунцин) и 2 особых административных района (Сянган/Гонконг, Аомэнь/Макао).', '34 provincial-level divisions: 23 provinces, 5 autonomous regions, 4 municipalities (Beijing, Tianjin, Shanghai, Chongqing) and 2 Special Administrative Regions (Hong Kong, Macao).'),
      f('Рельеф «тремя ступенями»: высоко на западе, низко на востоке, поэтому большие реки текут на восток. Высшая точка — Джомолунгма 珠穆朗玛峰, 8848,86 м.', 'Terrain falls in “three steps” from the high west to the low east, so the great rivers flow east. The highest point is Qomolangma (Everest) 珠穆朗玛峰, 8,848.86 m.'),
      f('Янцзы 长江 (~6300 км) — самая длинная река Китая и Азии. Хуанхэ 黄河 (~5464 км) — «река-мать», колыбель китайской цивилизации.', 'The Yangtze 长江 (~6,300 km) is the longest river in China and Asia. The Yellow River 黄河 (~5,464 km) is the “mother river”, cradle of Chinese civilisation.'),
      f('Население около 1,4 млрд. Официально 56 народностей; ханьцы — около 91 %, крупнейшее меньшинство — чжуаны 壮族.', 'About 1.4 billion people. 56 officially recognised ethnic groups; the Han are about 91 %, the largest minority is the Zhuang 壮族.'),
      f('Государственный язык — путунхуа 普通话 на основе пекинского произношения. Гуанчжоу — столица провинции Гуандун, там говорят на кантонском 粤语.', 'The national language is Putonghua 普通话, based on Beijing pronunciation. Guangzhou is the capital of Guangdong province, where Cantonese 粤语 is spoken.'),
    ],
    terms: [
      tm('长江', 'Cháng Jiāng', 'Yangtze River', 'Янцзы'),
      tm('黄河', 'Huáng Hé', 'Yellow River', 'Хуанхэ'),
      tm('汉族', 'Hànzú', 'the Han people', 'ханьцы'),
      tm('普通话', 'pǔtōnghuà', 'Mandarin (common speech)', 'путунхуа'),
      tm('直辖市', 'zhíxiáshì', 'municipality', 'город центрального подчинения'),
    ],
    questions: [
      q('cul-geo-1', 'How many ethnic groups are officially recognised in China?', 'Сколько народностей официально признано в Китае?', ['46', '56', '65', '36'], 1, 'China officially recognises 56 ethnic groups; the Han make up about 91 %.'),
      q('cul-geo-2', 'Which river is called the “mother river” of China?', 'Какую реку называют «рекой-матерью» Китая?', ['The Yangtze', 'The Pearl River', 'The Yellow River', 'The Huai River'], 2, 'The Yellow River 黄河: early Chinese civilisation grew up in its middle and lower valley.'),
      q('cul-geo-3', 'What is the longest river in China?', 'Какая река самая длинная в Китае?', ['The Yangtze', 'The Yellow River', 'The Pearl River', 'The Heilongjiang'], 0, 'The Yangtze 长江, about 6,300 km, is the longest in Asia and third in the world.'),
      q('cul-geo-4', 'Which of these is NOT a municipality directly under the central government?', 'Какой из этих городов НЕ является городом центрального подчинения?', ['Beijing', 'Shanghai', 'Chongqing', 'Guangzhou'], 3, 'The four municipalities are Beijing, Tianjin, Shanghai and Chongqing. Guangzhou is the capital of Guangdong province.'),
      q('cul-geo-5', 'Hong Kong and Macao are…', 'Гонконг и Макао — это…', ['autonomous regions', 'Special Administrative Regions', 'provinces', 'municipalities'], 1, 'Both are SARs under “one country, two systems”.'),
      q('cul-geo-6', 'China’s land is high in the ___ and low in the ___.', 'Рельеф Китая высокий на ___ и низкий на ___.', ['east … west', 'north … south', 'west … east', 'south … north'], 2, 'The “three steps” fall from the Tibetan Plateau in the west to the eastern plains, so rivers flow east.'),
    ],
  },
  {
    id: 'history', zh: '史', title: f('История и династии', 'History and dynasties'),
    facts: [
      f('Порядок династий: Ся 夏 → Шан 商 → Чжоу 周 → Цинь 秦 → Хань 汉 → (Троецарствие, Цзинь, Южные и Северные) → Суй 隋 → Тан 唐 → Сун 宋 → Юань 元 → Мин 明 → Цин 清.', 'Dynasty order: Xia 夏 → Shang 商 → Zhou 周 → Qin 秦 → Han 汉 → (Three Kingdoms, Jin, Northern and Southern) → Sui 隋 → Tang 唐 → Song 宋 → Yuan 元 → Ming 明 → Qing 清.'),
      f('Шан (~1600–1046 до н. э.): гадательные надписи на костях 甲骨文 — самое раннее зрелое китайское письмо. При Восточной Чжоу — эпохи Вёсен и Осеней и Сражающихся царств; тогда жил Конфуций.', 'Shang (c. 1600–1046 BC): oracle bone script 甲骨文, the earliest mature Chinese writing. Eastern Zhou covers the Spring and Autumn and the Warring States periods; Confucius lived then.'),
      f('221 до н. э.: Цинь Шихуан 秦始皇 объединил Китай, первый император. Унифицировал письмо, деньги, меры и веса, соединил стены в Великую стену.', '221 BC: Qin Shi Huang 秦始皇 unified China as the first emperor. He standardised the script, coins, weights and measures, and joined walls into the Great Wall.'),
      f('Хань (202 до н. э. – 220 н. э.): от неё название народа «хань». Чжан Цянь 张骞 открыл путь на запад — Шёлковый путь; конфуцианство стало государственным учением.', 'Han (202 BC – AD 220): the Han people are named after it. Zhang Qian 张骞 opened the way west — the Silk Road; Confucianism became state doctrine.'),
      f('Суй: Великий канал и начало императорских экзаменов 科举 (отменены в 1905). Тан (618–907): столица Чанъань (Сиань), золотой век поэзии. Сун: подвижный шрифт, бумажные деньги. Юань — монгольская династия (Хубилай).', 'Sui: the Grand Canal and the start of the imperial examinations 科举 (abolished 1905). Tang (618–907): capital Chang’an (Xi’an), golden age of poetry. Song: movable type, paper money. Yuan: the Mongol dynasty (Kublai Khan).'),
      f('Мин (1368–1644): Запретный город, плавания Чжэн Хэ 郑和 (1405–1433). Цин (1644–1912) — маньчжурская, последняя династия; Опиумная война 1840. Синьхайская революция 1911 (Сунь Ятсен), Китайская Республика 1912, КНР — 1 октября 1949.', 'Ming (1368–1644): the Forbidden City, Zheng He’s 郑和 voyages (1405–1433). Qing (1644–1912), Manchu, the last dynasty; Opium War 1840. Xinhai Revolution 1911 (Sun Yat-sen), Republic of China 1912, People’s Republic — 1 October 1949.'),
    ],
    terms: [
      tm('朝代', 'cháodài', 'dynasty', 'династия'),
      tm('秦始皇', 'Qín Shǐhuáng', 'the First Emperor of Qin', 'Цинь Шихуан'),
      tm('丝绸之路', 'Sīchóu zhī Lù', 'the Silk Road', 'Шёлковый путь'),
      tm('科举', 'kējǔ', 'imperial examination', 'императорские экзамены'),
      tm('甲骨文', 'jiǎgǔwén', 'oracle bone script', 'надписи на гадательных костях'),
    ],
    questions: [
      q('cul-his-1', 'Who first unified China in 221 BC?', 'Кто первым объединил Китай в 221 г. до н. э.?', ['Emperor Wu of Han', 'Qin Shi Huang', 'Kublai Khan', 'Emperor Taizong of Tang'], 1, 'Qin Shi Huang 秦始皇, the First Emperor, founded the Qin dynasty.'),
      q('cul-his-2', 'The Han people take their name from…', 'Ханьцы получили своё название от…', ['the Han River only', 'the Han dynasty', 'a legendary emperor', 'the Tang dynasty'], 1, 'The Han dynasty (202 BC – AD 220) was so long and influential that the people came to be called Han.'),
      q('cul-his-3', 'Oracle bone inscriptions date from which dynasty?', 'К какой династии относятся надписи на гадательных костях?', ['Shang', 'Qin', 'Han', 'Song'], 0, 'Oracle bones 甲骨文 were used for divination at the Shang court.'),
      q('cul-his-4', 'Zhang Qian’s missions to the west, which opened the Silk Road, took place under the…', 'Миссии Чжан Цяня на запад, открывшие Шёлковый путь, были при…', ['Tang', 'Ming', 'Han', 'Qing'], 2, 'Zhang Qian travelled west under Emperor Wu of Han in the 2nd century BC.'),
      q('cul-his-5', 'Zheng He’s great sea voyages (1405–1433) happened under the…', 'Морские походы Чжэн Хэ (1405–1433) были при…', ['Song', 'Yuan', 'Ming', 'Qing'], 2, 'Zheng He sailed for the Ming Yongle Emperor, reaching East Africa.'),
      q('cul-his-6', 'What was the last imperial dynasty of China?', 'Какая династия была последней императорской?', ['Ming', 'Qing', 'Yuan', 'Song'], 1, 'The Qing (1644–1912) ended after the 1911 Xinhai Revolution.'),
      q('cul-his-7', 'The capital of the Tang dynasty, Chang’an, is today’s…', 'Столица Тан Чанъань — это нынешний…', ['Beijing', 'Nanjing', 'Luoyang', 'Xi’an'], 3, 'Chang’an 长安 is modern Xi’an 西安, the eastern end of the Silk Road.'),
      q('cul-his-8', 'When was the People’s Republic of China founded?', 'Когда была основана КНР?', ['1911', '1912', '1949', '1978'], 2, '1 October 1949. 1911 is the Xinhai Revolution, 1912 the Republic of China, 1978 the reform and opening-up.'),
      q('cul-his-9', 'The imperial examination system 科举 began under the…', 'Система императорских экзаменов 科举 появилась при…', ['Sui', 'Qin', 'Yuan', 'Qing'], 0, 'It began under the Sui (around 605) and was abolished in 1905.'),
    ],
  },
  {
    id: 'thought', zh: '儒', title: f('Философия: конфуцианство, даосизм, буддизм', 'Thought: Confucianism, Daoism, Buddhism'),
    facts: [
      f('Эпоха Вёсен и Осеней и Сражающихся царств — время «ста школ» 百家争鸣: конфуцианцы, даосы, легисты, моисты.', 'The Spring and Autumn and Warring States periods were the age of the “Hundred Schools of Thought” 百家争鸣: Confucians, Daoists, Legalists, Mohists.'),
      f('Конфуций 孔子 (551–479 до н. э.), царство Лу (Цюйфу, Шаньдун). Главное: 仁 жэнь — человеколюбие, 礼 ли — ритуал и порядок, 孝 сяо — почтение к родителям. Его слова собраны учениками в «Лунь юй» 论语.', 'Confucius 孔子 (551–479 BC), state of Lu (Qufu, Shandong). Key ideas: 仁 ren — benevolence, 礼 li — ritual and propriety, 孝 xiao — filial piety. His sayings were collected by disciples in the Analects 论语.'),
      f('«Чего не желаешь себе, не делай другим» 己所不欲，勿施于人 — Конфуций. Мэн-цзы 孟子: природа человека добра.', '“Do not do to others what you do not want done to you” 己所不欲，勿施于人 — Confucius. Mencius 孟子: human nature is good.'),
      f('Лао-цзы 老子 — «Дао дэ цзин» 道德经: Дао — путь природы; 无为 у-вэй — не действовать вопреки природе. Чжуан-цзы и «сон о бабочке».', 'Laozi 老子 — the Dao De Jing 道德经: the Dao is the way of nature; 无为 wuwei — not acting against nature. Zhuangzi and the butterfly dream.'),
      f('Легизм (Хань Фэй-цзы 韩非子): строгие законы и награды/наказания — опора династии Цинь. Мо-цзы: всеобщая любовь 兼爱.', 'Legalism (Han Feizi 韩非子): strict laws, rewards and punishments — the basis of the Qin state. Mozi: universal love 兼爱.'),
      f('Буддизм пришёл из Индии при Восточной Хань (I век); первый храм — Баймасы 白马寺 в Лояне. Три учения 儒释道: конфуцианство, буддизм, даосизм. Инь-ян 阴阳 и пять стихий 五行: дерево, огонь, земля, металл, вода.', 'Buddhism came from India under the Eastern Han (1st century AD); the first temple is the White Horse Temple 白马寺 in Luoyang. The Three Teachings 儒释道: Confucianism, Buddhism, Daoism. Yin-yang 阴阳 and the Five Elements 五行: wood, fire, earth, metal, water.'),
    ],
    terms: [
      tm('孔子', 'Kǒngzǐ', 'Confucius', 'Конфуций'),
      tm('论语', 'Lúnyǔ', 'the Analects', '«Лунь юй»'),
      tm('仁', 'rén', 'benevolence', 'человеколюбие'),
      tm('道', 'dào', 'the Way', 'Дао, путь'),
      tm('阴阳', 'yīnyáng', 'yin and yang', 'инь и ян'),
      tm('五行', 'wǔxíng', 'the Five Elements', 'пять стихий'),
    ],
    questions: [
      q('cul-th-1', 'Which book records the sayings of Confucius?', 'В какой книге записаны изречения Конфуция?', ['The Dao De Jing', 'The Analects', 'The Book of Songs', 'The Art of War'], 1, 'The Analects 论语 was compiled by his disciples. The Dao De Jing is Laozi’s.'),
      q('cul-th-2', 'The central Confucian virtue 仁 (ren) means…', 'Главная конфуцианская добродетель 仁 (жэнь) — это…', ['benevolence, humaneness', 'non-action', 'universal law', 'emptiness'], 0, 'Ren 仁 is humaneness toward others; li 礼 is ritual, xiao 孝 filial piety.'),
      q('cul-th-3', 'Who is the founder of Daoism, author of the Dao De Jing?', 'Кто основатель даосизма, автор «Дао дэ цзин»?', ['Mencius', 'Mozi', 'Laozi', 'Han Feizi'], 2, 'Laozi 老子. Wuwei 无为 (“non-action”) is a key Daoist idea.'),
      q('cul-th-4', 'Which school, with strict laws and harsh punishments, guided the Qin state?', 'Какая школа со строгими законами и наказаниями направляла царство Цинь?', ['Confucianism', 'Daoism', 'Mohism', 'Legalism'], 3, 'Legalism (法家), with Han Feizi and Li Si, shaped Qin rule.'),
      q('cul-th-5', 'Buddhism reached China from…', 'Буддизм пришёл в Китай из…', ['Japan', 'India', 'Persia', 'Korea'], 1, 'From India, via Central Asia, under the Eastern Han; the White Horse Temple in Luoyang is the first Buddhist temple in China.'),
      q('cul-th-6', '“Do not do to others what you do not want done to you” is a saying of…', '«Чего не желаешь себе, не делай другим» — это слова…', ['Laozi', 'Confucius', 'Zhuangzi', 'Sun Tzu'], 1, '己所不欲，勿施于人 — Analects.'),
      q('cul-th-7', 'Which is NOT one of the Five Elements 五行?', 'Что НЕ входит в пять стихий 五行?', ['Wood', 'Metal', 'Wind', 'Water'], 2, 'The five are wood, fire, earth, metal and water.'),
      q('cul-th-8', 'Mencius taught that human nature is…', 'Мэн-цзы учил, что природа человека…', ['good', 'evil', 'neither good nor evil', 'fixed by the stars'], 0, 'Mencius 孟子: good; Xunzi 荀子: bad and in need of education.'),
    ],
  },
  {
    id: 'lang', zh: '字', title: f('Язык и иероглифы', 'Language and characters'),
    facts: [
      f('Развитие письма: 甲骨文 (кости, Шан) → 金文 (бронза) → 小篆 малая печать (стандарт Цинь) → 隶书 канцелярское → 楷书 уставное (стандартное) → 行书 и 草书 скоропись.', 'How the script grew: 甲骨文 oracle bones (Shang) → 金文 bronze → 小篆 small seal (the Qin standard) → 隶书 clerical → 楷书 regular (standard) → 行书 running and 草书 cursive.'),
      f('Шесть способов 六书: пиктограммы 象形 (日 月 山), указательные 指事 (上 下 本), составные по смыслу 会意 (休 — человек у дерева, 明, 林), фоносемантические 形声 (妈 = 女 смысл + 马 звук) — их больше 80 %.', 'Six categories 六书: pictographs 象形 (日 月 山), indicatives 指事 (上 下 本), compound ideographs 会意 (休 — a person by a tree, 明, 林), phono-semantic 形声 (妈 = 女 meaning + 马 sound) — over 80 % of characters.'),
      f('Сюй Шэнь 许慎, «Шовэнь цзецзы» 说文解字 (Восточная Хань) — первый словарь, разбирающий знаки по ключам.', 'Xu Shen 许慎, Shuowen Jiezi 说文解字 (Eastern Han) — the first dictionary to analyse characters by radicals.'),
      f('Упрощённые иероглифы введены в 1956–1964; полные (традиционные) остаются в Гонконге, Макао, на Тайване. Пиньинь 汉语拼音 утверждён в 1958.', 'Simplified characters were introduced in 1956–1964; traditional ones remain in Hong Kong, Macao and Taiwan. Hanyu Pinyin 汉语拼音 was adopted in 1958.'),
      f('Китайский тоновый: в путунхуа 4 тона и лёгкий. Крупные диалекты: кантонский 粤语 (Гуанчжоу, Гонконг), у 吴语 (Шанхай), минь 闽语 (Фуцзянь).', 'Chinese is tonal: Putonghua has 4 tones plus the neutral tone. Major dialects: Cantonese 粤语 (Guangzhou, Hong Kong), Wu 吴语 (Shanghai), Min 闽语 (Fujian).'),
    ],
    terms: [
      tm('汉字', 'Hànzì', 'Chinese characters', 'иероглифы'),
      tm('象形', 'xiàngxíng', 'pictograph', 'пиктограмма'),
      tm('形声', 'xíngshēng', 'phono-semantic character', 'фоносемантический знак'),
      tm('拼音', 'pīnyīn', 'pinyin', 'пиньинь'),
      tm('粤语', 'Yuèyǔ', 'Cantonese', 'кантонский'),
    ],
    questions: [
      q('cul-la-1', 'Most Chinese characters are…', 'Большинство иероглифов — это…', ['pictographs', 'phono-semantic compounds', 'indicatives', 'loan characters'], 1, 'Over 80 % are 形声: one part gives the meaning, one the sound, as in 妈 = 女 + 马.'),
      q('cul-la-2', 'The character 休 (“rest”: a person beside a tree) is a…', 'Знак 休 («отдыхать»: человек у дерева) — это…', ['pictograph', 'compound ideograph', 'phono-semantic character', 'indicative'], 1, 'A 会意 compound: two meanings combine into a third.'),
      q('cul-la-3', 'Hanyu Pinyin was officially adopted in…', 'Пиньинь официально утверждён в…', ['1912', '1949', '1958', '1978'], 2, 'In 1958.'),
      q('cul-la-4', 'Which script did the Qin dynasty make the standard?', 'Какое письмо Цинь сделала стандартным?', ['Oracle bone script', 'Small seal script', 'Regular script', 'Cursive script'], 1, 'Small seal 小篆, under Qin Shi Huang and his minister Li Si.'),
      q('cul-la-5', 'Which dialect is native to Guangzhou?', 'Какой диалект родной для Гуанчжоу?', ['Wu', 'Min', 'Cantonese', 'Hakka only'], 2, 'Cantonese 粤语 (Yue).'),
      q('cul-la-6', 'Who compiled the Shuowen Jiezi, the first dictionary to sort characters by radicals?', 'Кто составил «Шовэнь цзецзы», первый словарь по ключам?', ['Sima Qian', 'Xu Shen', 'Cai Lun', 'Li Bai'], 1, 'Xu Shen 许慎, Eastern Han, about AD 100.'),
      q('cul-la-7', 'Traditional (full) characters are still used officially in…', 'Полные (традиционные) иероглифы официально используются в…', ['Shanghai', 'Hong Kong and Macao', 'Guangzhou', 'Beijing'], 1, 'Mainland China uses simplified characters; Hong Kong, Macao and Taiwan use traditional ones.'),
    ],
  },
  {
    id: 'lit', zh: '诗', title: f('Литература', 'Literature'),
    facts: [
      f('«Ши цзин» 诗经 «Книга песен» — древнейшее собрание поэзии (305 песен, эпоха Чжоу). «Чу цы» 楚辞 — Цюй Юань 屈原.', 'The Shijing 诗经 (Book of Songs) is the oldest poetry collection (305 poems, Zhou era). The Chuci 楚辞 — Qu Yuan 屈原.'),
      f('Танская поэзия: Ли Бо 李白 — «бессмертный поэт» 诗仙 («Думы тихой ночью» 静夜思), Ду Фу 杜甫 — «мудрец поэзии» 诗圣. Сунские цы 宋词 — Су Ши 苏轼.', 'Tang poetry: Li Bai 李白, the “Poet Immortal” 诗仙 (Quiet Night Thoughts 静夜思); Du Fu 杜甫, the “Poet Sage” 诗圣. Song ci lyrics 宋词 — Su Shi 苏轼.'),
      f('Сыма Цянь 司马迁, «Ши цзи» 史记 «Исторические записки» (Хань) — первая общая история Китая.', 'Sima Qian 司马迁, Shiji 史记 (Records of the Grand Historian, Han) — the first general history of China.'),
      f('Четыре классических романа 四大名著 (Мин–Цин): «Троецарствие» 三国演义 (Ло Гуаньчжун), «Речные заводи» 水浒传 (Ши Найань), «Путешествие на Запад» 西游记 (У Чэнъэнь; Сунь Укун), «Сон в красном тереме» 红楼梦 (Цао Сюэцинь, Цин).', 'The Four Great Classical Novels 四大名著 (Ming–Qing): Romance of the Three Kingdoms 三国演义 (Luo Guanzhong), Water Margin 水浒传 (Shi Nai’an), Journey to the West 西游记 (Wu Cheng’en; Sun Wukong), Dream of the Red Chamber 红楼梦 (Cao Xueqin, Qing).'),
      f('Лу Синь 鲁迅 — отец новой литературы: «Записки сумасшедшего» 狂人日记 (1918), «Подлинная история А-кью» 阿Q正传. Мо Янь 莫言 — Нобелевская премия 2012.', 'Lu Xun 鲁迅 — father of modern Chinese literature: A Madman’s Diary 狂人日记 (1918), The True Story of Ah Q 阿Q正传. Mo Yan 莫言 — Nobel Prize 2012.'),
    ],
    terms: [
      tm('诗经', 'Shījīng', 'the Book of Songs', '«Книга песен»'),
      tm('唐诗', 'Tángshī', 'Tang poetry', 'танская поэзия'),
      tm('四大名著', 'sì dà míngzhù', 'the Four Great Classical Novels', 'четыре классических романа'),
      tm('西游记', 'Xīyóu Jì', 'Journey to the West', '«Путешествие на Запад»'),
      tm('鲁迅', 'Lǔ Xùn', 'Lu Xun', 'Лу Синь'),
    ],
    questions: [
      q('cul-li-1', 'In which novel does the Monkey King, Sun Wukong, appear?', 'В каком романе появляется Царь обезьян Сунь Укун?', ['Water Margin', 'Journey to the West', 'Dream of the Red Chamber', 'Romance of the Three Kingdoms'], 1, 'Journey to the West 西游记 by Wu Cheng’en: the monk Xuanzang travels to India with Sun Wukong.'),
      q('cul-li-2', 'Who is called the “Poet Immortal” 诗仙?', 'Кого называют «бессмертным поэтом» 诗仙?', ['Du Fu', 'Su Shi', 'Li Bai', 'Qu Yuan'], 2, 'Li Bai; Du Fu is the “Poet Sage” 诗圣.'),
      q('cul-li-3', 'The oldest collection of Chinese poetry is…', 'Древнейшее собрание китайской поэзии —…', ['the Shijing (Book of Songs)', 'Tang Poems', 'the Chuci', 'the Analects'], 0, 'The Shijing 诗经, 305 poems.'),
      q('cul-li-4', 'Who wrote Dream of the Red Chamber?', 'Кто написал «Сон в красном тереме»?', ['Luo Guanzhong', 'Cao Xueqin', 'Wu Cheng’en', 'Lu Xun'], 1, 'Cao Xueqin 曹雪芹, Qing dynasty.'),
      q('cul-li-5', 'Which Chinese writer won the Nobel Prize in Literature in 2012?', 'Какой китайский писатель получил Нобелевскую премию в 2012?', ['Lu Xun', 'Lao She', 'Mo Yan', 'Ba Jin'], 2, 'Mo Yan 莫言.'),
      q('cul-li-6', 'The Shiji (Records of the Grand Historian) was written by…', '«Ши цзи» («Исторические записки») написал…', ['Sima Qian', 'Confucius', 'Xu Shen', 'Zhang Heng'], 0, 'Sima Qian 司马迁, Western Han.'),
      q('cul-li-7', 'Lu Xun is known as…', 'Лу Синь известен как…', ['the Poet Sage', 'the father of modern Chinese literature', 'the Sage of Calligraphy', 'the Tea Sage'], 1, 'His A Madman’s Diary (1918) was the first major story in modern vernacular Chinese.'),
    ],
  },
  {
    id: 'arts', zh: '艺', title: f('Искусство: каллиграфия, живопись, опера', 'Arts: calligraphy, painting, opera'),
    facts: [
      f('«Четыре драгоценности кабинета» 文房四宝: кисть 笔, тушь 墨, бумага 纸, тушечница 砚.', 'The Four Treasures of the Study 文房四宝: brush 笔, ink 墨, paper 纸, inkstone 砚.'),
      f('Ван Сичжи 王羲之 (Восточная Цзинь) — «мудрец каллиграфии» 书圣, «Предисловие к Ланьтину» 兰亭集序.', 'Wang Xizhi 王羲之 (Eastern Jin) — the “Sage of Calligraphy” 书圣, the Preface to the Orchid Pavilion 兰亭集序.'),
      f('Живопись 国画: пейзаж «горы-воды» 山水画, цветы и птицы 花鸟画, люди 人物画; тушью на бумаге или шёлке.', 'Chinese painting 国画: landscape “mountain-water” 山水画, bird-and-flower 花鸟画, figures 人物画; ink on paper or silk.'),
      f('Пекинская опера 京剧 сложилась после 1790 (труппы из Аньхоя в Пекине), в списке ЮНЕСКО. Амплуа: 生 мужские, 旦 женские, 净 с раскрашенным лицом, 丑 шут. Цвет грима: красный — верность (Гуань Юй), белый — коварство (Цао Цао), чёрный — честность (Бао Чжэн). Мэй Ланьфан — великий исполнитель ролей 旦. Кантонская опера 粤剧 — гордость Гуанчжоу.', 'Peking Opera 京剧 took shape after 1790 (Anhui troupes in Beijing); on the UNESCO list. Roles: 生 male, 旦 female, 净 painted face, 丑 clown. Face colours: red — loyalty (Guan Yu), white — cunning (Cao Cao), black — integrity (Bao Zheng). Mei Lanfang was the great 旦 performer. Cantonese Opera 粤剧 is Guangzhou’s own.'),
      f('Инструменты: эрху 二胡 (двухструнный смычковый), пипа 琵琶, гуцинь 古琴. Фарфор: Цзиндэчжэнь 景德镇 — «столица фарфора», сине-белый 青花瓷. Вырезание из бумаги 剪纸.', 'Instruments: erhu 二胡 (two-string bowed), pipa 琵琶, guqin 古琴. Porcelain: Jingdezhen 景德镇, the “porcelain capital”, blue-and-white 青花瓷. Paper-cutting 剪纸.'),
    ],
    terms: [
      tm('书法', 'shūfǎ', 'calligraphy', 'каллиграфия'),
      tm('文房四宝', 'wénfáng sìbǎo', 'Four Treasures of the Study', 'четыре драгоценности кабинета'),
      tm('京剧', 'jīngjù', 'Peking Opera', 'пекинская опера'),
      tm('脸谱', 'liǎnpǔ', 'opera face painting', 'грим-маска'),
      tm('瓷器', 'cíqì', 'porcelain', 'фарфор'),
    ],
    questions: [
      q('cul-ar-1', 'Which is NOT one of the Four Treasures of the Study?', 'Что НЕ входит в «четыре драгоценности кабинета»?', ['Brush', 'Inkstone', 'Seal', 'Paper'], 2, 'The four are brush 笔, ink 墨, paper 纸 and inkstone 砚.'),
      q('cul-ar-2', 'Who is honoured as the “Sage of Calligraphy” 书圣?', 'Кого чтят как «мудреца каллиграфии» 书圣?', ['Wang Xizhi', 'Li Bai', 'Su Shi', 'Mei Lanfang'], 0, 'Wang Xizhi of the Eastern Jin.'),
      q('cul-ar-3', 'In Peking Opera, the 旦 (dan) role is…', 'В пекинской опере амплуа 旦 (дань) — это…', ['the clown', 'the female role', 'the painted-face role', 'the old man'], 1, '生 male, 旦 female, 净 painted face, 丑 clown.'),
      q('cul-ar-4', 'A red face in Peking Opera usually shows…', 'Красный грим в пекинской опере обычно означает…', ['cunning', 'loyalty and courage', 'cruelty', 'a ghost'], 1, 'Red — loyal and brave (Guan Yu); white — treacherous (Cao Cao); black — upright (Bao Zheng).'),
      q('cul-ar-5', 'Which city is known as China’s “porcelain capital”?', 'Какой город называют «столицей фарфора»?', ['Suzhou', 'Jingdezhen', 'Hangzhou', 'Xi’an'], 1, 'Jingdezhen 景德镇 in Jiangxi.'),
      q('cul-ar-6', 'The erhu 二胡 is a…', 'Эрху 二胡 — это…', ['plucked lute', 'two-string bowed instrument', 'bamboo flute', 'zither'], 1, 'Two strings played with a bow; the pipa is a plucked lute, the guqin a zither.'),
      q('cul-ar-7', '山水画 (shanshui) painting shows mainly…', 'Живопись 山水画 изображает в основном…', ['portraits', 'mountains and water', 'battles', 'flowers only'], 1, 'Literally “mountain-water”: landscape painting.'),
    ],
  },
  {
    id: 'sci', zh: '医', title: f('Изобретения и китайская медицина', 'Inventions and Chinese medicine'),
    facts: [
      f('Четыре великих изобретения 四大发明: бумага, книгопечатание, компас, порох.', 'The Four Great Inventions 四大发明: paper, printing, the compass and gunpowder.'),
      f('Бумагу улучшил Цай Лунь 蔡伦 (~105 г., Восточная Хань). Ксилография — Тан («Алмазная сутра», 868). Подвижный шрифт из глины — Би Шэн 毕昇 (Северная Сун, 1040-е).', 'Cai Lun 蔡伦 improved papermaking (c. 105, Eastern Han). Woodblock printing — Tang (the Diamond Sutra, 868). Clay movable type — Bi Sheng 毕昇 (Northern Song, 1040s).'),
      f('Компас: «сынань» 司南 — ложка-магнит эпохи Сражающихся царств; в мореплавании — при Сун. Порох нашли танские алхимики, искавшие эликсир бессмертия.', 'Compass: the sinan 司南 magnetic spoon of the Warring States; used at sea under the Song. Gunpowder was found by Tang alchemists seeking an elixir of life.'),
      f('Чжан Хэн 张衡 — сейсмоскоп 地动仪 (132 г.). Цзу Чунчжи 祖冲之 — π между 3,1415926 и 3,1415927.', 'Zhang Heng 张衡 — the seismoscope 地动仪 (132). Zu Chongzhi 祖冲之 — π between 3.1415926 and 3.1415927.'),
      f('Китайская медицина 中医: инь-ян, пять стихий, ци и меридианы. Четыре метода 望闻问切: осмотр, слушание/запах, расспрос, пульс. Иглоукалывание 针灸. «Хуанди нэйцзин» 黄帝内经; Ли Шичжэнь 李时珍 — «Бэньцао ганму» 本草纲目 (Мин). Ту Юю 屠呦呦 — Нобелевская премия 2015 за артемизинин от малярии.', 'Traditional Chinese Medicine 中医: yin-yang, the Five Elements, qi and meridians. Four methods 望闻问切: look, listen/smell, ask, feel the pulse. Acupuncture 针灸. The Huangdi Neijing 黄帝内经; Li Shizhen 李时珍 — Compendium of Materia Medica 本草纲目 (Ming). Tu Youyou 屠呦呦 — Nobel Prize 2015 for artemisinin against malaria.'),
    ],
    terms: [
      tm('四大发明', 'sì dà fāmíng', 'the Four Great Inventions', 'четыре великих изобретения'),
      tm('造纸术', 'zàozhǐshù', 'papermaking', 'изготовление бумаги'),
      tm('指南针', 'zhǐnánzhēn', 'compass', 'компас'),
      tm('中医', 'zhōngyī', 'Traditional Chinese Medicine', 'китайская медицина'),
      tm('针灸', 'zhēnjiǔ', 'acupuncture and moxibustion', 'иглоукалывание'),
    ],
    questions: [
      q('cul-sc-1', 'Which is NOT one of the Four Great Inventions?', 'Что НЕ входит в четыре великих изобретения?', ['Paper', 'The compass', 'Porcelain', 'Gunpowder'], 2, 'The four are paper, printing, the compass and gunpowder.'),
      q('cul-sc-2', 'Who invented movable-type printing?', 'Кто изобрёл печать подвижным шрифтом?', ['Cai Lun', 'Bi Sheng', 'Zhang Heng', 'Shen Kuo'], 1, 'Bi Sheng 毕昇, Northern Song, with clay type.'),
      q('cul-sc-3', 'Cai Lun is famous for improving…', 'Цай Лунь знаменит тем, что усовершенствовал…', ['papermaking', 'the compass', 'silk weaving', 'gunpowder'], 0, 'Around AD 105, Eastern Han.'),
      q('cul-sc-4', 'The four diagnostic methods of TCM 望闻问切 are…', 'Четыре метода диагностики китайской медицины 望闻问切 —…', ['look, listen/smell, ask, feel the pulse', 'needle, herb, massage, diet', 'yin, yang, qi, blood', 'wood, fire, earth, metal'], 0, '望 look, 闻 listen and smell, 问 ask, 切 take the pulse.'),
      q('cul-sc-5', 'Tu Youyou won the 2015 Nobel Prize for discovering…', 'Ту Юю получила Нобелевскую премию 2015 за открытие…', ['penicillin', 'artemisinin', 'insulin', 'the seismoscope'], 1, 'Artemisinin 青蒿素, a malaria drug inspired by old Chinese herbal texts.'),
      q('cul-sc-6', 'Who calculated π to seven decimal places in the 5th century?', 'Кто в V веке вычислил π до семи знаков?', ['Zu Chongzhi', 'Zhang Heng', 'Li Shizhen', 'Sima Qian'], 0, 'Zu Chongzhi 祖冲之: between 3.1415926 and 3.1415927.'),
      q('cul-sc-7', 'The Compendium of Materia Medica 本草纲目 was written by…', '«Бэньцао ганму» 本草纲目 написал…', ['Hua Tuo', 'Li Shizhen', 'Zhang Zhongjing', 'Bi Sheng'], 1, 'Li Shizhen 李时珍, Ming dynasty.'),
    ],
  },
  {
    id: 'fest', zh: '节', title: f('Праздники и календарь', 'Festivals and the calendar'),
    facts: [
      f('Праздники идут по лунному календарю 农历. Весенний праздник 春节 — 1-й день 1-го месяца: ужин в канун 年夜饭, пельмени на севере, парные надписи 春联, перевёрнутый 福 (倒 «перевёрнут» звучит как 到 «пришло»), красные конверты 红包, хлопушки (легенда о чудовище Нянь), визиты 拜年.', 'Festivals follow the lunar calendar 农历. The Spring Festival 春节 — day 1 of month 1: the New Year’s Eve reunion dinner 年夜饭, dumplings in the north, couplets 春联, an upside-down 福 (倒 “upside down” sounds like 到 “arrived”), red envelopes 红包, firecrackers (the Nian monster legend), visits 拜年.'),
      f('Праздник фонарей 元宵节 — 15-е число 1-го месяца: фонари, загадки, сладкие шарики 汤圆/元宵.', 'Lantern Festival 元宵节 — 15th day of month 1: lanterns, riddles, sweet rice balls 汤圆/元宵.'),
      f('Цинмин 清明节 (около 5 апреля): уборка могил предков, весенние прогулки.', 'Qingming 清明节 (about 5 April): sweeping ancestors’ tombs, spring outings.'),
      f('Праздник драконьих лодок 端午节 — 5-е число 5-го месяца: память поэта Цюй Юаня 屈原, цзунцзы 粽子, гонки лодок.', 'Dragon Boat Festival 端午节 — 5th day of month 5: in memory of the poet Qu Yuan 屈原, zongzi 粽子, boat races.'),
      f('Циси 七夕 (7.7) — «китайский День влюблённых», легенда о Пастухе и Ткачихе. Середина осени 中秋节 (8.15): полная луна, лунные пряники 月饼, Чанъэ 嫦娥, семья вместе. Чунъян 重阳节 (9.9): восхождение на горы, хризантемы, почитание пожилых.', 'Qixi 七夕 (7.7) — “Chinese Valentine’s Day”, the Cowherd and the Weaver Girl. Mid-Autumn 中秋节 (8.15): full moon, mooncakes 月饼, Chang’e 嫦娥, family reunion. Double Ninth 重阳节 (9.9): climbing hills, chrysanthemums, respect for the elderly.'),
      f('12 животных 生肖: крыса, бык, тигр, кролик, дракон, змея, лошадь, коза, обезьяна, петух, собака, свинья. 2026 — год Лошади, 2027 — год Козы. 24 сезона 二十四节气 — в списке ЮНЕСКО с 2016.', '12 zodiac animals 生肖: rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog, pig. 2026 is the Year of the Horse, 2027 the Year of the Goat. The 24 Solar Terms 二十四节气 are on the UNESCO list since 2016.'),
    ],
    terms: [
      tm('春节', 'Chūn Jié', 'Spring Festival', 'Весенний праздник'),
      tm('红包', 'hóngbāo', 'red envelope', 'красный конверт'),
      tm('端午节', 'Duānwǔ Jié', 'Dragon Boat Festival', 'праздник драконьих лодок'),
      tm('中秋节', 'Zhōngqiū Jié', 'Mid-Autumn Festival', 'праздник середины осени'),
      tm('月饼', 'yuèbing', 'mooncake', 'лунный пряник'),
      tm('生肖', 'shēngxiào', 'zodiac animal', 'животное года'),
    ],
    questions: [
      q('cul-fe-1', 'Zongzi 粽子 are eaten at…', 'Цзунцзы 粽子 едят на…', ['the Spring Festival', 'the Dragon Boat Festival', 'the Mid-Autumn Festival', 'Qingming'], 1, 'Duanwu, 5th day of the 5th lunar month, in memory of Qu Yuan.'),
      q('cul-fe-2', 'Mooncakes are the food of…', 'Лунные пряники — еда…', ['the Lantern Festival', 'the Double Ninth', 'the Mid-Autumn Festival', 'Qixi'], 2, '15th day of the 8th month, under the full moon.'),
      q('cul-fe-3', 'The Dragon Boat Festival remembers the poet…', 'Праздник драконьих лодок — память о поэте…', ['Li Bai', 'Du Fu', 'Qu Yuan', 'Su Shi'], 2, 'Qu Yuan drowned himself in the Miluo River; people raced boats to save him.'),
      q('cul-fe-4', 'Why is 福 often hung upside down at the Spring Festival?', 'Почему на Новый год 福 вешают вверх ногами?', ['by mistake', '“upside down” 倒 sounds like “arrived” 到', 'to scare the Nian monster', 'it is the traditional spelling'], 1, '福倒了 sounds like 福到了 — “good fortune has arrived”.'),
      q('cul-fe-5', 'The Lantern Festival falls on…', 'Праздник фонарей приходится на…', ['the 1st day of the 1st month', 'the 15th day of the 1st month', 'the 5th day of the 5th month', 'the 15th day of the 8th month'], 1, 'It closes the New Year season; people eat tangyuan.'),
      q('cul-fe-6', 'What do people mainly do at Qingming?', 'Что в основном делают на Цинмин?', ['sweep ancestors’ tombs', 'eat mooncakes', 'race dragon boats', 'give red envelopes'], 0, 'Tomb-sweeping Day, about 5 April.'),
      q('cul-fe-7', 'Which zodiac year is 2026?', 'Какой год по зодиаку 2026?', ['Dragon', 'Snake', 'Horse', 'Goat'], 2, '2024 Dragon, 2025 Snake, 2026 Horse, 2027 Goat.'),
      q('cul-fe-8', 'The Double Ninth Festival is linked with…', 'Праздник Чунъян связан с…', ['respect for the elderly', 'lovers', 'the harvest moon', 'dragon boats'], 0, '9th day of the 9th month: climbing hills, chrysanthemums, honouring the old.'),
    ],
  },
  {
    id: 'food', zh: '茶', title: f('Еда и чай', 'Food and tea'),
    facts: [
      f('«Для народа еда — небо» 民以食为天. Север ест пшеницу (лапша, пельмени, маньтоу), юг — рис.', '“Food is heaven for the people” 民以食为天. The north eats wheat (noodles, dumplings, steamed buns), the south eats rice.'),
      f('Восемь великих кухонь 八大菜系: Шаньдун 鲁, Сычуань 川, Гуандун 粤, Цзянсу 苏, Фуцзянь 闽, Чжэцзян 浙, Хунань 湘, Аньхой 徽. Сычуань — «мала» 麻辣 (немеющий-острый, сычуаньский перец): мапо тофу, гунбао. Кантонская — свежая и мягкая.', 'The Eight Great Cuisines 八大菜系: Shandong 鲁, Sichuan 川, Guangdong 粤, Jiangsu 苏, Fujian 闽, Zhejiang 浙, Hunan 湘, Anhui 徽. Sichuan is mala 麻辣 (numbing-hot, Sichuan pepper): mapo tofu, kung pao chicken. Cantonese is fresh and light.'),
      f('«Есть — так в Гуанчжоу» 食在广州. Утренний чай 早茶 с дим-самами 点心 (хакау, сиу-май, чашао бао). Пекин — утка 北京烤鸭.', '“For food, Guangzhou” 食在广州. Morning tea 早茶 with dim sum 点心 (har gow, siu mai, char siu bao). Beijing — roast duck 北京烤鸭.'),
      f('Китай — родина чая. Лу Юй 陆羽 (Тан), «Чайный канон» 茶经 — «мудрец чая». Шесть видов по ферментации: зелёный 绿茶 (Лунцзин из Ханчжоу), белый, жёлтый, улун 乌龙 (Тегуаньинь), «красный» 红茶 — по-английски black tea, тёмный 黑茶 (пуэр из Юньнани).', 'China is the home of tea. Lu Yu 陆羽 (Tang), The Classic of Tea 茶经 — the “Tea Sage”. Six kinds by fermentation: green 绿茶 (Longjing from Hangzhou), white, yellow, oolong 乌龙 (Tieguanyin), “red” 红茶 — black tea in English, dark 黑茶 (Pu’er from Yunnan).'),
      f('Этикет: палочки нельзя втыкать в рис (как благовония на похоронах); за налитый чай благодарят, постукивая пальцами по столу; хозяин угощает 请客, тост — 干杯.', 'Etiquette: never stand chopsticks upright in rice (like funeral incense); tap the table with your fingers to thank someone for pouring tea; the host pays 请客; a toast is 干杯.'),
    ],
    terms: [
      tm('八大菜系', 'bā dà càixì', 'the Eight Great Cuisines', 'восемь великих кухонь'),
      tm('早茶', 'zǎochá', 'morning tea (dim sum)', 'утренний чай'),
      tm('点心', 'diǎnxin', 'dim sum, snacks', 'дим-самы'),
      tm('绿茶', 'lǜchá', 'green tea', 'зелёный чай'),
      tm('红茶', 'hóngchá', 'black tea', 'чёрный («красный») чай'),
      tm('干杯', 'gānbēi', 'cheers!', 'до дна!'),
    ],
    questions: [
      q('cul-fo-1', 'What the Chinese call 红茶 (“red tea”) is in English…', 'То, что китайцы называют 红茶 («красный чай»), по-английски…', ['green tea', 'black tea', 'oolong', 'rooibos'], 1, 'Named by the colour of the brewed tea, not the leaves.'),
      q('cul-fo-2', 'Who wrote The Classic of Tea 茶经 and is called the “Tea Sage”?', 'Кто написал «Чайный канон» 茶经 и зовётся «мудрецом чая»?', ['Lu Yu', 'Lu Xun', 'Li Bai', 'Confucius'], 0, 'Lu Yu 陆羽, Tang dynasty.'),
      q('cul-fo-3', 'Longjing (Dragon Well) is a famous ___ tea from ___.', 'Лунцзин — знаменитый ___ чай из ___.', ['black … Yunnan', 'oolong … Fujian', 'green … Hangzhou', 'dark … Guangzhou'], 2, 'Longjing 龙井 is a green tea from West Lake, Hangzhou.'),
      q('cul-fo-4', 'Which cuisine is known for its numbing-spicy (mala) taste?', 'Какая кухня известна вкусом «мала» (немеющий-острый)?', ['Cantonese', 'Sichuan', 'Shandong', 'Jiangsu'], 1, 'Sichuan 川菜: chilli plus Sichuan pepper.'),
      q('cul-fo-5', 'Which is NOT one of the Eight Great Cuisines?', 'Какая кухня НЕ входит в восемь великих?', ['Sichuan', 'Cantonese', 'Beijing', 'Hunan'], 2, 'The eight: Shandong, Sichuan, Guangdong, Jiangsu, Fujian, Zhejiang, Hunan, Anhui.'),
      q('cul-fo-6', 'Why should chopsticks not be stood upright in a bowl of rice?', 'Почему нельзя втыкать палочки в рис?', ['it is rude to the cook', 'it looks like incense at a funeral', 'they may fall', 'only emperors could do it'], 1, 'Upright sticks recall incense offered to the dead.'),
      q('cul-fo-7', 'Morning tea 早茶 with dim sum is a famous custom of…', 'Утренний чай 早茶 с дим-самами — знаменитый обычай…', ['Beijing', 'Xi’an', 'Guangzhou', 'Harbin'], 2, 'Guangzhou and Hong Kong: “For food, Guangzhou” 食在广州.'),
    ],
  },
  {
    id: 'arch', zh: '城', title: f('Архитектура и наследие', 'Architecture and heritage'),
    facts: [
      f('Великая стена 长城: стены соединил Цинь; большая часть сохранившейся — эпохи Мин. Общая длина всех участков — около 21 000 км (обмер 2012). ЮНЕСКО — 1987.', 'The Great Wall 长城: the Qin linked older walls; most of what stands today is Ming. All sections together are about 21,000 km (2012 survey). UNESCO 1987.'),
      f('Запретный город 故宫 в Пекине построен при минском Юнлэ (1406–1420), дворец 24 императоров Мин и Цин, сейчас Музей Гугун.', 'The Forbidden City 故宫 in Beijing was built under the Ming Yongle Emperor (1406–1420), palace of 24 Ming and Qing emperors, now the Palace Museum.'),
      f('Терракотовая армия 兵马俑 у Сианя охраняет гробницу Цинь Шихуана; найдена крестьянами в 1974.', 'The Terracotta Army 兵马俑 near Xi’an guards Qin Shi Huang’s tomb; farmers found it in 1974.'),
      f('Храм Неба 天坛: император молился об урожае; «небо круглое, земля квадратная» 天圆地方. Сыхэюань 四合院 — пекинский дом с внутренним двором; тулоу 土楼 хакка в Фуцзяни; сады Сучжоу.', 'The Temple of Heaven 天坛: the emperor prayed for good harvests; “round heaven, square earth” 天圆地方. Siheyuan 四合院 — the Beijing courtyard house; Hakka tulou 土楼 in Fujian; the gardens of Suzhou.'),
      f('Великий канал 大运河 Пекин — Ханчжоу (~1800 км) — самый длинный искусственный канал. Пещеры Могао 莫高窟 в Дуньхуане. В Гуанчжоу — храм семьи Чэнь 陈家祠 и дома-галереи цилоу 骑楼.', 'The Grand Canal 大运河, Beijing to Hangzhou (~1,800 km), is the longest man-made canal. The Mogao Caves 莫高窟 at Dunhuang. In Guangzhou — the Chen Clan Ancestral Hall 陈家祠 and arcade houses qilou 骑楼.'),
    ],
    terms: [
      tm('长城', 'Chángchéng', 'the Great Wall', 'Великая стена'),
      tm('故宫', 'Gùgōng', 'the Forbidden City', 'Запретный город'),
      tm('兵马俑', 'bīngmǎyǒng', 'Terracotta Army', 'терракотовая армия'),
      tm('四合院', 'sìhéyuàn', 'courtyard house', 'дом с двором'),
      tm('大运河', 'Dà Yùnhé', 'the Grand Canal', 'Великий канал'),
    ],
    questions: [
      q('cul-ac-1', 'The Terracotta Army is near which city?', 'Возле какого города терракотовая армия?', ['Beijing', 'Xi’an', 'Luoyang', 'Nanjing'], 1, 'It guards the tomb of Qin Shi Huang outside Xi’an.'),
      q('cul-ac-2', 'The Forbidden City was built under the…', 'Запретный город построен при…', ['Tang', 'Song', 'Ming', 'Qing'], 2, 'Ming Yongle Emperor, 1406–1420; used by the Ming and Qing.'),
      q('cul-ac-3', 'At the Temple of Heaven the emperor…', 'В Храме Неба император…', ['held court', 'prayed for good harvests', 'studied', 'was buried'], 1, 'Round altars for heaven, a square for earth: 天圆地方.'),
      q('cul-ac-4', 'Most of the Great Wall that stands today was built under the…', 'Большая часть сохранившейся Великой стены построена при…', ['Qin', 'Han', 'Ming', 'Qing'], 2, 'The Qin joined earlier walls; today’s brick wall is mostly Ming.'),
      q('cul-ac-5', 'A siheyuan 四合院 is…', 'Сыхэюань 四合院 — это…', ['a Buddhist temple', 'a courtyard house', 'a tomb', 'a garden pavilion'], 1, 'Four buildings around a central yard, typical of old Beijing.'),
      q('cul-ac-6', 'The Grand Canal links Beijing with…', 'Великий канал соединяет Пекин с…', ['Shanghai', 'Guangzhou', 'Hangzhou', 'Xi’an'], 2, 'Beijing–Hangzhou, begun under the Sui.'),
    ],
  },
  {
    id: 'custom', zh: '礼', title: f('Обычаи и этикет', 'Customs and etiquette'),
    facts: [
      f('Фамилия идёт первой: в 王小明 фамилия — Ван. Самые частые фамилии — 王, 李, 张.', 'The family name comes first: in 王小明 the surname is Wang. The commonest surnames are 王, 李, 张.'),
      f('Важные понятия: 面子 «лицо» (репутация), 关系 связи, 孝 почтение к родителям. На комплимент скромно отвечают 哪里哪里 «что вы, что вы».', 'Key ideas: 面子 “face” (reputation), 关系 guanxi (connections), 孝 filial piety. A compliment is modestly turned aside: 哪里哪里 “not at all”.'),
      f('Цвета: красный — удача и праздник (свадьбы), белый — траур, жёлтый — цвет императора.', 'Colours: red — luck and celebration (weddings), white — mourning, yellow — the emperor’s colour.'),
      f('Числа: 8 — к богатству (八 bā ≈ 发 fā «разбогатеть»; Олимпиада в Пекине открылась 08.08.2008 в 20:08), 6 — «всё гладко» 六六大顺, 9 — «долго» 久, 4 — плохое (四 sì ≈ 死 sǐ «смерть»).', 'Numbers: 8 means wealth (八 bā ≈ 发 fā “get rich”; the Beijing Olympics opened 08.08.2008 at 8:08 pm), 6 “all goes smoothly” 六六大顺, 9 “long-lasting” 久, 4 is unlucky (四 sì ≈ 死 sǐ “death”).'),
      f('Подарки: не дарят часы (送钟 ≈ 送终 «провожать умирающего»), груши (分梨 ≈ 分离 «расставание»), зонт (伞 ≈ 散 «расходиться»). Подарки и визитки дают и берут двумя руками.', 'Gifts: no clocks (送钟 ≈ 送终 “see someone off to death”), pears (分梨 ≈ 分离 “separation”) or umbrellas (伞 ≈ 散 “break up”). Give and take gifts and business cards with both hands.'),
    ],
    terms: [
      tm('面子', 'miànzi', 'face, reputation', '«лицо», репутация'),
      tm('关系', 'guānxi', 'connections', 'связи'),
      tm('孝', 'xiào', 'filial piety', 'почтение к родителям'),
      tm('请客', 'qǐng kè', 'to treat (pay for others)', 'угощать'),
      tm('哪里哪里', 'nǎli nǎli', '“not at all” (to a compliment)', '«что вы, что вы»'),
    ],
    questions: [
      q('cul-cu-1', 'Why is 8 a lucky number?', 'Почему 8 — счастливое число?', ['it looks like a dragon', '八 bā sounds like 发 fā, “get rich”', 'it is the emperor’s number', 'there are 8 cuisines'], 1, 'That is why the Beijing Olympics opened at 8:08 pm on 8.8.2008.'),
      q('cul-cu-2', 'Why should you not give a clock as a gift?', 'Почему нельзя дарить часы?', ['clocks are expensive', '送钟 sounds like 送终, “attending someone’s death”', 'clocks are for emperors', 'it means you are late'], 1, 'A sound-alike taboo; pears and umbrellas are avoided for the same reason.'),
      q('cul-cu-3', 'Which colour is traditionally linked with funerals?', 'Какой цвет традиционно связан с похоронами?', ['Red', 'Yellow', 'White', 'Green'], 2, 'White is mourning; red is joy and luck.'),
      q('cul-cu-4', 'In the name 李明华, the family name is…', 'В имени 李明华 фамилия —…', ['明华', '李', '华', '明'], 1, 'The surname comes first: Li.'),
      q('cul-cu-5', 'Which number is usually avoided because it sounds like “death”?', 'Какое число избегают, потому что оно звучит как «смерть»?', ['4', '6', '8', '9'], 0, '四 sì ≈ 死 sǐ. Many buildings have no 4th floor.'),
      q('cul-cu-6', 'Someone praises your Chinese. A modest traditional reply is…', 'Хвалят твой китайский. Скромный традиционный ответ —…', ['谢谢，我很好。', '哪里哪里。', '对，我很好。', '没关系。'], 1, '哪里哪里 — “where? where?”, i.e. “not at all”.'),
    ],
  },
  {
    id: 'modern', zh: '今', title: f('Современный Китай и экономика', 'Modern China and the economy'),
    facts: [
      f('Декабрь 1978: курс реформ и открытости 改革开放 (Дэн Сяопин 邓小平). В деревне — семейный подряд (с деревни Сяоган, Аньхой).', 'December 1978: reform and opening-up 改革开放 (Deng Xiaoping 邓小平). In the countryside — the household responsibility system (starting in Xiaogang village, Anhui).'),
      f('1980: первые особые экономические зоны 经济特区 — Шэньчжэнь, Чжухай, Шаньтоу (Гуандун) и Сямэнь (Фуцзянь).', '1980: the first Special Economic Zones 经济特区 — Shenzhen, Zhuhai, Shantou (Guangdong) and Xiamen (Fujian).'),
      f('Гонконг вернулся в 1997, Макао — в 1999: «одна страна, две системы» 一国两制. 2001 — вступление в ВТО. 2010 — вторая экономика мира. 2013 — инициатива «Пояс и путь» 一带一路.', 'Hong Kong returned in 1997, Macao in 1999: “one country, two systems” 一国两制. 2001 — WTO entry. 2010 — the world’s second-largest economy. 2013 — the Belt and Road Initiative 一带一路.'),
      f('Гуанчжоу и торговля: в 1757–1842 — единственный порт для западной торговли (система «одного порта», Тринадцать факторий 十三行). С 1957 — Кантонская ярмарка 广交会 (весной и осенью). Сегодня — Большой залив 粤港澳大湾区.', 'Guangzhou and trade: 1757–1842 it was the only port for Western trade (the Canton System, the Thirteen Factories 十三行). Since 1957 — the Canton Fair 广交会 (spring and autumn). Today — the Greater Bay Area 粤港澳大湾区.'),
      f('Валюта — жэньминьби 人民币, единица — юань 元 (разговорно 块).', 'The currency is the renminbi 人民币, the unit is the yuan 元 (colloquially 块).'),
    ],
    terms: [
      tm('改革开放', 'gǎigé kāifàng', 'reform and opening-up', 'реформы и открытость'),
      tm('经济特区', 'jīngjì tèqū', 'Special Economic Zone', 'особая экономическая зона'),
      tm('一带一路', 'Yí Dài Yí Lù', 'Belt and Road Initiative', '«Пояс и путь»'),
      tm('广交会', 'Guǎngjiāohuì', 'the Canton Fair', 'Кантонская ярмарка'),
      tm('一国两制', 'yì guó liǎng zhì', 'one country, two systems', 'одна страна, две системы'),
    ],
    questions: [
      q('cul-mo-1', 'In which year did reform and opening-up begin?', 'В каком году начались реформы и открытость?', ['1949', '1966', '1978', '1992'], 2, 'The Third Plenum, December 1978, under Deng Xiaoping.'),
      q('cul-mo-2', 'Which city was one of the first Special Economic Zones in 1980?', 'Какой город стал одной из первых ОЭЗ в 1980?', ['Shanghai', 'Shenzhen', 'Beijing', 'Tianjin'], 1, 'Shenzhen, Zhuhai, Shantou and Xiamen.'),
      q('cul-mo-3', 'China joined the WTO in…', 'Китай вступил в ВТО в…', ['1997', '2001', '2008', '2013'], 1, 'On 11 December 2001.'),
      q('cul-mo-4', 'The Canton Fair (China Import and Export Fair) is held in…', 'Кантонская ярмарка проходит в…', ['Shenzhen', 'Hong Kong', 'Guangzhou', 'Shanghai'], 2, 'Guangzhou, every spring and autumn since 1957.'),
      q('cul-mo-5', 'The Belt and Road Initiative was proposed in…', 'Инициатива «Пояс и путь» предложена в…', ['2001', '2008', '2013', '2020'], 2, '2013: the Silk Road Economic Belt and the 21st-Century Maritime Silk Road.'),
      q('cul-mo-6', 'Under the Canton System (1757–1842), Western trade was allowed only at…', 'При системе «одного порта» (1757–1842) западная торговля шла только через…', ['Shanghai', 'Guangzhou', 'Xiamen', 'Tianjin'], 1, 'Guangzhou (Canton), through the Thirteen Factories 十三行.'),
      q('cul-mo-7', 'Hong Kong returned to China in…', 'Гонконг вернулся в Китай в…', ['1984', '1997', '1999', '2001'], 1, '1 July 1997; Macao followed in 1999.'),
    ],
  },
];

export const ALL_CULTURE = (): MicroQ[] => CULTURE.flatMap((x) => x.questions);
export const CULTURE_EXAM_SIZE = 40;
