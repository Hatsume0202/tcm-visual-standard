/**
 * TCM Tongue and Pulse Diagnosis Standards
 *
 * Comprehensive reference data for tongue (舌象) and pulse (脉象) diagnosis,
 * sourced from the "中医药诊断词汇" standard vocabulary series.
 *
 * Total entries: 58 (31 tongue, 27 pulse)
 */

export const tcmStandards = [
  // ============================================================
  // 舌象 — 舌色 (Tongue Color)
  // ============================================================
  {
    id: 'tongue-01',
    name: '淡红舌',
    pinyin: 'dàn hóng shé',
    category: 'tongue',
    subcategory: '舌色',
    simpleDescription: '舌色淡红，气血调和之常色',
    fullDescription: '淡红舌为正常舌色，乃气血调和、阴阳平衡之征象。舌体颜色淡红润泽，不深不浅，红活鲜明，表示心气充足、胃气旺盛、气血上荣于舌。淡红舌可见于健康人，亦可见于疾病初起而正气未伤者。若淡红偏白，多为气血不足；淡红偏暗，则为气滞血瘀之兆。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌色淡红', '润泽鲜明', '气血调和之象'],
    imageHint: '舌体呈均匀淡红色，表面湿润有光泽'
  },
  {
    id: 'tongue-02',
    name: '淡白舌',
    pinyin: 'dàn bái shé',
    category: 'tongue',
    subcategory: '舌色',
    simpleDescription: '舌色浅淡，白色偏多红色偏少',
    fullDescription: '淡白舌主虚证、寒证，为气血两虚、阳虚寒盛之象。舌色较正常淡红舌更为浅淡，红色明显减少甚至全无血色，甚者白如枯骨。淡白舌多由气血亏虚不能上荣于舌所致，常见于贫血、慢性消耗性疾病。若淡白而胖嫩，多为阳虚水泛；淡白而瘦薄，则为气血两虚之重证。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌色浅淡少红', '主虚证寒证', '气血亏虚之象'],
    imageHint: '舌体颜色浅淡偏白，红色成分显著减少'
  },
  {
    id: 'tongue-03',
    name: '红舌',
    pinyin: 'hóng shé',
    category: 'tongue',
    subcategory: '舌色',
    simpleDescription: '舌色鲜红，较淡红舌为深',
    fullDescription: '红舌主热证，为热盛血涌、气血沸腾之象。舌色鲜红，较正常淡红舌明显为深，红活有力。红舌可见于实热证与虚热证：实热者舌红而苍老起刺，苔多黄燥；虚热者舌红而少苔或无苔，或有裂纹。深红而干为热入营血，耗伤津液；舌尖红赤为心火上炎；舌边红赤为肝胆火盛。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌色鲜红深于常', '主热证', '热盛血涌之象'],
    imageHint: '舌体呈鲜红色，颜色明显深于淡红舌'
  },
  {
    id: 'tongue-04',
    name: '绛舌',
    pinyin: 'jiàng shé',
    category: 'tongue',
    subcategory: '舌色',
    simpleDescription: '舌色深红如绛色，较红舌更深',
    fullDescription: '绛舌主里热深重，为热入营血、血热炽盛之危象。舌色深红带暗，色如绛紫，较红舌更深更重，多由红舌发展而来。绛舌常见于温病热入营血阶段，提示病邪已深入血分。绛而干燥为热盛伤阴；绛而光亮如镜为胃阴大伤；绛而紫暗为血瘀热结；绛舌无苔为阴虚火旺之重证，预后多不良。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌色深红带暗', '主里热深重', '热入营血之象'],
    imageHint: '舌体呈深红色略带暗紫，色如绛紫'
  },
  {
    id: 'tongue-05',
    name: '紫舌',
    pinyin: 'zǐ shé',
    category: 'tongue',
    subcategory: '舌色',
    simpleDescription: '舌色青紫或紫暗，主气血瘀滞',
    fullDescription: '紫舌主血行瘀滞，多由气血运行不畅所致。舌色青紫或紫暗，可涉及全舌或局部。紫舌主病有寒热之分：紫而干枯少津、色深紫红，属热盛伤津、血热瘀滞；紫而淡润、色青紫偏蓝，属寒凝血瘀。舌有紫色斑点或瘀斑，为瘀血内停之征，常见于癥瘕积聚、心脉瘀阻等病证。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌色青紫紫暗', '主气血瘀滞', '有寒热之分'],
    imageHint: '舌体呈青紫色或紫暗色，或有瘀斑瘀点'
  },
  {
    id: 'tongue-06',
    name: '青舌',
    pinyin: 'qīng shé',
    category: 'tongue',
    subcategory: '舌色',
    simpleDescription: '舌色青如皮肤暴露之青色血管',
    fullDescription: '青舌主阴寒内盛、血脉瘀阻，为阳气衰微、阴寒凝滞之重证。舌色青暗，全舌均匀呈青色或青紫，色如靛蓝，多由气血凝滞、血脉不活所致。青舌可见于阴寒内盛、阳气欲绝之危重病证；青舌兼淡为阳虚寒盛；青舌兼紫为瘀血内阻；青舌而滑为寒湿内停。青舌多属病势危重，需急投温阳散寒之剂。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌色青暗如靛蓝', '主阴寒内盛', '阳气衰微之象'],
    imageHint: '舌体呈青色或青紫色，色如靛蓝'

  // ============================================================
  // 舌象 — 舌形 (Tongue Shape)
  // ============================================================
  },
  {
    id: 'tongue-07',
    name: '老舌',
    pinyin: 'lǎo shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌体苍老，纹理粗糙，形色坚敛',
    fullDescription: '老舌主实证，为邪气盛实、正气未衰之征。舌体苍老坚敛，纹理粗糙干燥，舌色多深暗，舌形挺硬不柔软。老舌多见于外感热病邪正交争之际，或内伤杂病痰浊瘀血内阻之实证。凡舌质苍老者，不论苔色如何，病多属实。老舌兼红为实热；老舌兼紫为血瘀；老舌苔厚腻为痰湿食积。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌体苍老坚敛', '纹理粗糙', '主实证'],
    imageHint: '舌体表面纹理粗糙，质地坚敛不柔软'
  },
  {
    id: 'tongue-08',
    name: '嫩舌',
    pinyin: 'nèn shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌体娇嫩，纹理细腻，形色浮胖',
    fullDescription: '嫩舌主虚证，为气血不足、阳气虚衰之征。舌体娇嫩柔软，纹理细腻光滑，舌色多浅淡，舌形浮胖边有齿痕。嫩舌多见于各种虚证：气血两虚者舌淡嫩少苔；阳虚水泛者舌淡嫩胖大有齿痕；阴虚火旺者舌红嫩少苔或无苔。嫩舌与老舌相对，一虚一实，为辨证之重要依据。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌体娇嫩柔软', '纹理细腻', '主虚证'],
    imageHint: '舌体显得娇嫩柔软，表面纹理细腻光滑'
  },
  {
    id: 'tongue-09',
    name: '胖大舌',
    pinyin: 'pàng dà shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌体较正常肥大，充盈满口',
    fullDescription: '胖大舌主水湿痰饮内停，为脾肾阳虚、水湿泛滥之象。舌体明显大于正常，充盈满口甚至伸舌难以回缩，舌色多淡白，边有齿痕。胖大舌多由脾肾阳虚、水湿不化所致：舌淡白胖嫩为阳虚水泛；舌红胖大为湿热内蕴；舌紫暗胖大为瘀血夹水。胖大舌兼苔白滑为寒湿内停；兼苔黄腻为湿热交阻。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌体肥大充盈满口', '主水湿痰饮', '边有齿痕'],
    imageHint: '舌体明显肥大，充满口腔，边缘可见齿痕'
  },
  {
    id: 'tongue-10',
    name: '瘦薄舌',
    pinyin: 'shòu báo shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌体瘦小而薄，较正常明显缩小',
    fullDescription: '瘦薄舌主气血两虚、阴虚火旺，为舌体失于濡养之象。舌体瘦小而薄，较正常明显缩小，伸舌时舌体瘦削不充。瘦薄舌主病：舌淡白瘦薄为气血两虚，无以充养舌体；舌红瘦薄少苔或无苔为阴虚火旺、津液耗伤；舌紫暗瘦薄为瘀血内阻、新血不生。瘦薄舌多见于慢性消耗性疾病后期及严重营养不良者。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌体瘦小薄削', '主气血不足阴虚', '失于濡养之象'],
    imageHint: '舌体明显瘦小薄削，体积较正常舌缩小'
  },
  {
    id: 'tongue-11',
    name: '点刺舌',
    pinyin: 'diǎn cì shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌面有红色或黑色星点突起如刺',
    fullDescription: '点刺舌主热盛，为热毒炽盛、血热沸腾之象。舌面出现红色、绛色或黑色星点，突起如刺，扪之碍手，多由蕈状乳头增生肥大、充血水肿所致。点刺舌常见于温热病邪热亢盛阶段：红刺为热入营血；黑刺为热极阴伤。点刺分布于舌尖为心火亢盛；分布于舌边为肝胆火盛；分布于舌中为胃肠热盛。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌面星点突起如刺', '主热盛', '热毒炽盛之象'],
    imageHint: '舌面可见红色或黑色点状突起物，形如芒刺'
  },
  {
    id: 'tongue-12',
    name: '裂纹舌',
    pinyin: 'liè wén shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌面有深浅不一、形状各异之裂纹',
    fullDescription: '裂纹舌主阴血亏虚、舌体失养，为热盛伤阴、血虚不润之征。舌面出现纵行、横行或网状裂纹，深浅长短不一，可呈"人"字形、"川"字形或放射状。舌红绛有裂纹为热盛伤阴；舌淡白有裂纹为气血两虚；舌红嫩有裂纹为阴虚火旺。先天性裂纹舌若无任何症状，属生理变异，不作病论。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌面裂纹深浅不一', '主阴血亏虚', '舌体失养之象'],
    imageHint: '舌面可见纵行或网状裂纹，深浅长短各异'
  },
  {
    id: 'tongue-13',
    name: '齿痕舌',
    pinyin: 'chǐ hén shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌体边缘有牙齿压迫之痕迹',
    fullDescription: '齿痕舌主脾虚湿盛，为脾阳不振、水湿内停之象。舌体边缘可见牙齿压迫形成的凹凸痕迹，多与胖大舌并见。舌淡白胖嫩边有齿痕为脾肾阳虚、水湿不化；舌淡红边有齿痕为脾气虚弱、运化失健；舌红胖边有齿痕为湿热内蕴。齿痕舌多见于消化系统功能低下、水肿及内分泌失调等病证。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌边有牙印痕迹', '主脾虚湿盛', '多伴胖大舌'],
    imageHint: '舌体边缘可见齿状凹凸痕迹，常伴舌体胖大'
  },
  {
    id: 'tongue-14',
    name: '芒刺舌',
    pinyin: 'máng cì shé',
    category: 'tongue',
    subcategory: '舌形',
    simpleDescription: '舌面蕈状乳头增生肥大，高起如芒刺',
    fullDescription: '芒刺舌主邪热极盛，为热入营血、血热壅盛之重证。舌面蕈状乳头明显增生、充血肿大，高起如芒刺，扪之粗糙碍手，色多红绛。芒刺舌较点刺舌更为严重，芒刺越大越多提示热势越重。芒刺干燥色黑为热极津枯；芒刺色绛为热入血分。芒刺分布于特定部位可帮助定位病位，如舌尖芒刺为心火亢极。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['乳头增生如芒刺', '主邪热极盛', '热入营血之象'],
    imageHint: '舌面蕈状乳头明显高起，形如芒刺，色多红绛'

  // ============================================================
  // 舌象 — 苔色 (Coating Color)
  // ============================================================
  },
  {
    id: 'tongue-15',
    name: '白苔',
    pinyin: 'bái tāi',
    category: 'tongue',
    subcategory: '苔色',
    simpleDescription: '舌苔呈白色，为最常见之苔色',
    fullDescription: '白苔主表证、寒证，为舌苔中最常见之色。白苔有厚薄润燥之分：薄白苔为正常舌苔，亦见于外感表证初起；白厚苔为里寒证或寒湿内停；白腻苔为湿浊内蕴；白燥苔为燥热伤津。白苔可见于多种病证，需结合苔质、苔润及舌色综合判断。白如积粉为瘟疫邪热内蕴；白苔如碱为胃中宿滞夹秽浊之邪。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔色白', '主表证寒证', '有厚薄润燥之分'],
    imageHint: '舌面覆盖白色苔状物，厚薄程度不等'
  },
  {
    id: 'tongue-16',
    name: '黄苔',
    pinyin: 'huáng tāi',
    category: 'tongue',
    subcategory: '苔色',
    simpleDescription: '舌苔呈黄色，主热证里证',
    fullDescription: '黄苔主热证、里证，为邪热熏蒸于舌之象。苔色越深提示热势越重：淡黄为微热不重；深黄为热势已盛；焦黄为热极津枯。黄苔多与白苔转化相关，由白转黄为表邪入里化热之征。黄薄苔为风热表证或里热尚轻；黄厚燥苔为阳明腑实证；黄腻苔为湿热内蕴；黄滑苔为湿热夹寒。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔色黄', '主热证里证', '苔色深浅辨热势'],
    imageHint: '舌苔呈黄色，可从淡黄到焦黄不等'
  },
  {
    id: 'tongue-17',
    name: '灰苔',
    pinyin: 'huī tāi',
    category: 'tongue',
    subcategory: '苔色',
    simpleDescription: '舌苔呈浅黑色或灰褐色，介于黑白之间',
    fullDescription: '灰苔主里热重证或寒湿深重，为病情较重之征象。苔色浅黑带灰，可由黄苔转化而来，亦可由白苔转化而成。灰苔主病有寒热两端：灰而干燥起刺为热极伤阴、津枯火炽；灰而滑润为寒湿内停、阳气衰微。灰苔为黑苔之渐，病势较黑苔稍轻，但已属重症，需结合全身症状仔细辨证。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔色浅黑带灰', '主里热或寒湿', '病势较重之象'],
    imageHint: '舌苔呈灰褐色或浅黑色，介于白苔与黑苔之间'
  },
  {
    id: 'tongue-18',
    name: '黑苔',
    pinyin: 'hēi tāi',
    category: 'tongue',
    subcategory: '苔色',
    simpleDescription: '舌苔呈黑色，主病危重之征',
    fullDescription: '黑苔主病极重，为热极或寒极之危象。苔色全黑或焦黑，多由灰苔或黄苔转化而来。黑苔有寒热之分：黑而干燥起芒刺为热极津枯、火极似水之象；黑而滑润为阳虚寒盛、阴寒内结之征；黑而黏腻为痰湿内盛。黑苔多提示病情危重，预后多不良，但亦有因饮食染色所致之假黑苔，如食橄榄、乌梅、槟榔等染苔。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔色黑', '主病危重', '有寒热之分'],
    imageHint: '舌苔呈黑色或焦黑色，为病情危重之征'
  },
  {
    id: 'tongue-19',
    name: '绿苔',
    pinyin: 'lǜ tāi',
    category: 'tongue',
    subcategory: '苔色',
    simpleDescription: '舌苔呈绿色，主湿热秽浊之邪',
    fullDescription: '绿苔主湿热秽浊内蕴，为湿热交蒸、秽浊之邪上泛于舌之象。苔色绿染，或浅或深，多由白苔与黄苔混杂而成。绿苔多见于湿热病、瘟疫及肝胆疾病。苔绿而厚腻为湿热痰浊内蕴；苔绿而干燥为热盛津伤夹湿；苔绿而滑为寒湿秽浊内停。绿苔临床较少见，一旦出现多提示病邪复杂、病情深重。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔色绿', '主湿热秽浊', '病情复杂之象'],
    imageHint: '舌苔呈绿色或绿染，深浅不等'

  // ============================================================
  // 舌象 — 苔质 (Coating Quality)
  // ============================================================
  },
  {
    id: 'tongue-20',
    name: '薄苔',
    pinyin: 'bó tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '舌苔薄薄一层，隐约可见舌质',
    fullDescription: '薄苔为正常舌苔，提示病邪轻浅或胃气尚和。苔质薄而不厚，均匀铺于舌面，透过苔层隐约可见舌质颜色。薄苔常见于健康人，亦可见于外感表证或疾病初起阶段，病邪未深入里。薄白苔为风寒表证；薄黄苔为风热表证；薄白干苔为表证伤津。薄苔为胃气上蒸所生，若胃气充盛则苔薄而匀，若胃气衰败则苔剥或无苔。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔薄可见舌质', '为正常苔质', '主病轻浅'],
    imageHint: '舌苔薄薄一层均匀铺开，透过苔层可见舌体颜色'
  },
  {
    id: 'tongue-21',
    name: '厚苔',
    pinyin: 'hòu tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '舌苔较厚，无法透见舌质',
    fullDescription: '厚苔主里证、实证，为邪气入里、痰湿食积之象。苔质厚而密布，完全遮盖舌质，无法透见舌体颜色。厚苔多由薄苔逐渐增厚而来，提示病邪由表入里或体内有形之邪积聚。白厚苔为寒湿内停或中焦寒凝；黄厚苔为里热壅盛；厚腻苔为湿浊痰饮内蕴；厚腐苔为食积不化。厚苔消退为病退之征，若骤然消退为胃气败绝。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔厚不见舌质', '主里证实证', '邪气入里之象'],
    imageHint: '舌苔厚密覆盖舌面，无法看到舌体颜色'
  },
  {
    id: 'tongue-22',
    name: '腻苔',
    pinyin: 'nì tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '苔质细腻致密，如油涂面，刮之不去',
    fullDescription: '腻苔主湿浊内蕴、阳气被遏，为痰饮湿浊停聚于中之象。苔质细腻致密，颗粒细小均匀，紧贴舌面如油涂粉铺，刮之不易脱落。白腻苔为寒湿内停；黄腻苔为湿热内蕴；厚腻苔为食积痰浊；滑腻苔为痰湿壅盛。腻苔多见于消化系统疾病、呼吸系统痰饮及代谢性疾病。腻苔消退为湿浊化解之佳兆。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔质细腻如油涂', '刮之不去', '主湿浊内蕴'],
    imageHint: '舌苔细腻致密，如油涂面粉铺于舌面'
  },
  {
    id: 'tongue-23',
    name: '腐苔',
    pinyin: 'fǔ tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '苔质疏松如豆腐渣，刮之易去',
    fullDescription: '腐苔主食积胃肠、痰浊内蕴，为胃中腐浊之气上泛之象。苔质疏松粗大，颗粒明显，形如豆腐渣或碎米粒堆铺舌面，刮之易去。腐苔多见于饮食不节、食积不化、胃肠功能紊乱者。白腐苔为胃中食积化腐；黄腐苔为湿热腐浊内蕴。腐苔与腻苔鉴别要点：腐苔疏松易刮去，腻苔细腻难刮去。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔质疏松如渣', '刮之易去', '主食积痰浊'],
    imageHint: '舌苔疏松粗大如豆腐渣状，刮之即去'
  },
  {
    id: 'tongue-24',
    name: '剥苔',
    pinyin: 'bō tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '舌苔部分脱落，剥落处光滑无苔',
    fullDescription: '剥苔主胃气阴两伤、气血亏虚，为胃之气阴不足不能上蒸生苔之象。舌苔部分脱落，剥落处舌面光滑无苔，界限分明。剥苔有轻重之分：局部剥苔为胃之气阴已伤尚未严重；大片剥苔为胃气大伤；全舌光剥无苔即镜面舌，为胃阴枯竭。舌红剥苔为阴虚火旺；舌淡剥苔为气血两虚。剥苔兼见腻苔为痰浊未化而正气已伤。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔质部分脱落', '剥落处光滑', '主胃气阴伤'],
    imageHint: '舌苔呈斑块状脱落，剥落处舌面光滑无苔'
  },
  {
    id: 'tongue-25',
    name: '镜面舌',
    pinyin: 'jìng miàn shé',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '舌面光滑如镜，全无苔垢',
    fullDescription: '镜面舌为危重征象，主胃阴枯竭、胃气大伤。舌面光滑如镜，全无苔垢覆盖，舌质红绛或淡白，舌体瘦薄。镜面舌多由剥苔发展而来，提示胃之气阴已极度耗竭，生化之源枯竭，病情危重。舌红绛如镜面为热盛阴竭、津液大伤；舌淡白如镜面为气血枯竭、阳气衰微。镜面舌预后多不良，急宜大补气阴以救危亡。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['舌面全无苔垢', '光滑如镜面', '胃阴枯竭之象'],
    imageHint: '舌面完全无苔，光滑明亮如镜面一般'
  },
  {
    id: 'tongue-26',
    name: '有根苔',
    pinyin: 'yǒu gēn tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '舌苔紧贴舌面，有根而生，刮之难去',
    fullDescription: '有根苔为胃气尚存之征，乃胃气上蒸、津液上潮所生之真苔。苔质紧贴舌面，与舌质紧密相连，刮之难去或去后仍有痕迹，提示胃气充足、正气未衰。有根苔不论厚薄润燥，皆为胃气尚存之象，病虽重而正气未败。若原有根之厚苔逐渐消退转为薄苔，为病退正复之佳兆；若骤然消退如剥落状，则为胃气败绝之征。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔有根紧贴舌面', '刮之难去', '胃气尚存之象'],
    imageHint: '舌苔紧贴舌面生长，与舌质结合紧密'
  },
  {
    id: 'tongue-27',
    name: '无根苔',
    pinyin: 'wú gēn tāi',
    category: 'tongue',
    subcategory: '苔质',
    simpleDescription: '舌苔浮于舌面，似浮涂一层，刮之即去',
    fullDescription: '无根苔为胃气衰败、正气不足之征，乃胃之气阴衰败不能上蒸续生新苔所致。苔质浮于舌面，与舌质不相连结，似浮涂一层，刮之即去、去后无迹。无根苔多见于久病、重病后期，为胃气将绝之象。无根白苔为胃气衰败、虚寒内盛；无根黄苔为虚热上浮；无根厚苔为胃气将绝而邪气独留。无根苔预后多不佳。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔浮舌面似浮涂', '刮之即去无迹', '胃气衰败之象'],
    imageHint: '舌苔浮于舌面似浮涂一层，不紧贴舌质'

  // ============================================================
  // 舌象 — 苔润 (Coating Moisture)
  // ============================================================
  },
  {
    id: 'tongue-28',
    name: '润苔',
    pinyin: 'rùn tāi',
    category: 'tongue',
    subcategory: '苔润',
    simpleDescription: '舌苔干湿适中，润泽光滑，为正常苔润',
    fullDescription: '润苔为正常苔润状态，提示津液充足、气化正常。舌苔表面干湿适中，润泽光滑不燥不湿，为津液上布、胃气充和之象。润苔可见于健康人，亦可见于疾病过程中尚未伤津者，提示体内津液代谢正常。即使患病，若见润苔说明津液未伤、正气尚充，预后较好。若润苔转为燥苔则提示津液已伤；燥苔转为润苔则为津液来复之佳兆。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['干湿适中', '润泽光滑', '津液充足之象'],
    imageHint: '舌苔表面润泽光滑，干湿程度适中'
  },
  {
    id: 'tongue-29',
    name: '滑苔',
    pinyin: 'huá tāi',
    category: 'tongue',
    subcategory: '苔润',
    simpleDescription: '舌苔水分过多，伸舌欲滴，扪之湿滑',
    fullDescription: '滑苔主寒湿内停、阳虚水泛，为津液不能正常输布而停聚于舌之象。舌苔水分明显过多，舌面湿滑光亮，伸舌时似有津液欲滴，扪之湿滑不涩。滑苔多见于寒湿证、痰饮证及阳虚水肿证。白滑苔为寒湿内盛；黄滑苔为湿热交结；滑苔兼胖大为阳虚水泛。滑苔与润苔之别在于水分多少，润苔适度而滑苔水分太过。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔面水分过多', '伸舌欲滴', '主寒湿内停'],
    imageHint: '舌面水分过多湿滑光亮，似有津液欲滴下'
  },
  {
    id: 'tongue-30',
    name: '燥苔',
    pinyin: 'zào tāi',
    category: 'tongue',
    subcategory: '苔润',
    simpleDescription: '舌苔干燥乏津，望之干枯，扪之涩手',
    fullDescription: '燥苔主热盛伤津或阴液亏耗，为津液不能上布于舌之象。舌苔干燥缺乏津液，望之于枯不润，扪之粗糙涩手，甚则苔燥起裂。燥苔多见于热性病高热伤津阶段，亦可见于大汗、大吐、大下之后津液耗伤者，或久病阴液亏损、失血过多者。白燥苔为燥热伤肺；黄燥苔为阳明热盛伤津；黑燥苔为热极津枯。苔由润转燥为津伤加重之征。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔面干燥乏津', '扪之涩手', '主热盛伤津'],
    imageHint: '舌苔干燥不润，表面干枯起裂'
  },
  {
    id: 'tongue-31',
    name: '糙苔',
    pinyin: 'cāo tāi',
    category: 'tongue',
    subcategory: '苔润',
    simpleDescription: '舌苔粗糙干涩，甚者如砂石触感',
    fullDescription: '糙苔为燥苔之甚者，主热极津枯、阴液涸竭，为津伤最重之苔润状态。舌苔极度干燥粗糙，望之如干砂，扪之如砂石触手，苔质硬糙，毫无润泽之感，甚则苔起芒刺、裂口出血。糙苔多见于温热病极期热盛阴竭之时，或内伤杂病阴液枯涸之晚期。糙苔而色黑焦为热极津枯、火极似水；糙苔而色黄焦为阳明腑实、津液大伤。',
    standardSource: '《中医药诊断词汇 第3部分：舌象》GB/T 30232.3',
    characteristics: ['苔面粗糙干涩', '触之如砂石', '热极津枯之象'],
    imageHint: '舌苔极度干燥粗糙，如干砂石状毫无润泽'

  // ============================================================
  // 脉象 — 浮脉类 (Superficial Pulse Category)
  // ============================================================
  },
  {
    id: 'pulse-01',
    name: '浮脉',
    pinyin: 'fú mài',
    category: 'pulse',
    subcategory: '浮脉类',
    simpleDescription: '轻取即得，重按反减，如水漂木',
    fullDescription: '浮脉主表证，为外感病邪在表之象。脉位浅表，轻取即得明显搏动，重按稍减但不空虚无根，如木浮于水、漂于水面。浮脉有力为表实证，邪气盛而正气不虚；浮脉无力为表虚证，正气已虚而邪气未尽。浮紧为风寒表证；浮数为风热表证；浮滑为表证夹痰；浮而有力为表实，浮而无力为表虚。内伤久病见浮脉为虚阳浮越之危象。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['轻取即得', '重按反减', '主表证'],
    imageHint: '脉位浅表如水漂木，轻按即有感觉'
  },
  {
    id: 'pulse-02',
    name: '洪脉',
    pinyin: 'hóng mài',
    category: 'pulse',
    subcategory: '浮脉类',
    simpleDescription: '脉体宽大，来盛去衰，如波涛汹涌',
    fullDescription: '洪脉主气分热盛，为邪热亢盛、气血沸腾之象。脉形宽大，搏动有力，来势汹涌如波涛拍岸，去势徐缓如浪退沙滩，脉管饱满充实。洪脉多见于外感热病阳明气分热盛阶段，如大热、大汗、大渴之阳明经证。洪而有力为实热；洪而无力或洪大中空为虚热或正气已衰。久病、失血、久泻见洪脉多为危重之候。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉体宽大', '来盛去衰', '主气分热盛'],
    imageHint: '脉来如波涛汹涌，去如浪退之势'
  },
  {
    id: 'pulse-03',
    name: '濡脉',
    pinyin: 'rú mài',
    category: 'pulse',
    subcategory: '浮脉类',
    simpleDescription: '浮而细软，如帛浮水，轻手可得',
    fullDescription: '濡脉主虚证、湿证，为气血亏虚或湿困阳气之象。脉位浮浅，脉体细软无力，轻取可得而重按渐无，如帛絮漂浮于水面，轻触即感而重按则散。濡脉多见于脾虚湿困、气血两虚之证。濡而兼缓为湿邪内停；濡而兼细为气血不足；濡而兼数为湿热交蒸。濡脉与弱脉相近，但濡脉浮而弱脉沉，以此为辨。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['浮而细软', '如帛浮水', '主虚证湿证'],
    imageHint: '脉浮细软如帛絮浮于水面'
  },
  {
    id: 'pulse-04',
    name: '散脉',
    pinyin: 'sàn mài',
    category: 'pulse',
    subcategory: '浮脉类',
    simpleDescription: '浮散无根，至数不齐，按之消失',
    fullDescription: '散脉主元气离散、脏腑精气衰竭，为危重之脉象。脉位浮浅散漫，浮取即觉脉形散乱不聚，至数不齐、大小不等，重按则脉形消失无根，如杨花飘散于空中、漫无定踪。散脉见于久病重病、元气将脱之际，为脏腑精气衰败、气血将绝之征。散脉一旦出现多属病情危重，预后极差，急宜大补元气以固脱救逆。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['浮散无根', '至数不齐', '主元气离散'],
    imageHint: '脉浮散不聚如杨花飘散，重按则无'
  },
  {
    id: 'pulse-05',
    name: '芤脉',
    pinyin: 'kōu mài',
    category: 'pulse',
    subcategory: '浮脉类',
    simpleDescription: '浮大中空，如按葱管，边实中虚',
    fullDescription: '芤脉主失血伤阴，为阴血暴亡、血脉空虚之象。脉位浮浅，脉体阔大而中间空虚，轻取宽大但重按中间无脉，如以手按葱管之感觉：两边有而中间空，外实而内虚。芤脉多见于大失血之后，如吐血、衄血、崩漏、外伤大出血等。芤脉亦可见于大汗、大吐、大下之后津液暴脱者。芤脉持续不退提示阴血未能复充，若转为革脉则病情更重。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['浮大中空', '如按葱管', '主失血伤阴'],
    imageHint: '脉浮大中间空虚如按葱管之感觉'

  // ============================================================
  // 脉象 — 沉脉类 (Deep Pulse Category)
  // ============================================================
  },
  {
    id: 'pulse-06',
    name: '沉脉',
    pinyin: 'chén mài',
    category: 'pulse',
    subcategory: '沉脉类',
    simpleDescription: '轻取不应，重按始得，如石沉水底',
    fullDescription: '沉脉主里证，为病邪在里、气血内困之象。脉位深沉，轻取不明显或难以触知，用力重按至筋骨乃得明显搏动，如石沉水底、必须重按方能触及。沉脉有力为里实证，如寒凝、气滞、血瘀、食积等有形之邪内结；沉脉无力为里虚证，如阳气不足、脏腑虚衰。沉紧为里寒；沉数为里热；沉滑为痰饮食积；沉涩为血瘀气滞。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['轻取不应', '重按始得', '主里证'],
    imageHint: '脉位深沉如石沉水底，需重按至筋骨方得'
  },
  {
    id: 'pulse-07',
    name: '伏脉',
    pinyin: 'fú mài',
    category: 'pulse',
    subcategory: '沉脉类',
    simpleDescription: '重按至骨始得，甚则伏而不见',
    fullDescription: '伏脉主邪闭、厥证、痛极，为阳气闭伏、气血郁滞之危重脉象。脉位极深，较沉脉更深一层，须重按至筋骨之间甚至推筋着骨方可触及，甚者伏匿不见。伏脉多见于剧烈疼痛、寒邪内闭、阳气衰微欲脱、霍乱吐泻等危急病证。伏而有力为实邪内闭，如寒凝、食积、气闭；伏而无力为阳气欲绝，如厥证、脱证。伏脉得汗而解为佳兆。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['重按至骨方得', '脉位极深', '主邪闭痛极'],
    imageHint: '脉位极深须推筋着骨始得，甚则伏匿不见'
  },
  {
    id: 'pulse-08',
    name: '弱脉',
    pinyin: 'ruò mài',
    category: 'pulse',
    subcategory: '沉脉类',
    simpleDescription: '沉细无力，按之欲绝，如棉絮入水',
    fullDescription: '弱脉主气血不足、阳气虚衰，为元气亏虚、脉道不充之象。脉位沉而细小，搏动无力，重按始得但按之欲绝、指下感觉微弱不显，如棉絮沉入水底之轻浮无力感。弱脉多见于久病体虚、气血两亏之证，尤以阳气虚衰为著。弱脉兼涩为血虚；弱脉兼数为虚热；弱脉兼迟为虚寒。新病见弱脉为正气已伤；久病见弱脉为元气衰败。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['沉细无力', '按之欲绝', '主气血不足'],
    imageHint: '脉沉细无力如棉絮入水，重按欲绝'
  },
  {
    id: 'pulse-09',
    name: '牢脉',
    pinyin: 'láo mài',
    category: 'pulse',
    subcategory: '沉脉类',
    simpleDescription: '沉按实大弦长，坚牢不移，如按鼓革',
    fullDescription: '牢脉主阴寒内盛、癥积痞块，为寒凝气结、积聚内着之象。脉位沉而有力，脉体实大弦长，坚牢不移、按之不移，如按鼓革之硬实感。牢脉多见于癥瘕积聚、疝气痞块等有形之邪内结之病，尤以阴寒凝结者为多。牢脉弦而有力为肝气郁结；牢大而实为寒凝食积。牢脉与革脉均如按鼓革，但牢脉沉而革脉浮，以此为辨。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['沉按实大弦长', '坚牢不移', '主阴寒内盛'],
    imageHint: '脉沉而实大弦长，如按鼓革之硬实感'

  // ============================================================
  // 脉象 — 迟脉类 (Slow Pulse Category)
  // ============================================================
  },
  {
    id: 'pulse-10',
    name: '迟脉',
    pinyin: 'chí mài',
    category: 'pulse',
    subcategory: '迟脉类',
    simpleDescription: '脉来迟慢，一息不足四至（<60次/分）',
    fullDescription: '迟脉主寒证，为阳气不足、气血运行迟缓之象。脉来迟慢，一息脉动不足四至，成人每分钟不足六十次。迟脉有力为寒实证，如寒凝气滞、寒积肠胃；迟脉无力为虚寒证，如阳虚内寒、心阳不振。迟而浮为表寒；迟而沉为里寒；迟而涩为寒凝血瘀；迟而滑为寒痰内停。热证见迟脉为邪热结聚、血脉壅滞不通之征。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['一息不足四至', '脉来迟慢', '主寒证'],
    imageHint: '脉搏频率明显减慢，一息间搏动不足四次'
  },
  {
    id: 'pulse-11',
    name: '缓脉',
    pinyin: 'huǎn mài',
    category: 'pulse',
    subcategory: '迟脉类',
    simpleDescription: '一息四至，来去和缓均匀，不疾不徐',
    fullDescription: '缓脉有常脉与病脉之分。常缓脉一息四至，脉来从容和缓、均匀有力，为胃气充足、气血调和之平脉，乃健康人应有之脉象。病缓脉虽亦一息四至，但来去怠慢无力、松弛不振，主湿证、脾虚。缓脉兼滑为痰湿内蕴；缓脉兼涩为血虚夹湿；缓脉兼大为风虚。浮缓为风邪在表；沉缓为寒湿内停。久病见缓脉为正气来复之征。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['一息四至', '来去和缓', '常脉主胃气充和'],
    imageHint: '脉搏从容和缓均匀，不疾不徐'
  },
  {
    id: 'pulse-12',
    name: '涩脉',
    pinyin: 'sè mài',
    category: 'pulse',
    subcategory: '迟脉类',
    simpleDescription: '往来艰涩不畅，如轻刀刮竹，滞涩不滑利',
    fullDescription: '涩脉主气滞血瘀、精伤血少，为脉道不利、气血运行涩滞之象。脉来艰涩不畅，搏动不流利，如轻刀刮竹之滞涩感，或如病蚕食叶之缓慢涩滞。涩而有力为气滞血瘀，可见于癥瘕积聚、心脉瘀阻；涩而无力为精亏血少，可见于失血、久病阴伤、精血枯竭。涩脉兼沉为血瘀；涩脉兼浮为表虚；涩脉兼迟为寒凝。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['往来艰涩不畅', '如轻刀刮竹', '主气滞血瘀'],
    imageHint: '脉搏往来艰涩不流利如轻刀刮竹之感'
  },
  {
    id: 'pulse-13',
    name: '结脉',
    pinyin: 'jié mài',
    category: 'pulse',
    subcategory: '迟脉类',
    simpleDescription: '脉来缓慢，时有中止，止无定数，良久复来',
    fullDescription: '结脉主阴盛气结、寒凝血瘀，为阴寒内盛、阳气被遏、气血凝滞之象。脉来迟慢而有不规则间歇，间歇无固定节律，中止后复来之脉稍快，良久再至。结脉有力为寒凝实证，如寒痰血瘀阻痹心脉；结脉无力为阳虚虚证，如心阳不振、气血虚衰。结脉见于外感为邪气阻滞；见于内伤为脏腑气衰。结脉与代脉鉴别：结脉止无定数而代脉止有定数。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉缓时止', '止无定数', '主阴盛气结'],
    imageHint: '脉搏迟缓且不定时出现间歇停顿'

  // ============================================================
  // 脉象 — 数脉类 (Rapid Pulse Category)
  // ============================================================
  },
  {
    id: 'pulse-14',
    name: '数脉',
    pinyin: 'shuò mài',
    category: 'pulse',
    subcategory: '数脉类',
    simpleDescription: '脉来急促，一息五至以上（>90次/分）',
    fullDescription: '数脉主热证，为热迫血行、气血运行加速之象。脉来急促频数，一息脉动五至以上，成人每分钟九十次以上。数脉有力为实热证，如外感热病邪热亢盛；数脉无力为虚热证，如阴虚火旺、血虚内热。数而浮为表热；数而沉为里热；数而滑为痰热；数而涩为血热瘀滞。久病或失血见数脉为正气将脱之虚象，脉愈数则病愈重。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['一息五至以上', '脉来急促', '主热证'],
    imageHint: '脉搏频率明显增快，一息间搏动五次以上'
  },
  {
    id: 'pulse-15',
    name: '促脉',
    pinyin: 'cù mài',
    category: 'pulse',
    subcategory: '数脉类',
    simpleDescription: '脉来急促，时有中止，止无定数',
    fullDescription: '促脉主阳盛实热、气滞血瘀，为热盛迫血、血行壅滞之象。脉来急数频促而有不规则间歇，止无定数，中止后复来之脉稍快。促脉有力为阳热实证，如热盛气壅、痰食停积、瘀血阻滞；促脉无力为虚脱之象，多见于久病元气衰败、心气大伤之时。促脉与结脉均为有间歇之脉，但促脉数而结脉迟。外感热病见促脉为邪盛正未衰；内伤杂病见促脉为危候。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉数时止', '止无定数', '主阳盛实热'],
    imageHint: '脉搏急促且不规则地出现间歇停顿'
  },
  {
    id: 'pulse-16',
    name: '疾脉',
    pinyin: 'jí mài',
    category: 'pulse',
    subcategory: '数脉类',
    simpleDescription: '脉来急疾，一息七八至（>120次/分）',
    fullDescription: '疾脉主热极阴竭、阳气欲脱，为病情危重之脉象。脉来急疾快速，一息七八至以上，成人每分钟可达一百二十次以上，快于数脉。疾而有力为阳热亢极，多见于温热病极期热盛之极，热毒充斥三焦；疾而无力为阴竭阳越，元阳欲脱之危候。疾脉多提示病情凶险，预后严重，需急投清热救阴或回阳固脱之剂。疾脉进一步发展则可出现绝脉、怪脉。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['一息七八至', '脉来急疾', '主热极阴竭'],
    imageHint: '脉搏极其急促频数，一息间搏动七八次'
  },
  {
    id: 'pulse-17',
    name: '动脉',
    pinyin: 'dòng mài',
    category: 'pulse',
    subcategory: '数脉类',
    simpleDescription: '脉短如豆，滑数有力，关部尤显，动摇不定',
    fullDescription: '动脉主惊、主痛，为阴阳相搏、气血惊动之象。脉形短小而滑数有力，如同滚珠在关部突跳搏动、动摇不定，搏动范围短缩不达寸尺两部，独显于关部如豆粒转动。动脉多见于受惊、恐惧之时，亦可见于剧烈疼痛、脘腹不安之证。动脉与短脉形似，但动脉滑数有力而短脉涩迟无力；动脉与数脉鉴别的要点在于动脉有突跳动摇感。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉短如豆', '滑数有力', '主惊主痛'],
    imageHint: '脉动如豆粒在关部突跳，动摇不定'

  // ============================================================
  // 脉象 — 虚脉类 (Deficient Pulse Category)
  // ============================================================
  },
  {
    id: 'pulse-18',
    name: '虚脉',
    pinyin: 'xū mài',
    category: 'pulse',
    subcategory: '虚脉类',
    simpleDescription: '举之无力，按之空虚，应指松软',
    fullDescription: '虚脉主气血两虚、脏腑虚衰，为正气不足、脉道失充之总象。举之浮取即觉搏动无力，按之则脉体空虚不实，应指松软如棉花，迟大而软，寸关尺三部皆无力。虚脉为诸虚证之总脉象，见于各种气血阴阳虚损之证。虚脉兼浮为表虚；兼沉为里虚；兼迟为虚寒；兼数为虚热。久病见虚脉为正气渐衰之常象；新病骤见虚脉为正气暴脱之危候。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['举按皆无力', '应指松软', '主气血两虚'],
    imageHint: '脉搏浮取按之皆无力，脉体空虚松软'
  },
  {
    id: 'pulse-19',
    name: '细脉',
    pinyin: 'xì mài',
    category: 'pulse',
    subcategory: '虚脉类',
    simpleDescription: '脉细如线，应指明显，细直而软',
    fullDescription: '细脉主气血两虚、诸虚劳损，为脉道不充、气血衰少之象。脉体细小如丝线，但应指明显清晰、细直而软，虽细不绝、虽小犹显。细脉多见于久病体弱、气血亏虚者，亦可见于阳虚水泛之证。细而兼数为阴虚血热；细而兼迟为虚寒；细而兼涩为血虚夹瘀；细而兼弦为肝郁血虚。细脉与微脉鉴别：细脉虽细但应指犹显，微脉则极细而模糊难辨。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉细如线', '应指明显', '主气血两虚'],
    imageHint: '脉体细小如丝线，但应指清晰不断'
  },
  {
    id: 'pulse-20',
    name: '微脉',
    pinyin: 'wēi mài',
    category: 'pulse',
    subcategory: '虚脉类',
    simpleDescription: '极细极软，似有似无，欲绝非绝，至数不清',
    fullDescription: '微脉主阳气衰微、气血大虚，为元气欲脱、脏腑精气衰竭之危重脉象。脉形极细极软，搏动微弱似有似无、欲绝非绝，按之模糊难辨，至数不清。微脉多见于久病重病元气大衰、阳气欲脱之际，如心阳衰惫、气血将绝之危证。微脉与细脉均为细脉类，但细脉虽细而应指明显，微脉则极细而模糊欲绝。微脉一旦出现多属病情极重，急宜回阳救逆。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['极细极软', '似有似无', '主阳气衰微'],
    imageHint: '脉搏极细极软、似有似无，按之模糊不清'
  },
  {
    id: 'pulse-21',
    name: '代脉',
    pinyin: 'dài mài',
    category: 'pulse',
    subcategory: '虚脉类',
    simpleDescription: '脉来中止，止有定数，良久复来，如更代交替',
    fullDescription: '代脉主脏气衰微、气血亏虚，为五脏之气衰败、元气不续之象。脉来时有中止，间歇节律固定，或二动一止、三动一止，止有定数，良久复来，如交替更代之规律。代脉多见于心气衰微、心悸怔忡、胸痹心痛等心脏病证；亦可见于惊恐、跌仆损伤、痛极之时。代脉有力为实证，如气滞血瘀、痰食阻滞；代脉无力为虚证，如脏气衰败。结脉与代脉之别在于结脉止无定数而代脉止有定数。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉止有定数', '良久复来', '主脏气衰微'],
    imageHint: '脉搏有规律地间歇停顿，止有定数'
  },
  {
    id: 'pulse-22',
    name: '短脉',
    pinyin: 'duǎn mài',
    category: 'pulse',
    subcategory: '虚脉类',
    simpleDescription: '脉形短缩，首尾俱短，不及本位',
    fullDescription: '短脉主气虚不足、气滞血瘀，为气不足以充脉、脉道不畅之象。脉形短缩，搏动范围短小，寸部和尺部均感不足，不及本位，仅见于关部或关部上下。短脉无力主气虚，如肺气虚、心气虚、中气不足，不能充养脉道；短脉有力主气滞，如气郁不畅、痰食阻滞而脉道涩滞不利。短脉与动脉鉴别：短脉短涩无力，动脉短而滑数有力。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉形短缩', '不及本位', '主气虚气滞'],
    imageHint: '脉搏搏动范围短小，寸尺两部触感不足'

  // ============================================================
  // 脉象 — 实脉类 (Excess Pulse Category)
  // ============================================================
  },
  {
    id: 'pulse-23',
    name: '实脉',
    pinyin: 'shí mài',
    category: 'pulse',
    subcategory: '实脉类',
    simpleDescription: '举按皆坚，来去俱盛，脉大而长，坚实有力',
    fullDescription: '实脉主实证，为邪气盛实、正气不虚、邪正激烈交争之象。举按皆坚挺有力，来去俱盛，脉体宽大而长，寸关尺三部皆满实有力，如按鼓皮之坚挺感。实脉可见于外感热病邪热亢盛、内伤杂病痰食瘀血等有形之邪内结。实脉兼浮为表实；兼沉为里实；兼数为实热；兼迟为实寒；兼滑为痰食；兼弦为肝实。实脉与虚脉相对，一实一虚为脉之纲领。虚证见实脉为假实真虚之危候。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['举按皆坚', '来去俱盛', '主实证'],
    imageHint: '脉搏浮取重按皆坚实有力，三部皆满实'
  },
  {
    id: 'pulse-24',
    name: '滑脉',
    pinyin: 'huá mài',
    category: 'pulse',
    subcategory: '实脉类',
    simpleDescription: '往来流利，应指圆滑，如珠走盘',
    fullDescription: '滑脉主痰饮、食积、实热，为气血充盛、运行流利之象。脉来往来流利顺畅，应指圆滑滚动，如盘走珠、如珠玉滑转，毫不滞涩。滑脉为气血俱盛之象：妇人妊娠见滑脉为气血充盛以养胎元之常象；病中见滑脉为痰饮内盛或食积停聚。滑而兼数为痰热；滑而兼弦为痰饮肝郁；滑而兼浮为风痰；滑而兼沉为痰食。滑脉与涩脉相对，滑主实而涩主虚。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['往来流利', '应指圆滑', '主痰饮食积'],
    imageHint: '脉搏往来流利如珠走盘，应指圆滑滚动'
  },
  {
    id: 'pulse-25',
    name: '弦脉',
    pinyin: 'xián mài',
    category: 'pulse',
    subcategory: '实脉类',
    simpleDescription: '端直以长，如按琴弦，挺劲有力',
    fullDescription: '弦脉主肝胆病、诸痛、痰饮、疟疾，为气机郁滞、血脉紧张之象。脉形端直而长，挺劲有力，如按琴弦之绷紧挺直感，指下感觉脉管硬直不柔软。弦脉多见于肝胆疾病、高血压、动脉硬化、痛证及疟疾。弦而兼数为肝火亢盛；弦而兼迟为寒凝肝脉；弦而兼滑为痰饮内停；弦而兼细为肝郁血虚。弦脉与紧脉鉴别：弦脉如琴弦挺直而紧脉如绳索绞转。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['端直以长', '如按琴弦', '主肝胆病'],
    imageHint: '脉搏挺劲直长如按琴弦，指下硬直有弹性'
  },
  {
    id: 'pulse-26',
    name: '紧脉',
    pinyin: 'jǐn mài',
    category: 'pulse',
    subcategory: '实脉类',
    simpleDescription: '脉来绷急，如牵绳转索，弹指有力',
    fullDescription: '紧脉主寒证、痛证、宿食，为寒邪侵袭、正邪相争、脉管拘急之象。脉来绷紧急迫，如牵拉绳索之紧张绞转感，又似绳索被拧转时之弹指感，搏动有力而急。紧脉浮而有力为风寒表实证；紧脉沉而有力为寒凝里实证；紧脉兼数为寒邪化热；紧脉兼滑为宿食停积。紧脉与弦脉皆挺劲，但紧脉如绞索之掣急扭转，弦脉如琴弦之挺直端长。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉来绷急', '如牵绳转索', '主寒痛宿食'],
    imageHint: '脉搏绷紧迫急如绳索绞转，弹指有力'
  },
  {
    id: 'pulse-27',
    name: '长脉',
    pinyin: 'cháng mài',
    category: 'pulse',
    subcategory: '实脉类',
    simpleDescription: '脉形长直，超过本位，首尾端直',
    fullDescription: '长脉有常脉与病脉之分。脉形长直，搏动范围超过寸关尺三部，上至鱼际下至尺泽，首尾端直、如循长竿。常长脉为气血充盛、健康长寿之征，脉长而和缓从容、节律均匀。病长脉则长而硬直有力、失于和缓，主肝火亢盛、阳热内盛。长而兼弦为肝火上炎；长而兼大为阳热亢盛；长而兼数为热盛。长脉与短脉相对，长脉主有余而短脉主不足。',
    standardSource: '《中医药诊断词汇 第4部分：脉诊》GB/T 30232.4',
    characteristics: ['脉形长直超本位', '首尾端直', '主气血充盛'],
    imageHint: '脉搏搏动范围超越寸关尺三部，首尾端直'
  }
]

/**
 * Get entries filtered by category
 * @param {string} category - 'tongue' or 'pulse'
 * @returns {Array} filtered entries
 */
export function getByCategory(category) {
  return tcmStandards.filter(entry => entry.category === category)
}

/**
 * Get entries filtered by subcategory
 * @param {string} subcategory - e.g. '舌色', '浮脉类'
 * @returns {Array} filtered entries
 */
export function getBySubcategory(subcategory) {
  return tcmStandards.filter(entry => entry.subcategory === subcategory)
}

/**
 * Get entry by id
 * @param {string} id - e.g. 'tongue-01', 'pulse-05'
 * @returns {Object|null} matching entry or null
 */
export function getById(id) {
  return tcmStandards.find(entry => entry.id === id) || null
}

/**
 * Search entries by keyword (matches name, pinyin, description)
 * @param {string} keyword - search term
 * @returns {Array} matching entries
 */
export function searchEntries(keyword) {
  if (!keyword) return []
  const term = keyword.toLowerCase()
  return tcmStandards.filter(entry =>
    entry.name.includes(keyword) ||
    entry.pinyin.toLowerCase().includes(term) ||
    entry.simpleDescription.includes(keyword) ||
    entry.fullDescription.includes(keyword)
  )
}

/**
 * Get all available subcategories
 * @returns {Object} subcategories grouped by category
 */
export function getSubcategories() {
  return {
    tongue: ['舌色', '舌形', '苔色', '苔质', '苔润'],
    pulse: ['浮脉类', '沉脉类', '迟脉类', '数脉类', '虚脉类', '实脉类']
  }
}

export default tcmStandards
