/* =========================================================
   座位查詢資料 ─ 只要改這個檔案
   ---------------------------------------------------------
   guests：每位賓客一行
     name      姓名（查詢比對用）
     table     桌號（要跟下面 tables 的 no 對得上；主桌寫 "主桌"）
     seats     幫他保留幾個位子（含攜伴、小孩），預設 1
     kidChairs 嬰兒椅幾張（不佔位，另外標）
     veg       素食幾份
     note      同名、部分比對時列在選單上幫忙分辨（稱謂）
     aliases   其他叫法（小名、英文名），輸入這些也查得到
   ---------------------------------------------------------
   名單來源：頤品飯店\婚宴座位表.xlsx「座位明細」（2026/12/11b 版）
   「XX老婆／XX-小孩」這類代稱併進 XX 的 seats，不另列
   ========================================================= */
window.SEAT_DATA = {

  openAt: "2026-12-05T12:00:00+08:00",   // 這個時間以前只顯示倒數；網址加 ?preview=1 可提前看
  showTablemates: true,   // 桌面上要不要顯示同桌的人名
  freeSeating: true,      // true = 同桌自由入座（畫面會註明桌卡只是示意）

  guests: [
    // ── 主桌 ──
    { name: "王博玄", table: "主桌", seats: 1, note: "新郎" },
    { name: "楊琇", table: "主桌", seats: 1, note: "新娘" },
    { name: "王天信", table: "主桌", seats: 1, note: "爸爸" },
    { name: "鄧文燕", table: "主桌", seats: 1, note: "媽媽" },
    { name: "王天生", table: "主桌", seats: 1, note: "阿伯" },
    { name: "陳意文", table: "主桌", seats: 1, note: "伯母" },
    { name: "鄧裕川", table: "主桌", seats: 1, note: "大舅舅" },
    { name: "鄧憲聰", table: "主桌", seats: 1, note: "二舅舅" },
    { name: "楊約翰", table: "主桌", seats: 1, note: "岳父" },
    { name: "林麗香", table: "主桌", seats: 1, note: "岳母" },
    // ── 1 桌 ──
    { name: "陳正義", table: 1, seats: 1, note: "二姨丈" },
    { name: "鄧淑鈴", table: 1, seats: 1, note: "二阿姨" },
    { name: "陳冠宇", table: 1, seats: 1, note: "表哥" },
    { name: "鄧曉芸", table: 1, seats: 1, note: "大阿姨" },
    { name: "劉玉苑", table: 1, seats: 1, note: "表姊" },
    { name: "劉昆盈", table: 1, seats: 1, note: "表姊" },
    { name: "鄧施金子", table: 1, seats: 1, note: "外婆" },
    { name: "范淑華", table: 1, seats: 1, note: "爸媽朋友" },
    { name: "陳玉鳳", table: 1, seats: 1, note: "爸媽朋友" },
    // ── 2 桌 ──
    { name: "楊琳", table: 2, seats: 1, note: "新娘姊姊" },
    { name: "蔡嘉安", table: 2, seats: 1, note: "新娘姊夫" },
    { name: "乾媽", table: 2, seats: 1, note: "新娘乾媽" },
    { name: "喬喬", table: 2, seats: 1, note: "新娘乾媽姪子" },
    { name: "喬喬媽媽", table: 2, seats: 1, note: "新娘乾媽家人" },
    { name: "鄧亦婷", table: 2, seats: 3, note: "阿姨" },
    { name: "倪國倩", table: 2, seats: 1, note: "嬸婆" },
    { name: "鄧條枝", table: 2, seats: 1, note: "叔公" },
    // ── 3 桌 ──
    { name: "王冠翔", table: 3, seats: 1, note: "堂哥" },
    { name: "王冠琮", table: 3, seats: 1, note: "堂哥" },
    { name: "王思婷", table: 3, seats: 1, kidChairs: 1, note: "堂姊" },
    { name: "王仁傑", table: 3, seats: 1, note: "叔叔" },
    { name: "洪振東", table: 3, seats: 1, note: "阿伯" },
    { name: "陳束", table: 3, seats: 1, note: "伯母" },
    { name: "陳俊賢", table: 3, seats: 1, note: "表哥" },
    { name: "曹明玉", table: 3, seats: 1, note: "表嫂" },
    { name: "洪錦雀", table: 3, seats: 1, note: "嬸婆" },
    { name: "王博弘", table: 3, seats: 1, note: "弟弟" },
    // ── 4 桌 ──
    { name: "郭燕華", table: 4, seats: 1, note: "大舅媽" },
    { name: "陳淑芬", table: 4, seats: 1, note: "二舅媽" },
    { name: "鄧宇翔", table: 4, seats: 2, kidChairs: 2, note: "表弟" },
    { name: "鄧安雅", table: 4, seats: 2, note: "表妹" },
    { name: "鄧安琪", table: 4, seats: 2, note: "表妹" },
    // ── 5 桌 ──
    { name: "王麗妍", table: 5, seats: 1, note: "大姑姑" },
    { name: "陳俊輝", table: 5, seats: 1, note: "表哥" },
    { name: "陳永浩", table: 5, seats: 1, note: "表姪" },
    { name: "陳政宇", table: 5, seats: 1, note: "表姪" },
    { name: "鐘松惠", table: 5, seats: 1, note: "表嫂" },
    { name: "王蔡來春", table: 5, seats: 1, note: "奶奶" },
    { name: "王靖仁", table: 5, seats: 1, note: "叔叔" },
    { name: "莊雅涵", table: 5, seats: 1, note: "嬸嬸" },
    { name: "王妞妞", table: 5, seats: 1, note: "堂妹" },
    // ── 6 桌 ──
    { name: "蘆洲舅公", table: 6, seats: 10, note: "舅公", aliases: ["舅公"] },
    // ── 7 桌 ──
    { name: "王仁君", table: 7, seats: 1, note: "姑姑" },
    { name: "馮俊達", table: 7, seats: 1, note: "姑丈" },
    { name: "王玉琳", table: 7, seats: 1, note: "姑姑" },
    { name: "王云靜", table: 7, seats: 1, note: "姑姑女兒" },
    { name: "陳美月", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "劉泰和", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "陳惠敏", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "鄭金鶴", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "陳小弟", table: 7, seats: 1, note: "爸媽朋友" },
    { name: "黃彩鷹", table: 7, seats: 1, veg: 1, note: "張瓊姿女兒" },
    // ── 8 桌 ──
    { name: "侯美惠", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "高宏鳴", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "徐一萍", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "劉文豪", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "水靜怡", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "黃秋香", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "張玉鈴", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "劉俊辰", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "呂永貴", table: 8, seats: 1, note: "爸媽朋友" },
    { name: "林淑卿", table: 8, seats: 1, note: "爸媽朋友" },
    // ── 9 桌 ──
    { name: "吳映萱", table: 9, seats: 1, note: "新郎同學" },
    { name: "林崇男", table: 9, seats: 1, note: "同學家屬" },
    { name: "莊維荃", table: 9, seats: 1, note: "新郎同學" },
    { name: "戴伯恩", table: 9, seats: 1, note: "新郎同學" },
    { name: "許珊綺", table: 9, seats: 2, note: "新郎同學" },
    { name: "蔡穎軒", table: 9, seats: 1, note: "新郎同學" },
    { name: "展志航", table: 9, seats: 1, note: "同學家屬" },
    { name: "謝欣余", table: 9, seats: 1, note: "新郎同學" },
    { name: "李濬志", table: 9, seats: 1, note: "同學家屬" },
    // ── 10 桌 ──
    { name: "康碩晉", table: 10, seats: 2, note: "新娘同事" },
    { name: "洪敍銘", table: 10, seats: 2, note: "新娘同事" },
    { name: "黃馨儀", table: 10, seats: 2, note: "新娘同事" },
    { name: "黃子瑜", table: 10, seats: 2, note: "新娘同事" },
    // ── 11 桌 ──
    { name: "蔡尹凱", table: 11, seats: 1, note: "新郎同學" },
    { name: "尹沛姍", table: 11, seats: 1, note: "同學家屬" },
    { name: "羅絮馨", table: 11, seats: 2, note: "新郎同學" },
    { name: "李宇婕", table: 11, seats: 1, note: "新郎同學" },
    { name: "葉子豪", table: 11, seats: 2, note: "新郎同學" },
    { name: "林凱囷", table: 11, seats: 3, note: "新郎同學" },
    // ── 12 桌 ──
    { name: "沈俊宏", table: 12, seats: 1, note: "新郎同事" },
    { name: "董守峰", table: 12, seats: 3, note: "新郎同事" },
    { name: "董俊廷", table: 12, seats: 2, note: "新郎同事" },
    { name: "蕭尚智", table: 12, seats: 2, note: "新郎同事" },
    { name: "蕭舜文", table: 12, seats: 1, note: "新郎同事" },
    // ── 13 桌 ──
    { name: "吳依靜", table: 13, seats: 1, note: "新郎同事" },
    { name: "戴哲銘", table: 13, seats: 1, note: "新郎同事" },
    { name: "吳冠廷", table: 13, seats: 1, note: "新郎同事" },
    { name: "何松頴", table: 13, seats: 1, note: "新郎同事" },
    { name: "黃建翔", table: 13, seats: 2, note: "新郎同事" },
    { name: "許志宇", table: 13, seats: 1, note: "新郎同事" },
    { name: "許甯翔", table: 13, seats: 2, kidChairs: 1, note: "新郎同事" },
    { name: "蕭國定", table: 13, seats: 1, note: "新郎同事" },
    // ── 14 桌 ──
    { name: "潘炫妤", table: 14, seats: 1, note: "新郎同事" },
    { name: "陳志明", table: 14, seats: 1, note: "同事家屬" },
    { name: "郭禹伸", table: 14, seats: 2, note: "新郎同事" },
    { name: "鍾學武", table: 14, seats: 1, note: "新郎同事" },
    { name: "余宗翰", table: 14, seats: 3, note: "新郎同事" },
    { name: "劉東旻", table: 14, seats: 2, note: "新郎同事" },
    // ── 15 桌 ──
    { name: "王泓霖", table: 15, seats: 1, note: "新郎同事" },
    { name: "李薇", table: 15, seats: 1, note: "同事家屬" },
    { name: "王苡芯", table: 15, seats: 1, note: "同事家屬" },
    { name: "郭家豪", table: 15, seats: 1, note: "新郎同事" },
    { name: "王士祥", table: 15, seats: 1, note: "新郎同事" },
    { name: "謝東霖", table: 15, seats: 1, note: "新郎同事" },
    { name: "劉思辰", table: 15, seats: 3, note: "新郎同事" },
    // ── 16 桌 ──
    { name: "黃家祥", table: 16, seats: 1, note: "新郎同事" },
    { name: "余思佑", table: 16, seats: 2, note: "新郎同事" },
    { name: "劉得炫", table: 16, seats: 1, note: "新郎同事" },
    { name: "郭庭瑋", table: 16, seats: 1, note: "新郎同事" },
    { name: "郭秋黎", table: 16, seats: 1, note: "同事家屬" },
    { name: "謝宇棠", table: 16, seats: 1, note: "新郎同事" },
    { name: "胡嘉豪", table: 16, seats: 1, note: "新郎同事" },
    { name: "范朝松", table: 16, seats: 2, note: "新郎同事" },
    // ── 17 桌 ──
    { name: "李聖愛", table: 17, seats: 2, note: "新郎同事" },
    { name: "李芝誼", table: 17, seats: 1, note: "新郎同事" },
    { name: "郭冠忠", table: 17, seats: 2, kidChairs: 1, veg: 2, note: "新郎同事" },
    { name: "李書豪", table: 17, seats: 1, note: "新郎同事" },
    { name: "呂文傑", table: 17, seats: 2, note: "新郎同事" },
    { name: "劉韋志", table: 17, seats: 1, note: "新郎同事" },
    { name: "劉懷丞", table: 17, seats: 1, note: "新郎同事" }
  ],

  /* ---------------------------------------------------------
     會場平面圖：頤品 6F 金簦廳（照飯店桌次圖等比例換算）
     畫布 351 × 520。x 往右、y 往下；舞台在左牆，入口在下方
     room    牆的範圍
     runway  7 字型走道（從入口直上，到主桌前往左轉）
     spine   阿狗走的主線：從門口往上，依序經過的點
     tables  label 是桌名（查到時跟桌號一起顯示）；r 不填就用 tableR
     --------------------------------------------------------- */
  plan: {
    w: 351, h: 520,
    room:   { x: 12, y: 12, w: 327, h: 474 },
    stage:  { x: 12, y: 178, w: 39, h: 127, label: "舞台" },
    runway: [[140, 235], [211, 235], [211, 475], [188, 475], [188, 258], [140, 258]],
    doors:  [{ x: 126, w: 52 }, { x: 180, w: 52 }],
    door:   { label: "入口" },
    spine:  [[199, 498], [199, 228], [210, 216], [210, 20]],
    aisleX: 199,          // 走道中心線：桌子在這條線左邊的，阿狗停在桌子右側
    tableR: 22,
    seatsPerTable: 10,
    tables: [
      { no: "主桌", x: 95,  y: 237, r: 34 },
      { no: 1,  x: 129, y: 50,  label: "親友桌" },
      { no: 2,  x: 86,  y: 102, label: "親友桌" },
      { no: 3,  x: 175, y: 102, label: "親友桌" },
      { no: 4,  x: 155, y: 319, label: "親友桌" },
      { no: 5,  x: 89,  y: 367, label: "親友桌" },
      { no: 6,  x: 155, y: 401, label: "親友桌" },
      { no: 7,  x: 246, y: 50,  label: "爸媽好友" },
      { no: 8,  x: 308, y: 79,  label: "爸媽好友" },
      { no: 9,  x: 246, y: 121, label: "大學" },
      { no: 10, x: 308, y: 155, label: "盟立" },
      { no: 11, x: 246, y: 196, label: "大學／碩士" },
      { no: 12, x: 308, y: 235, label: "迅得" },
      { no: 13, x: 246, y: 268, label: "迅得" },
      { no: 14, x: 308, y: 310, label: "迅得" },
      { no: 15, x: 246, y: 343, label: "台達" },
      { no: 16, x: 308, y: 387, label: "迅得" },
      { no: 17, x: 246, y: 419, label: "台達" },
      { no: 18, x: 315, y: 446, r: 16, label: "預備桌", spare: true }   // 預備桌：虛線、不畫椅子，目前沒人
    ]
  }
};
