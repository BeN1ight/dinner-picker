(function () {
  "use strict";

  const STORAGE_KEY = "dinner_picker_state_v1";
  const CATALOG_VERSION = 2;

  const DEFAULT_DISHES = [
    {
      id: "dish_001",
      name: "麦当劳板烧鸡腿堡",
      scene: "takeout",
      calories: 450,
      tags: ["高蛋白", "快餐", "解馋"],
      note: "相对克制的外卖选择，少配高糖饮料与大份薯条",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_002",
      name: "兰州牛肉面",
      scene: "takeout",
      calories: 520,
      tags: ["碳水+蛋白", "汤面", "暖胃"],
      note: "少喝高油高盐汤底，可加青菜或卤蛋",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_003",
      name: "沙县鸡腿饭",
      scene: "takeout",
      calories: 580,
      tags: ["高蛋白", "家常饭", "饱腹"],
      note: "建议去皮或少淋卤汁，米饭按需控制",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_004",
      name: "卤牛肉饭 / 烧鸭饭",
      scene: "takeout",
      calories: 560,
      tags: ["高蛋白", "拌饭", "饱腹"],
      note: "优先选瘦肉/去皮，酱汁少浇，可减半米饭",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_005",
      name: "汤粉/捞面（瘦肉/鸡丝）",
      scene: "takeout",
      calories: 460,
      tags: ["适中蛋白", "面食", "清淡"],
      note: "选清汤或少油拌面，补一份青菜",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_006",
      name: "轻食碗 / 鸡肉卷（少酱）",
      scene: "takeout",
      calories: 440,
      tags: ["高蛋白", "低脂", "清淡"],
      note: "蛋黄酱/千岛酱建议减半或另装",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_007",
      name: "火锅（清汤/菌汤/番茄底）",
      scene: "dining",
      calories: 650,
      tags: ["多元蛋白", "高蔬菜", "聚餐"],
      note: "少喝红油，多选瘦牛/鸡肉/虾滑/菌菇/绿叶菜，少麻酱香油",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_008",
      name: "烤肉（瘦肉/鸡腿去皮/菌菇）",
      scene: "dining",
      calories: 700,
      tags: ["高蛋白", "烤制", "解馋"],
      note: "优先牛里脊/牛板腱/去皮鸡腿/虾/口蘑，少五花肉与厚酱，生菜包肉",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_009",
      name: "炒虾仁",
      scene: "homemade",
      calories: 240,
      tags: ["高蛋白", "低脂", "快手"],
      note: "搭配主食与蔬菜组合食用更顶饿",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_010",
      name: "煎牛排",
      scene: "homemade",
      calories: 420,
      tags: ["高蛋白", "红肉", "解馋"],
      note: "控制煎制用油，选脂肪相对适中的部位",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_011",
      name: "水煮蛋",
      scene: "homemade",
      calories: 75,
      tags: ["优质蛋白", "快手", "低卡"],
      note: "适合作为加餐或凑蛋白搭配，单吃热量低",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_012",
      name: "蒸红薯",
      scene: "homemade",
      calories: 150,
      tags: ["优质碳水", "高纤维", "饱腹"],
      note: "优质主食替代精制米面（约 150g–200g）",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_013",
      name: "炒彩椒",
      scene: "homemade",
      calories: 110,
      tags: ["维生素", "低卡", "清淡"],
      note: "控制烹调油量，适合配肉类或主食",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_014",
      name: "嫩烤鸡肉西兰花饭碗",
      scene: "both",
      calories: 480,
      tags: ["高蛋白", "均衡碗饭", "饱腹"],
      note: "鸡胸/鸡里脊 + 西兰花 + 适量米饭",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_015",
      name: "虾仁西兰花彩椒快炒",
      scene: "homemade",
      calories: 360,
      tags: ["高蛋白", "低脂", "快手"],
      note: "适合搭配蒸红薯或半碗杂粮饭",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_016",
      name: "瘦牛肉时蔬拌饭碗",
      scene: "homemade",
      calories: 510,
      tags: ["高蛋白", "饱腹", "家常"],
      note: "瘦牛肉 + 西葫芦/彩椒/洋葱 + 适量米饭",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_017",
      name: "番茄滑蛋 / 虾仁蒸蛋",
      scene: "homemade",
      calories: 260,
      tags: ["高蛋白", "快手", "清淡"],
      note: "做法简单，适合不想复杂开火时",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_018",
      name: "北豆腐/千张炒青菜",
      scene: "homemade",
      calories: 280,
      tags: ["植物蛋白", "低卡", "清淡"],
      note: "控制油量，兼顾植物蛋白与膳食纤维",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_019",
      name: "清蒸/香煎鱼肉配时蔬",
      scene: "homemade",
      calories: 380,
      tags: ["高蛋白", "低脂", "清淡"],
      note: "如巴沙鱼、鳕鱼、鲈鱼或三文鱼控制用油",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_020",
      name: "赛百味火鸡/照烧鸡肉全麦三明治（6寸）",
      scene: "takeout",
      calories: 380,
      tags: ["高蛋白", "快餐", "低脂", "饱腹"],
      note: "选全麦面包，酱料选黄芥末/醋汁或少蛋黄酱，多加生菜青椒",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_021",
      name: "麻辣烫（清汤/番茄底自选）",
      scene: "takeout",
      calories: 490,
      tags: ["高蛋白", "高蔬菜", "解馋", "饱腹"],
      note: "优先选牛肉卷/虾仁/鸭血/冻豆腐/魔芋丝/绿叶菜，少麻酱与油炸丸子",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_022",
      name: "海南鸡饭（去皮鸡胸/鸡腿）",
      scene: "takeout",
      calories: 510,
      tags: ["高蛋白", "清淡", "家常饭"],
      note: "尽量换成白米饭或减半鸡油饭，去皮吃肉，蘸姜葱酱控油",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_023",
      name: "日式照烧鸡排定食（少酱）",
      scene: "takeout",
      calories: 540,
      tags: ["高蛋白", "解馋", "饱腹"],
      note: "去鸡皮更减脂，照烧汁少淋，搭配味增汤和卷心菜丝",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_024",
      name: "鲜虾云吞面（清汤）",
      scene: "takeout",
      calories: 430,
      tags: ["高蛋白", "汤面", "清淡", "暖胃"],
      note: "清汤底油脂较低，可额外单点一份白灼生菜或菜心",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_025",
      name: "白切鸡配白灼菜心（半碗饭）",
      scene: "takeout",
      calories: 470,
      tags: ["高蛋白", "清淡", "低脂"],
      note: "去皮蘸沙姜酱油，少沾热油葱姜蓉，米饭控制在半碗左右",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_026",
      name: "潮汕牛肉粿条汤",
      scene: "takeout",
      calories: 480,
      tags: ["高蛋白", "汤面", "清淡", "暖胃"],
      note: "选吊龙/嫩肉等瘦部位，少加炸蒜油和沙茶酱，多加生菜",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_027",
      name: "猪肚鸡汤饭 / 菌菇乌鸡汤饭",
      scene: "takeout",
      calories: 500,
      tags: ["高蛋白", "暖胃", "清淡", "饱腹"],
      note: "撇去汤面浮油，多吃鸡肉与菌菇，主食控制在一小碗",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_028",
      name: "肯德基烤翅/奥尔良烤鸡腿肉沙拉套餐",
      scene: "takeout",
      calories: 420,
      tags: ["高蛋白", "快餐", "解馋"],
      note: "选烤制而非裹粉油炸，饮品换无糖茶或冰美式",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_029",
      name: "寿喜锅（清汤/少糖底瘦牛肉）",
      scene: "dining",
      calories: 580,
      tags: ["高蛋白", "高蔬菜", "聚餐", "暖胃"],
      note: "多涮瘦牛肉、嫩豆腐、娃娃菜与金针菇，少喝偏甜汤底",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_030",
      name: "椰子鸡火锅",
      scene: "dining",
      calories: 560,
      tags: ["高蛋白", "清淡", "聚餐", "低脂"],
      note: "椰青原汤清爽少油，蘸青桔沙姜酱油，配竹荪/菌菇/青菜",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_031",
      name: "日料刺身拼盘 + 烤秋刀鱼/鳗鱼少饭",
      scene: "dining",
      calories: 520,
      tags: ["高蛋白", "低脂", "聚餐", "解馋"],
      note: "三文鱼/金枪鱼/甜虾优质蛋白丰富，少点蛋黄酱炙烤寿司与天妇罗",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_032",
      name: "酸菜鱼 / 番茄鱼（少油做法）",
      scene: "dining",
      calories: 620,
      tags: ["高蛋白", "解馋", "聚餐"],
      note: "捞鱼片与配菜吃，少喝表面热油汤，米饭控制半碗以内",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_033",
      name: "铁板/炭烤海鲜（大虾/鱿鱼/生蚝）",
      scene: "dining",
      calories: 550,
      tags: ["高蛋白", "烤制", "聚餐", "解馋"],
      note: "选蒜蓉少油或清烤海鲜，少刷厚甜酱，搭配烤时蔬增加饱腹感",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_034",
      name: "金枪鱼牛油果全麦波奇碗（Poke Bowl）",
      scene: "both",
      calories: 490,
      tags: ["高蛋白", "均衡碗饭", "低脂", "饱腹"],
      note: "水浸金枪鱼或生鱼块 + 糙米/生菜 + 毛豆玉米，酱料选油醋汁或柚子醋",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_035",
      name: "手撕鸡丝荞麦凉面",
      scene: "both",
      calories: 410,
      tags: ["高蛋白", "快手", "清淡", "饱腹"],
      note: "纯荞麦面升糖慢，配手撕鸡胸与黄瓜丝，少放红油辣子",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_036",
      name: "烤南瓜鸡胸温沙拉",
      scene: "both",
      calories: 390,
      tags: ["高蛋白", "低脂", "高纤维", "饱腹"],
      note: "贝贝南瓜替代精制主食，搭配黑椒鸡胸与羽衣甘蓝/生菜",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_037",
      name: "杂粮饭配卤鸡腿（去皮）与焯水时蔬",
      scene: "both",
      calories: 460,
      tags: ["高蛋白", "家常饭", "饱腹"],
      note: "去皮卤鸡腿配糙米/藜麦饭，补足绿叶菜更扛饿",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_038",
      name: "黑椒蒜香煎鸡胸肉配口蘑",
      scene: "homemade",
      calories: 310,
      tags: ["高蛋白", "低脂", "快手"],
      note: "鸡胸切薄片加少量橄榄油煎嫩，口蘑吸汁鲜美且极低卡",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_039",
      name: "冬瓜海带虾皮瘦肉汤",
      scene: "homemade",
      calories: 210,
      tags: ["低卡", "清淡", "暖胃", "快手"],
      note: "热量很低且利水消肿，适合搭配一份主食或鸡胸肉",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_040",
      name: "芦笋炒鸡柳",
      scene: "homemade",
      calories: 290,
      tags: ["高蛋白", "低脂", "快手", "清淡"],
      note: "少油快炒，芦笋富含膳食纤维，出锅撒黑胡椒提香",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_041",
      name: "白灼大虾配蘸汁",
      scene: "homemade",
      calories: 220,
      tags: ["高蛋白", "低脂", "低卡", "快手"],
      note: "几乎零烹调油，配小米辣生抽醋汁，蛋白质密度极高",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_042",
      name: "香菇青菜滑鸡片",
      scene: "homemade",
      calories: 330,
      tags: ["高蛋白", "家常", "清淡"],
      note: "鸡胸或去皮鸡腿肉用少许淀粉抓匀更嫩滑，少油焖炒",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_043",
      name: "魔芋结炖瘦牛肉",
      scene: "homemade",
      calories: 390,
      tags: ["高蛋白", "低卡", "饱腹", "解馋"],
      note: "魔芋热量极低且超有饱腹感，炖牛腱或牛腩瘦肉很入味",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_044",
      name: "洋葱黑椒炒瘦牛肉",
      scene: "homemade",
      calories: 370,
      tags: ["高蛋白", "红肉", "解馋", "快手"],
      note: "选牛里脊切片，少油大火快炒，配半碗杂粮饭或蒸玉米",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_045",
      name: "蒜蓉蒸娃娃菜配粉丝（少油）",
      scene: "homemade",
      calories: 190,
      tags: ["低卡", "清淡", "快手", "高纤维"],
      note: "用少许蒸鱼豉油替代厚重蒜蓉油，适合作为配菜加餐",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_046",
      name: "韩式泡菜豆腐瘦肉锅",
      scene: "homemade",
      calories: 350,
      tags: ["高蛋白", "解馋", "暖胃", "饱腹"],
      note: "不放肥牛五花，改用瘦里脊/鸡胸 + 嫩豆腐 + 金针菇，酸辣开胃",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_047",
      name: "西葫芦木耳炒鸡胸",
      scene: "homemade",
      calories: 270,
      tags: ["高蛋白", "低脂", "清淡", "快手"],
      note: "清爽脆嫩、饱腹感好，控油翻炒即可",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_048",
      name: "空气炸锅无油烤鸡翅根（去皮）配西兰花",
      scene: "homemade",
      calories: 340,
      tags: ["高蛋白", "烤制", "解馋", "快手"],
      note: "空气炸锅逼出多余油脂，奥尔良或黑椒腌制，外焦里嫩",
      isBlocked: false,
      isCustom: false
    },
    {
      id: "dish_049",
      name: "黑椒烤口蘑酿鸡肉 + 蒸玉米",
      scene: "homemade",
      calories: 360,
      tags: ["高蛋白", "低脂", "饱腹", "解馋"],
      note: "鸡胸肉糜加黑椒酿入大口蘑空气炸锅烤制，搭配一根蒸玉米当主食",
      isBlocked: false,
      isCustom: false
    }
  ];

  const DEFAULT_SETTINGS = {
    dinnerCalorieBudget: 700,
    daytimeIntake: 400,
    selectedScene: "all",
    maxCalories: null,
    preferredTags: [],
    strictPreference: false
  };

  const SCENE_META = {
    homemade: { label: "自制", className: "scene-homemade" },
    takeout: { label: "外卖/快餐", className: "scene-takeout" },
    dining: { label: "外卖/聚餐", className: "scene-dining" },
    both: { label: "自制/外卖", className: "scene-both" }
  };

  // 将抽签页偏好维度映射到菜品标签集合
  const PREF_TAG_MAP = {
    "高蛋白": ["高蛋白", "优质蛋白", "植物蛋白", "多元蛋白"],
    "快手/省事": ["快手/省事", "快手", "快餐", "拌饭"],
    "清淡/低脂": ["清淡/低脂", "清淡", "低脂", "低卡"],
    "想吃肉/解馋": ["想吃肉/解馋", "解馋", "红肉", "烤制"],
    "饱腹感强": ["饱腹感强", "饱腹", "高纤维", "均衡碗饭"]
  };

  let state = loadState();
  let activeTab = "draw";
  let currentDishId = null;
  let isRolling = false;
  let rollTimer = null;
  let manageStatus = "all";
  let searchQuery = "";
  let toastTimer = null;
  let toastUndoHandler = null;
  let confirmCallback = null;

  const els = {
    openBudgetBtn: document.getElementById("openBudgetBtn"),
    budgetValueText: document.getElementById("budgetValueText"),
    budgetRefText: document.getElementById("budgetRefText"),
    tabDraw: document.getElementById("tabDraw"),
    tabManage: document.getElementById("tabManage"),
    navDrawBtn: document.getElementById("navDrawBtn"),
    navManageBtn: document.getElementById("navManageBtn"),
    navBadge: document.getElementById("navBadge"),
    sceneChips: document.getElementById("sceneChips"),
    calorieChips: document.getElementById("calorieChips"),
    prefChips: document.getElementById("prefChips"),
    clearPrefBtn: document.getElementById("clearPrefBtn"),
    strictPrefToggle: document.getElementById("strictPrefToggle"),
    strictHintText: document.getElementById("strictHintText"),
    poolCountText: document.getElementById("poolCountText"),
    resultIdle: document.getElementById("resultIdle"),
    resultRolling: document.getElementById("resultRolling"),
    rollingDishName: document.getElementById("rollingDishName"),
    rollingDishKcal: document.getElementById("rollingDishKcal"),
    resultCard: document.getElementById("resultCard"),
    resultSceneBadge: document.getElementById("resultSceneBadge"),
    resultBudgetBadge: document.getElementById("resultBudgetBadge"),
    resultName: document.getElementById("resultName"),
    resultKcal: document.getElementById("resultKcal"),
    resultKcalCompare: document.getElementById("resultKcalCompare"),
    resultTags: document.getElementById("resultTags"),
    resultNote: document.getElementById("resultNote"),
    chooseThisBtn: document.getElementById("chooseThisBtn"),
    rerollBtn: document.getElementById("rerollBtn"),
    blockCurrentBtn: document.getElementById("blockCurrentBtn"),
    resultEmpty: document.getElementById("resultEmpty"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    viewBlockedBtn: document.getElementById("viewBlockedBtn"),
    drawBtn: document.getElementById("drawBtn"),
    drawBtnText: document.getElementById("drawBtnText"),
    pickedCard: document.getElementById("pickedCard"),
    pickedName: document.getElementById("pickedName"),
    pickedMeta: document.getElementById("pickedMeta"),
    pickedDinnerKcal: document.getElementById("pickedDinnerKcal"),
    pickedDailySummary: document.getElementById("pickedDailySummary"),
    clearPickedBtn: document.getElementById("clearPickedBtn"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    openAddModalBtn: document.getElementById("openAddModalBtn"),
    statusChips: document.getElementById("statusChips"),
    countAll: document.getElementById("countAll"),
    countActive: document.getElementById("countActive"),
    countBlocked: document.getElementById("countBlocked"),
    dishList: document.getElementById("dishList"),
    manageEmpty: document.getElementById("manageEmpty"),
    restoreDefaultsBtn: document.getElementById("restoreDefaultsBtn"),
    dishModal: document.getElementById("dishModal"),
    dishModalTitle: document.getElementById("dishModalTitle"),
    dishForm: document.getElementById("dishForm"),
    dishIdInput: document.getElementById("dishIdInput"),
    dishNameInput: document.getElementById("dishNameInput"),
    dishSceneInput: document.getElementById("dishSceneInput"),
    dishKcalInput: document.getElementById("dishKcalInput"),
    modalTagChips: document.getElementById("modalTagChips"),
    dishCustomTagsInput: document.getElementById("dishCustomTagsInput"),
    dishNoteInput: document.getElementById("dishNoteInput"),
    dishFormError: document.getElementById("dishFormError"),
    budgetModal: document.getElementById("budgetModal"),
    budgetForm: document.getElementById("budgetForm"),
    budgetPresetChips: document.getElementById("budgetPresetChips"),
    dinnerBudgetInput: document.getElementById("dinnerBudgetInput"),
    daytimeIntakeInput: document.getElementById("daytimeIntakeInput"),
    confirmModal: document.getElementById("confirmModal"),
    confirmMessage: document.getElementById("confirmMessage"),
    confirmOkBtn: document.getElementById("confirmOkBtn"),
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toastText"),
    toastActionBtn: document.getElementById("toastActionBtn")
  };

  function cloneDefaults() {
    return DEFAULT_DISHES.map((d) => ({ ...d, tags: [...d.tags] }));
  }

  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function normalizeDishName(name) {
    return String(name || "").trim().toLowerCase();
  }

  function loadState() {
    const fallback = {
      catalogVersion: CATALOG_VERSION,
      dishes: cloneDefaults(),
      settings: { ...DEFAULT_SETTINGS },
      pickedToday: null
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const savedVersion = Number(parsed.catalogVersion || 1);
      let dishes = Array.isArray(parsed.dishes)
        ? parsed.dishes
            .filter((d) => d && typeof d.name === "string" && Number.isFinite(Number(d.calories)))
            .map((d) => ({
              id: String(d.id || generateId()),
              name: d.name.trim(),
              scene: SCENE_META[d.scene] ? d.scene : "homemade",
              calories: Math.max(1, Math.round(Number(d.calories))),
              tags: Array.isArray(d.tags) ? d.tags.map(String).filter(Boolean) : [],
              note: typeof d.note === "string" ? d.note : "",
              isBlocked: Boolean(d.isBlocked),
              isCustom: Boolean(d.isCustom)
            }))
        : cloneDefaults();

      let migrated = false;
      if (savedVersion < CATALOG_VERSION && Array.isArray(parsed.dishes)) {
        const existingIds = new Set(dishes.map((d) => d.id));
        const existingNames = new Set(dishes.map((d) => normalizeDishName(d.name)));
        DEFAULT_DISHES.forEach((d) => {
          if (!existingIds.has(d.id) && !existingNames.has(normalizeDishName(d.name))) {
            dishes.push({ ...d, tags: [...d.tags] });
          }
        });
        migrated = true;
      }

      const s = parsed.settings || {};
      const settings = {
        dinnerCalorieBudget:
          Number.isFinite(Number(s.dinnerCalorieBudget)) && Number(s.dinnerCalorieBudget) > 0
            ? Math.round(Number(s.dinnerCalorieBudget))
            : DEFAULT_SETTINGS.dinnerCalorieBudget,
        daytimeIntake:
          Number.isFinite(Number(s.daytimeIntake)) && Number(s.daytimeIntake) >= 0
            ? Math.round(Number(s.daytimeIntake))
            : DEFAULT_SETTINGS.daytimeIntake,
        selectedScene: ["all", "homemade", "takeout", "dining"].includes(s.selectedScene)
          ? s.selectedScene
          : "all",
        maxCalories:
          s.maxCalories !== null && Number.isFinite(Number(s.maxCalories)) && Number(s.maxCalories) > 0
            ? Number(s.maxCalories)
            : null,
        preferredTags: Array.isArray(s.preferredTags)
          ? s.preferredTags.filter((t) => Boolean(PREF_TAG_MAP[t]))
          : [],
        strictPreference: Boolean(s.strictPreference)
      };

      let pickedToday = null;
      if (parsed.pickedToday && parsed.pickedToday.date === getTodayKey() && parsed.pickedToday.dishId) {
        pickedToday = parsed.pickedToday;
      }

      const loaded = { catalogVersion: CATALOG_VERSION, dishes, settings, pickedToday };
      if (migrated) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
        } catch (_err) {
          // 忽略写入异常
        }
      }
      return loaded;
    } catch (_err) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // 忽略隐私模式下 localStorage 配额或写入限制
    }
  }

  function generateId() {
    return "dish_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  }

  function matchesScene(dish, selectedScene) {
    if (selectedScene === "all") return true;
    if (selectedScene === "homemade") return dish.scene === "homemade" || dish.scene === "both";
    if (selectedScene === "takeout") {
      return dish.scene === "takeout" || dish.scene === "dining" || dish.scene === "both";
    }
    if (selectedScene === "dining") return dish.scene === "dining";
    return true;
  }

  function dishMatchesPref(dish, prefKey) {
    const mapped = PREF_TAG_MAP[prefKey] || [prefKey];
    return dish.tags.some((t) => mapped.includes(t) || t.includes(prefKey));
  }

  function getPrefMatchCount(dish, preferredTags) {
    if (!preferredTags || preferredTags.length === 0) return 0;
    return preferredTags.reduce((acc, pref) => acc + (dishMatchesPref(dish, pref) ? 1 : 0), 0);
  }

  function getCandidatePool() {
    const { selectedScene, maxCalories, preferredTags, strictPreference } = state.settings;
    let candidates = state.dishes.filter((dish) => {
      if (dish.isBlocked) return false;
      if (!matchesScene(dish, selectedScene)) return false;
      if (maxCalories && dish.calories > maxCalories) return false;
      return true;
    });

    if (preferredTags.length > 0 && strictPreference) {
      candidates = candidates.filter((dish) => getPrefMatchCount(dish, preferredTags) > 0);
    }
    return candidates;
  }

  function drawDinner(excludeDishId) {
    let candidates = getCandidatePool();
    if (candidates.length === 0) return null;

    if (excludeDishId && candidates.length > 1) {
      candidates = candidates.filter((d) => d.id !== excludeDishId);
    }

    const { preferredTags } = state.settings;
    const weightedPool = [];
    candidates.forEach((dish) => {
      const matchCount = getPrefMatchCount(dish, preferredTags);
      const weight = matchCount > 0 ? 1 + matchCount * 2 : 1;
      for (let i = 0; i < weight; i++) {
        weightedPool.push(dish);
      }
    });

    const randomIndex = Math.floor(Math.random() * weightedPool.length);
    return weightedPool[randomIndex];
  }

  function renderHeader() {
    const { dinnerCalorieBudget, daytimeIntake } = state.settings;
    els.budgetValueText.textContent = `${dinnerCalorieBudget} kcal`;
    const totalRef = daytimeIntake + dinnerCalorieBudget;
    els.budgetRefText.textContent = `早午固定约 ${daytimeIntake} kcal · 全天预算参考 ${totalRef} kcal（减脂基准 1550–1700）`;
  }

  function renderFilters() {
    const { selectedScene, maxCalories, preferredTags, strictPreference } = state.settings;

    els.sceneChips.querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.scene === selectedScene);
    });

    els.calorieChips.querySelectorAll(".chip").forEach((btn) => {
      const val = btn.dataset.max ? Number(btn.dataset.max) : null;
      btn.classList.toggle("active", val === maxCalories);
    });

    els.prefChips.querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", preferredTags.includes(btn.dataset.pref));
    });

    els.clearPrefBtn.classList.toggle("hidden", preferredTags.length === 0);
    els.strictPrefToggle.checked = strictPreference;
    els.strictHintText.textContent = strictPreference
      ? "仅从严格匹配所选偏好的菜品中抽取"
      : "关闭时匹配偏好的菜品权重 ×3";

    const candidates = getCandidatePool();
    if (preferredTags.length > 0 && !strictPreference && candidates.length > 0) {
      const matchedCount = candidates.filter((d) => getPrefMatchCount(d, preferredTags) > 0).length;
      els.poolCountText.textContent = `当前候选池：${candidates.length} 道菜（${matchedCount} 道命中偏好）`;
    } else {
      els.poolCountText.textContent = `当前候选池：${candidates.length} 道菜`;
    }
  }

  function isTagHighlighted(tag) {
    const { preferredTags } = state.settings;
    return preferredTags.some((pref) => {
      const mapped = PREF_TAG_MAP[pref] || [pref];
      return mapped.includes(tag) || tag.includes(pref);
    });
  }

  function renderResultArea() {
    const candidates = getCandidatePool();
    if (isRolling) return;

    if (candidates.length === 0) {
      currentDishId = null;
      els.resultIdle.classList.add("hidden");
      els.resultRolling.classList.add("hidden");
      els.resultCard.classList.add("hidden");
      els.resultEmpty.classList.remove("hidden");
      const hasBlocked = state.dishes.some((d) => d.isBlocked);
      els.viewBlockedBtn.classList.toggle("hidden", !hasBlocked);
      els.drawBtnText.textContent = "抽今晚吃什么";
      return;
    }

    const currentDish = currentDishId
      ? candidates.find((d) => d.id === currentDishId) || null
      : null;

    if (!currentDish) {
      currentDishId = null;
      els.resultIdle.classList.remove("hidden");
      els.resultRolling.classList.add("hidden");
      els.resultCard.classList.add("hidden");
      els.resultEmpty.classList.add("hidden");
      els.drawBtnText.textContent = "抽今晚吃什么";
      return;
    }

    els.resultIdle.classList.add("hidden");
    els.resultRolling.classList.add("hidden");
    els.resultEmpty.classList.add("hidden");
    els.resultCard.classList.remove("hidden");
    els.drawBtnText.textContent = "再抽一次";

    const sceneInfo = SCENE_META[currentDish.scene] || SCENE_META.homemade;
    els.resultSceneBadge.textContent = sceneInfo.label;
    els.resultSceneBadge.className = `scene-badge ${sceneInfo.className}`;

    const budget = state.settings.dinnerCalorieBudget;
    const diff = budget - currentDish.calories;
    if (diff >= 0) {
      els.resultBudgetBadge.textContent = "符合晚饭预算";
      els.resultBudgetBadge.className = "budget-badge ok";
      els.resultKcalCompare.textContent = `距 ${budget} kcal 预算还剩 ${diff} kcal`;
    } else {
      els.resultBudgetBadge.textContent = "略超预算 · 建议控主食/酱汁";
      els.resultBudgetBadge.className = "budget-badge over";
      els.resultKcalCompare.textContent = `超出 ${budget} kcal 预算 ${Math.abs(diff)} kcal`;
    }

    els.resultName.textContent = currentDish.name;
    els.resultKcal.textContent = String(currentDish.calories);

    els.resultTags.innerHTML = "";
    currentDish.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag-pill" + (isTagHighlighted(tag) ? " matched" : "");
      span.textContent = tag;
      els.resultTags.appendChild(span);
    });

    if (currentDish.note) {
      els.resultNote.textContent = `💡 减脂建议：${currentDish.note}`;
      els.resultNote.classList.remove("hidden");
    } else {
      els.resultNote.classList.add("hidden");
    }
  }

  function renderPickedToday() {
    if (!state.pickedToday || state.pickedToday.date !== getTodayKey()) {
      els.pickedCard.classList.add("hidden");
      return;
    }
    const dish = state.dishes.find((d) => d.id === state.pickedToday.dishId);
    if (!dish) {
      els.pickedCard.classList.add("hidden");
      return;
    }

    els.pickedCard.classList.remove("hidden");
    const sceneInfo = SCENE_META[dish.scene] || SCENE_META.homemade;
    els.pickedName.textContent = dish.name;
    els.pickedMeta.textContent = `${sceneInfo.label} · ${dish.tags.slice(0, 3).join(" / ") || "常规餐食"}`;
    els.pickedDinnerKcal.textContent = `${dish.calories} kcal`;

    const { daytimeIntake, dinnerCalorieBudget } = state.settings;
    const dayTotal = daytimeIntake + dish.calories;
    const remainingTo1700 = 1700 - dayTotal;
    const budgetDiff = dinnerCalorieBudget - dish.calories;

    const budgetDesc =
      budgetDiff >= 0
        ? `晚饭预算余 ${budgetDiff} kcal`
        : `超晚饭预算 ${Math.abs(budgetDiff)} kcal`;

    const dailyDesc =
      remainingTo1700 >= 0
        ? `距每日 1700 kcal 上限还剩 ${remainingTo1700} kcal`
        : `超出 1700 kcal 参考 ${Math.abs(remainingTo1700)} kcal`;

    els.pickedDailySummary.textContent = `早午约 ${daytimeIntake} kcal + 今晚 ${dish.calories} kcal = 今日预估 ${dayTotal} kcal（${budgetDesc}，${dailyDesc}）`;
  }

  function renderManageTab() {
    const totalCount = state.dishes.length;
    const blockedCount = state.dishes.filter((d) => d.isBlocked).length;
    const activeCount = totalCount - blockedCount;

    els.countAll.textContent = String(totalCount);
    els.countActive.textContent = String(activeCount);
    els.countBlocked.textContent = String(blockedCount);
    els.navBadge.textContent = String(activeCount);

    els.statusChips.querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.status === manageStatus);
    });

    const q = searchQuery.trim().toLowerCase();
    els.clearSearchBtn.classList.toggle("hidden", q.length === 0);

    const filtered = state.dishes.filter((dish) => {
      if (manageStatus === "active" && dish.isBlocked) return false;
      if (manageStatus === "blocked" && !dish.isBlocked) return false;
      if (!q) return true;
      const hay = [dish.name, dish.note, ...dish.tags, (SCENE_META[dish.scene] || {}).label || ""]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    els.dishList.innerHTML = "";
    els.manageEmpty.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((dish) => {
      const card = document.createElement("article");
      card.className = "dish-item" + (dish.isBlocked ? " blocked" : "");

      const sceneInfo = SCENE_META[dish.scene] || SCENE_META.homemade;
      const tagsHtml = dish.tags
        .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
        .join("");

      card.innerHTML = `
        <div class="dish-item-top">
          <div class="dish-item-title-wrap">
            <h3 class="dish-item-name">${escapeHtml(dish.name)}</h3>
            <div class="dish-item-badges">
              <span class="scene-badge ${sceneInfo.className}">${sceneInfo.label}</span>
              ${dish.isBlocked ? '<span class="mini-badge blocked-tag">已屏蔽</span>' : ""}
              ${dish.isCustom ? '<span class="mini-badge custom-tag">自定义</span>' : ""}
            </div>
          </div>
          <div class="dish-item-kcal">${dish.calories} kcal</div>
        </div>
        ${tagsHtml ? `<div class="tag-list">${tagsHtml}</div>` : ""}
        ${dish.note ? `<p class="dish-item-note">${escapeHtml(dish.note)}</p>` : ""}
        <div class="dish-item-actions">
          <button type="button" class="btn btn-sm ${dish.isBlocked ? "btn-primary" : "btn-secondary"}" data-action="toggle-block" data-id="${dish.id}">
            ${dish.isBlocked ? "取消屏蔽" : "屏蔽此菜"}
          </button>
          <button type="button" class="btn btn-sm btn-ghost" data-action="edit" data-id="${dish.id}">编辑</button>
          <button type="button" class="btn btn-sm btn-ghost-danger" data-action="delete" data-id="${dish.id}">删除</button>
        </div>
      `;
      els.dishList.appendChild(card);
    });
  }

  function renderAll() {
    renderHeader();
    renderFilters();
    renderResultArea();
    renderPickedToday();
    renderManageTab();
  }

  function switchTab(tab) {
    activeTab = tab;
    els.tabDraw.classList.toggle("active", tab === "draw");
    els.tabManage.classList.toggle("active", tab === "manage");
    els.navDrawBtn.classList.toggle("active", tab === "draw");
    els.navManageBtn.classList.toggle("active", tab === "manage");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startDraw(excludeCurrent) {
    if (isRolling) return;
    const candidates = getCandidatePool();
    if (candidates.length === 0) {
      renderResultArea();
      return;
    }

    const picked = drawDinner(excludeCurrent ? currentDishId : null);
    if (!picked) {
      renderResultArea();
      return;
    }

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || candidates.length === 1) {
      currentDishId = picked.id;
      renderResultArea();
      els.resultCard.classList.add("pop-in");
      setTimeout(() => els.resultCard.classList.remove("pop-in"), 260);
      return;
    }

    isRolling = true;
    els.drawBtn.disabled = true;
    els.resultIdle.classList.add("hidden");
    els.resultEmpty.classList.add("hidden");
    els.resultCard.classList.add("hidden");
    els.resultRolling.classList.remove("hidden");

    let step = 0;
    const totalSteps = 8;
    clearInterval(rollTimer);
    rollTimer = setInterval(() => {
      const sample = candidates[Math.floor(Math.random() * candidates.length)];
      els.rollingDishName.textContent = sample.name;
      els.rollingDishKcal.textContent = `${sample.calories} kcal`;
      step += 1;
      if (step >= totalSteps) {
        clearInterval(rollTimer);
        isRolling = false;
        els.drawBtn.disabled = false;
        currentDishId = picked.id;
        renderResultArea();
        els.resultCard.classList.add("pop-in");
        setTimeout(() => els.resultCard.classList.remove("pop-in"), 260);
      }
    }, 65);
  }

  function showToast(message, undoFn) {
    clearTimeout(toastTimer);
    els.toastText.textContent = message;
    toastUndoHandler = undoFn || null;
    els.toastActionBtn.classList.toggle("hidden", !undoFn);
    els.toast.classList.remove("hidden");
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
      toastUndoHandler = null;
    }, 4500);
  }

  function openModal(modalId) {
    document.getElementById(modalId).classList.remove("hidden");
  }

  function closeModal(modalId) {
    document.getElementById(modalId).classList.add("hidden");
  }

  function openDishModal(dish) {
    els.dishFormError.classList.add("hidden");
    if (dish) {
      els.dishModalTitle.textContent = "编辑菜品";
      els.dishIdInput.value = dish.id;
      els.dishNameInput.value = dish.name;
      els.dishSceneInput.value = dish.scene;
      els.dishKcalInput.value = String(dish.calories);
      els.dishNoteInput.value = dish.note || "";

      const presetSet = new Set();
      els.modalTagChips.querySelectorAll(".chip").forEach((btn) => {
        const tag = btn.dataset.tag;
        const active = dish.tags.includes(tag);
        btn.classList.toggle("active", active);
        if (active) presetSet.add(tag);
      });
      const extraTags = dish.tags.filter((t) => !presetSet.has(t));
      els.dishCustomTagsInput.value = extraTags.join(", ");
    } else {
      els.dishModalTitle.textContent = "新增菜品";
      els.dishForm.reset();
      els.dishIdInput.value = "";
      els.dishSceneInput.value = "homemade";
      els.modalTagChips.querySelectorAll(".chip").forEach((btn) => btn.classList.remove("active"));
    }
    openModal("dishModal");
    setTimeout(() => els.dishNameInput.focus(), 60);
  }

  function openBudgetModal() {
    els.dinnerBudgetInput.value = String(state.settings.dinnerCalorieBudget);
    els.daytimeIntakeInput.value = String(state.settings.daytimeIntake);
    syncBudgetPresetActive(state.settings.dinnerCalorieBudget);
    openModal("budgetModal");
  }

  function syncBudgetPresetActive(val) {
    els.budgetPresetChips.querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.budget) === Number(val));
    });
  }

  function openConfirm(message, onConfirm) {
    els.confirmMessage.textContent = message;
    confirmCallback = onConfirm;
    openModal("confirmModal");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 事件绑定：导航
  els.navDrawBtn.addEventListener("click", () => switchTab("draw"));
  els.navManageBtn.addEventListener("click", () => switchTab("manage"));

  // 事件绑定：筛选
  els.sceneChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.settings.selectedScene = btn.dataset.scene;
    currentDishId = null;
    saveState();
    renderFilters();
    renderResultArea();
  });

  els.calorieChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.settings.maxCalories = btn.dataset.max ? Number(btn.dataset.max) : null;
    currentDishId = null;
    saveState();
    renderFilters();
    renderResultArea();
  });

  els.prefChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    const pref = btn.dataset.pref;
    const idx = state.settings.preferredTags.indexOf(pref);
    if (idx >= 0) {
      state.settings.preferredTags.splice(idx, 1);
    } else {
      state.settings.preferredTags.push(pref);
    }
    saveState();
    renderFilters();
    renderResultArea();
  });

  els.clearPrefBtn.addEventListener("click", () => {
    state.settings.preferredTags = [];
    saveState();
    renderFilters();
    renderResultArea();
  });

  els.strictPrefToggle.addEventListener("change", (e) => {
    state.settings.strictPreference = e.target.checked;
    currentDishId = null;
    saveState();
    renderFilters();
    renderResultArea();
  });

  // 事件绑定：抽签与结果操作
  els.drawBtn.addEventListener("click", () => startDraw(Boolean(currentDishId)));
  els.rerollBtn.addEventListener("click", () => startDraw(true));

  els.chooseThisBtn.addEventListener("click", () => {
    if (!currentDishId) return;
    state.pickedToday = {
      date: getTodayKey(),
      dishId: currentDishId
    };
    saveState();
    renderPickedToday();
    const dish = state.dishes.find((d) => d.id === currentDishId);
    showToast(`已定好今晚吃「${dish ? dish.name : ""}」`);
  });

  els.clearPickedBtn.addEventListener("click", () => {
    state.pickedToday = null;
    saveState();
    renderPickedToday();
  });

  els.blockCurrentBtn.addEventListener("click", () => {
    if (!currentDishId) return;
    const dish = state.dishes.find((d) => d.id === currentDishId);
    if (!dish) return;
    const blockedId = dish.id;
    dish.isBlocked = true;
    saveState();
    renderManageTab();
    renderFilters();

    const nextCandidates = getCandidatePool();
    if (nextCandidates.length > 0) {
      currentDishId = null;
      startDraw(false);
    } else {
      currentDishId = null;
      renderResultArea();
    }

    showToast(`已屏蔽「${dish.name}」`, () => {
      const target = state.dishes.find((d) => d.id === blockedId);
      if (target) {
        target.isBlocked = false;
        saveState();
        renderAll();
      }
    });
  });

  els.resetFilterBtn.addEventListener("click", () => {
    state.settings.selectedScene = "all";
    state.settings.maxCalories = null;
    state.settings.preferredTags = [];
    state.settings.strictPreference = false;
    saveState();
    renderFilters();
    renderResultArea();
  });

  els.viewBlockedBtn.addEventListener("click", () => {
    manageStatus = "blocked";
    switchTab("manage");
    renderManageTab();
  });

  // 事件绑定：菜库管理
  els.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderManageTab();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    els.searchInput.value = "";
    renderManageTab();
  });

  els.statusChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    manageStatus = btn.dataset.status;
    renderManageTab();
  });

  els.openAddModalBtn.addEventListener("click", () => openDishModal(null));

  els.dishList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    const idx = state.dishes.findIndex((d) => d.id === id);
    if (idx === -1) return;
    const dish = state.dishes[idx];

    if (action === "toggle-block") {
      dish.isBlocked = !dish.isBlocked;
      if (dish.isBlocked && currentDishId === dish.id) {
        currentDishId = null;
      }
      saveState();
      renderAll();
      showToast(dish.isBlocked ? `已屏蔽「${dish.name}」` : `已恢复「${dish.name}」参与抽签`);
    } else if (action === "edit") {
      openDishModal(dish);
    } else if (action === "delete") {
      openConfirm(`确定要永久删除「${dish.name}」吗？删除后可在提示中撤销。`, () => {
        const snapshot = { ...dish, tags: [...dish.tags] };
        const oldIdx = idx;
        state.dishes.splice(idx, 1);
        if (currentDishId === dish.id) currentDishId = null;
        if (state.pickedToday && state.pickedToday.dishId === dish.id) state.pickedToday = null;
        saveState();
        renderAll();
        showToast(`已删除「${snapshot.name}」`, () => {
          state.dishes.splice(Math.min(oldIdx, state.dishes.length), 0, snapshot);
          saveState();
          renderAll();
        });
      });
    }
  });

  els.restoreDefaultsBtn.addEventListener("click", () => {
    const count = DEFAULT_DISHES.length;
    openConfirm(`确定要恢复默认的 ${count} 道菜品并清空自定义/屏蔽修改吗？`, () => {
      state.catalogVersion = CATALOG_VERSION;
      state.dishes = cloneDefaults();
      currentDishId = null;
      state.pickedToday = null;
      manageStatus = "all";
      searchQuery = "";
      els.searchInput.value = "";
      saveState();
      renderAll();
      showToast(`已恢复默认 ${count} 道减脂菜库`);
    });
  });

  // 弹窗：新增/编辑菜品
  els.modalTagChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    btn.classList.toggle("active");
  });

  els.dishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = els.dishIdInput.value.trim();
    const name = els.dishNameInput.value.trim();
    const scene = els.dishSceneInput.value;
    const calories = Number(els.dishKcalInput.value);
    const note = els.dishNoteInput.value.trim();

    if (!name) {
      els.dishFormError.textContent = "请输入菜品名称";
      els.dishFormError.classList.remove("hidden");
      return;
    }
    if (!Number.isFinite(calories) || calories <= 0 || calories > 3000) {
      els.dishFormError.textContent = "请输入 1–3000 之间的有效热量数值";
      els.dishFormError.classList.remove("hidden");
      return;
    }

    const selectedTags = [];
    els.modalTagChips.querySelectorAll(".chip.active").forEach((btn) => {
      selectedTags.push(btn.dataset.tag);
    });
    const customTags = els.dishCustomTagsInput.value
      .split(/[,，\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const tags = Array.from(new Set([...selectedTags, ...customTags]));

    if (id) {
      const target = state.dishes.find((d) => d.id === id);
      if (target) {
        target.name = name;
        target.scene = scene;
        target.calories = Math.round(calories);
        target.tags = tags;
        target.note = note;
      }
      showToast(`已更新「${name}」`);
    } else {
      const newDish = {
        id: generateId(),
        name,
        scene,
        calories: Math.round(calories),
        tags,
        note,
        isBlocked: false,
        isCustom: true
      };
      state.dishes.unshift(newDish);
      showToast(`已添加「${name}」到菜库`);
    }

    saveState();
    closeModal("dishModal");
    renderAll();
  });

  // 弹窗：预算设置
  els.openBudgetBtn.addEventListener("click", openBudgetModal);

  els.budgetPresetChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    const val = Number(btn.dataset.budget);
    els.dinnerBudgetInput.value = String(val);
    syncBudgetPresetActive(val);
  });

  els.dinnerBudgetInput.addEventListener("input", (e) => {
    syncBudgetPresetActive(e.target.value);
  });

  els.budgetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dinner = Number(els.dinnerBudgetInput.value);
    const daytime = Number(els.daytimeIntakeInput.value);
    if (!Number.isFinite(dinner) || dinner < 100) return;
    if (!Number.isFinite(daytime) || daytime < 0) return;
    state.settings.dinnerCalorieBudget = Math.round(dinner);
    state.settings.daytimeIntake = Math.round(daytime);
    saveState();
    closeModal("budgetModal");
    renderAll();
    showToast(`晚饭预算已更新为 ${state.settings.dinnerCalorieBudget} kcal`);
  });

  // 确认弹窗与通用关闭
  els.confirmOkBtn.addEventListener("click", () => {
    const fn = confirmCallback;
    confirmCallback = null;
    closeModal("confirmModal");
    if (fn) fn();
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  els.toastActionBtn.addEventListener("click", () => {
    const fn = toastUndoHandler;
    toastUndoHandler = null;
    clearTimeout(toastTimer);
    els.toast.classList.add("hidden");
    if (fn) fn();
  });

  renderAll();
})();
