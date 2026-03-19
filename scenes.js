// 儿童识字小报 - 预设场景词库
// 每个场景包含：核心角色与设施、常见物品/工具、环境与装饰

const scenes = {
 超市: {
    name: "超市",
    title: "走进超市",
    core: [
      { pinyin: "shōu yín yuán", hanzi: "收银员" },
      { pinyin: "huò jià", hanzi: "货架" },
      { pinyin: "shōu yín tái", hanzi: "收银台" },
      { pinyin: "gòu wù chē", hanzi: "购物车" },
      { pinyin: "gòu wù lán", hanzi: "购物篮" }
    ],
    items: [
      { pinyin: "píng guǒ", hanzi: "苹果" },
      { pinyin: "niú nǎi", hanzi: "牛奶" },
      { pinyin: "miàn bāo", hanzi: "面包" },
      { pinyin: "jī dàn", hanzi: "鸡蛋" },
      { pinyin: "shuǐ guǒ", hanzi: "水果" },
      { pinyin: "shū cài", hanzi: "蔬菜" },
      { pinyin: "bīng xiāng", hanzi: "冰箱" },
      { pinyin: "jià qián biāo qiān", hanzi: "价格标签" }
    ],
    environment: [
      { pinyin: "chū kǒu", hanzi: "出口" },
      { pinyin: "rù kǒu", hanzi: "入口" },
      { pinyin: "dēng", hanzi: "灯" },
      { pinyin: "qiáng", hanzi: "墙" },
      { pinyin: "dì bǎn", hanzi: "地板" }
    ]
  },
  医院: {
    name: "医院",
    title: "快乐医院",
    core: [
      { pinyin: "yī shēng", hanzi: "医生" },
      { pinyin: "hù shì", hanzi: "护士" },
      { pinyin: "bìng chuáng", hanzi: "病床" },
      { pinyin: "tīng zhěn qì", hanzi: "听诊器" },
      { pinyin: "wēn dù jì", hanzi: "温度计" }
    ],
    items: [
      { pinyin: "yào píng", hanzi: "药瓶" },
      { pinyin: "chuàng kē tiē", hanzi: "创可贴" },
      { pinyin: "kǒu zhào", hanzi: "口罩" },
      { pinyin: "shā bù", hanzi: "纱布" },
      { pinyin: "bǐng gān", hanzi: "饼干" },
      { pinyin: "shuǐ", hanzi: "水" },
      { pinyin: "yī yào xiāng", hanzi: "医药箱" },
      { pinyin: "xué yè jiǎn chá dān", hanzi: "血液检查单" }
    ],
    environment: [
      { pinyin: "mén", hanzi: "门" },
      { pinyin: "chuāng", hanzi: "窗" },
      { pinyin: "yǐ zi", hanzi: "椅子" },
      { pinyin: "guà hào chù", hanzi: "挂号处" },
      { pinyin: "fēn zhěn shì", hanzi: "分诊室" }
    ]
  },
  公园: {
    name: "公园",
    title: "快乐公园",
    core: [
      { pinyin: "huá tī", hanzi: "滑梯" },
      { pinyin: "qiū qiān", hanzi: "秋千" },
      { pinyin: "shā kēng", hanzi: "沙坑" },
      { pinyin: "tiáo tiáo chuán", hanzi: "跳跳船" },
      { pinyin: "pēn quán", hanzi: "喷泉" }
    ],
    items: [
      { pinyin: "cǎo dì", hanzi: "草地" },
      { pinyin: "huā duǒ", hanzi: "花朵" },
      { pinyin: "hú dié", hanzi: "蝴蝶" },
      { pinyin: "xiǎo niǎo", hanzi: "小鸟" },
      { pinyin: "qì qiú", hanzi: "气球" },
      { pinyin: "shā yǔ", hanzi: "沙玩具" },
      { pinyin: "cháng qǐ", hanzi: "长椅" },
      { pinyin: "shù", hanzi: "树" }
    ],
    environment: [
      { pinyin: "lù", hanzi: "路" },
      { pinyin: "dēng", hanzi: "灯" },
      { pinyin: "xiǎo hú", hanzi: "小湖" },
      { pinyin: "xiǎo qiáo", hanzi: "小桥" },
      { pinyin: "guǎn gù shì", hanzi: "管理室" }
    ]
  },
  学校: {
    name: "学校",
    title: "我的学校",
    core: [
      { pinyin: "lǎo shī", hanzi: "老师" },
      { pinyin: "xué shēng", hanzi: "学生" },
      { pinyin: "hēi bǎn", hanzi: "黑板" },
      { pinyin: "kē zhuō", hanzi: "课桌" },
      { pinyin: "yǐ zi", hanzi: "椅子" }
    ],
    items: [
      { pinyin: "shū bāo", hanzi: "书包" },
      { pinyin: "qiān bǐ", hanzi: "铅笔" },
      { pinyin: "bǐ jì běn", hanzi: "笔记本" },
      { pinyin: "xiàng pí", hanzi: "橡皮" },
      { pinyin: "chǐ zi", hanzi: "尺子" },
      { pinyin: "tú huà běn", hanzi: "图画本" },
      { pinyin: "cǎi sè bǐ", hanzi: "彩色笔" },
      { pinyin: "shū", hanzi: "书" }
    ],
    environment: [
      { pinyin: "guó qí", hanzi: "国旗" },
      { pinyin: "tú shū guǎn", hanzi: "图书馆" },
      { pinyin: "cāo chǎng", hanzi: "操场" },
      { pinyin: "láng", hanzi: "廊" },
      { pinyin: "mén", hanzi: "门" }
    ]
  },
  餐厅: {
    name: "餐厅",
    title: "美味餐厅",
    core: [
      { pinyin: "chú shī", hanzi: "厨师" },
      { pinyin: "fú wù yuán", hanzi: "服务员" },
      { pinyin: "cān zhuō", hanzi: "餐桌" },
      { pinyin: "yǐ zi", hanzi: "椅子" },
      { pinyin: "cān jīn zhǐ", hanzi: "餐巾纸" }
    ],
    items: [
      { pinyin: "wǎn", hanzi: "碗" },
      { pinyin: "kuài zi", hanzi: "筷子" },
      { pinyin: "sháo zi", hanzi: "勺子" },
      { pinyin: "bēi zi", hanzi: "杯子" },
      { pinyin: "cài dān", hanzi: "菜单" },
      { pinyin: "mǐ fàn", hanzi: "米饭" },
      { pinyin: "miàn tiáo", hanzi: "面条" },
      { pinyin: "cài", hanzi: "菜" }
    ],
    environment: [
      { pinyin: "shōu yín tái", hanzi: "收银台" },
      { pinyin: "dēng", hanzi: "灯" },
      { pinyin: "chuāng", hanzi: "窗" },
      { pinyin: "zhuāng shì huā", hanzi: "装饰花" },
      { pinyin: "pái zi", hanzi: "牌子" }
    ]
  },
  家: {
    name: "家",
    title: "我的家",
    core: [
      { pinyin: "mā ma", hanzi: "妈妈" },
      { pinyin: "bà ba", hanzi: "爸爸" },
      { pinyin: "wǒ", hanzi: "我" },
      { pinyin: "shā fā", hanzi: "沙发" },
      { pinyin: "diàn shì", hanzi: "电视" }
    ],
    items: [
      { pinyin: "chú guì", hanzi: "橱柜" },
      { pinyin: "chuáng", hanzi: "床" },
      { pinyin: "zhuō zi", hanzi: "桌子" },
      { pinyin: "yǐ zi", hanzi: "椅子" },
      { pinyin: "dēng", hanzi: "灯" },
      { pinyin: "shū", hanzi: "书" },
      { pinyin: "wán jù", hanzi: "玩具" },
      { pinyin: "huā", hanzi: "花" }
    ],
    environment: [
      { pinyin: "mén", hanzi: "门" },
      { pinyin: "chuāng", hanzi: "窗" },
      { pinyin: "qiáng", hanzi: "墙" },
      { pinyin: "dì tǎn", hanzi: "地毯" },
      { pinyin: "guà zhōng", hanzi: "挂钟" }
    ]
  },
  动物园: {
    name: "动物园",
    title: "可爱动物园",
    core: [
      { pinyin: "shī zi", hanzi: "狮子" },
      { pinyin: "dà xiàng", hanzi: "大象" },
      { pinyin: "cháng jǐng lù", hanzi: "长颈鹿" },
      { pinyin: "hóu zi", hanzi: "猴子" },
      { pinyin: "xióng māo", hanzi: "熊猫" }
    ],
    items: [
      { pinyin: "zhú zi", hanzi: "竹子" },
      { pinyin: "xiāng jiāo", hanzi: "香蕉" },
      { pinyin: "cǎo", hanzi: "草" },
      { pinyin: "huā shēng", hanzi: "花生" },
      { pinyin: "shuǐ guǒ", hanzi: "水果" },
      { pinyin: "ròu", hanzi: "肉" },
      { pinyin: "yú", hanzi: "鱼" },
      { pinyin: "hēi yǐ", hanzi: "黑蚁" }
    ],
    environment: [
      { pinyin: "lóng zi", hanzi: "笼子" },
      { pinyin: "shù", hanzi: "树" },
      { pinyin: "shuǐ chí", hanzi: "水池" },
      { pinyin: "shí tou", hanzi: "石头" },
      { pinyin: "cǎo dì", hanzi: "草地" }
    ]
  },
  图书馆: {
    name: "图书馆",
    title: "小小图书馆",
    core: [
      { pinyin: "guǎn lǐ yuán", hanzi: "管理员" },
      { pinyin: "dú shū zhě", hanzi: "读者" },
      { pinyin: "shū jià", hanzi: "书架" },
      { pinyin: "dú shū zhuō", hanzi: "读书桌" },
      { pinyin: "yǐ zi", hanzi: "椅子" }
    ],
    items: [
      { pinyin: "shū", hanzi: "书" },
      { pinyin: "tú shū", hanzi: "图书" },
      { pinyin: "bǐ jì běn", hanzi: "笔记本" },
      { pinyin: "qiān bǐ", hanzi: "铅笔" },
      { pinyin: "fàng dà jìng", hanzi: "放大镜" },
      { pinyin: "dì tú", hanzi: "地图" },
      { pinyin: "zì diǎn", hanzi: "字典" },
      { pinyin: "gù shi shū", hanzi: "故事书" }
    ],
    environment: [
      { pinyin: "dēng", hanzi: "灯" },
      { pinyin: "chuāng", hanzi: "窗" },
      { pinyin: "qiáng", hanzi: "墙" },
      { pinyin: "dì tǎn", hanzi: "地毯" },
      { pinyin: "mén", hanzi: "门" }
    ]
  },
  游乐场: {
    name: "游乐场",
    title: "开心游乐场",
    core: [
      { pinyin: "guò shān chē", hanzi: "过山车" },
      { pinyin: "xuán zhuǎn mù mǎ", hanzi: "旋转木马" },
      { pinyin: "hǎi dào chuán", hanzi: "海盗船" },
      { pinyin: "mó tiān lún", hanzi: "摩天轮" },
      { pinyin: "dàng chuán", hanzi: "荡船" }
    ],
    items: [
      { pinyin: "piào", hanzi: "票" },
      { pinyin: "qì qiú", hanzi: "气球" },
      { pinyin: "bīng gān", hanzi: "饼干" },
      { pinyin: "shuǐ", hanzi: "水" },
      { pinyin: "bīng qí lín", hanzi: "冰淇淋" },
      { pinyin: "wán jù", hanzi: "玩具" },
      { pinyin: "zhào xiàng jī", hanzi: "照相机" },
      { pinyin: "mào zi", hanzi: "帽子" }
    ],
    environment: [
      { pinyin: "mén kǒu", hanzi: "门口" },
      { pinyin: "lù", hanzi: "路" },
      { pinyin: "shù", hanzi: "树" },
      { pinyin: "cǎo dì", hanzi: "草地" },
      { pinyin: "pái zi", hanzi: "牌子" }
    ]
  },
  消防站: {
    name: "消防站",
    title: "勇敢消防员",
    core: [
      { pinyin: "xiāo fáng yuán", hanzi: "消防员" },
      { pinyin: "xiāo fáng chē", hanzi: "消防车" },
      { pinyin: "shuǐ dài", hanzi: "水带" },
      { pinyin: "tī zi", hanzi: "梯子" },
      { pinyin: "tóu kuī", hanzi: "头盔" }
    ],
    items: [
      { pinyin: "fáng huǒ yī", hanzi: "防火衣" },
      { pinyin: "fáng huǒ shǒu tào", hanzi: "防火手套" },
      { pinyin: "fǔ tóu", hanzi: "斧头" },
      { pinyin: "jiù hù dāi", hanzi: "救火袋" },
      { pinyin: "duì jiǎng jī", hanzi: "对讲机" },
      { pinyin: "shǒu diàn tǒng", hanzi: "手电筒" },
      { pinyin: "jiù shēng yī", hanzi: "救生衣" },
      { pinyin: "shēng mìng jiù hù dài", hanzi: "生命救护带" }
    ],
    environment: [
      { pinyin: "chē kù", hanzi: "车库" },
      { pinyin: "mén", hanzi: "门" },
      { pinyin: "dēng", hanzi: "灯" },
      { pinyin: "qiáng", hanzi: "墙" },
      { pinyin: "pái zi", hanzi: "牌子" }
    ]
  }
};

// 获取所有场景名称
function getSceneNames() {
  return Object.keys(scenes);
}

// 获取场景数据
function getSceneData(sceneName) {
  return scenes[sceneName] || null;
}

// 生成提示词
function generatePrompt(sceneName, customTitle) {
  const scene = scenes[sceneName];
  if (!scene) return null;

  const title = customTitle || scene.title;
  const allWords = [...scene.core, ...scene.items, ...scene.environment];

  // 构建词汇列表
  const coreWords = scene.core.map(w => `${w.pinyin} ${w.hanzi}`).join(', ');
  const itemWords = scene.items.map(w => `${w.pinyin} ${w.hanzi}`).join(', ');
  const envWords = scene.environment.map(w => `${w.pinyin} ${w.hanzi}`).join(', ');

  // 根据prompt.md模板生成完整提示词
  const prompt = `请生成一张儿童识字小报《${title}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${sceneName} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${sceneName}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${sceneName} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${sceneName} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreWords}

**2. 常见物品/工具：**
${itemWords}

**3. 环境与装饰：**
${envWords}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

  return prompt;
}
