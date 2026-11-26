/*
 * 白米 By Me 電子菜單資料
 * 依店內紙本菜單（2026.07.03 版）整理。老闆要改價格、加菜、標售完，只改這個檔案。
 *   price   價格（新台幣）
 *   tags    "veg" = 蛋奶素、"rec" = 美味推薦
 *   img     照片檔名（img/ 資料夾，沒有就不放）
 *   opts    選項群組，對應 OPTS 裡的名稱
 *   soldOut true = 今日售完
 */
window.SHOP = {
  name: "白米 By Me",
  fullName: "白米咖啡早午餐工坊",
  branch: "總店（至善路）",
  address: "台中市西屯區至善路40號",
  phone: "04-2451-0358",
  open: "05:30",
  close: "13:30",
  rating: 4.2,
  reviews: 371,
  mapUrl: "https://maps.app.goo.gl/F7rD3vshd3b5t7kz6",
  menuDate: "2026.07.03",
  setDrinkDiscount: 20
};

window.OPTS = {
  spread:    { label: "口味", choices: ["草莓", "奶油", "香蒜", "奶酥", "花生", "巧克力"] },
  spread5:   { label: "口味", choices: ["草莓", "奶油", "奶酥", "花生", "巧克力"] },
  eggFill:   { label: "口味", choices: ["培根", "起司", "火腿", "肉鬆", "玉米"] },
  cheeseEgg: { label: "口味", choices: ["蛋沙拉", "火腿蛋", "培根蛋"] },
  clubToast: { label: "口味", choices: ["豬排", "鮪魚", "蔬果蛋沙拉"] },
  sauce:     { label: "醬料", choices: ["黑胡椒", "蘑菇", "義大利"] },
  porkKind:  { label: "主菜", choices: ["豬柳", "豬排"] },
  kala:      { label: "口味", choices: ["原味", "辣味"] },
  spicy:     { label: "辣度", choices: ["不辣", "辣"] },
  temp:      { label: "溫度", choices: ["冰", "熱"] }
};

window.MENU = [
  {
    id: "sets", name: "套餐", en: "Breakfast Sets",
    note: "套餐任選一杯飲料折抵 20 元，點單時自動扣",
    items: [
      { id: "s1", name: "白米套餐", price: 110, desc: "白米飯糰・歐姆蛋・蔬果沙拉", img: "baimi-set", set: true },
      { id: "s2", name: "輕食套餐", price: 110, desc: "白土司・蛋沙拉・地瓜・蔬果沙拉", img: "light-set", tags: ["veg"], set: true },
      { id: "s3", name: "雞茸粥套餐", price: 120, desc: "玉米雞茸粥・法式土司・炒蛋・蔬果沙拉", img: "congee-set", tags: ["rec"], set: true },
      { id: "s4", name: "丹麥套餐", price: 120, desc: "丹麥土司・薯餅起司蛋・蛋沙拉・蔬果沙拉", img: "danish-set", tags: ["rec"], set: true },
      { id: "s5", name: "歡樂套餐", price: 130, desc: "麥克雞塊 5 塊・薯條・小熱狗 4 條・炒蛋", img: "happy-set", set: true },
      { id: "s6", name: "鬆餅套餐", price: 130, desc: "美式鬆餅・德式香腸・炒蛋・蔬果沙拉", img: "pancake-set", set: true },
      { id: "s7", name: "高蛋白套餐", price: 150, desc: "白吐司・里肌豬排片・荷包蛋・蛋沙拉・蔬果沙拉", img: "protein-set", tags: ["rec"], set: true }
    ]
  },
  {
    id: "power", name: "活力飯麵", en: "Rice & Noodles",
    note: "套餐任選一杯飲料折抵 20 元",
    items: [
      { id: "p1", name: "辣炒雞絲麵", price: 90, desc: "Google 評論裡最常被點名的一道", img: "lachao", tags: ["rec"], opts: ["spicy"], set: true, signature: true },
      { id: "p2", name: "肉燥飯", price: 70, desc: "含荷包蛋", img: "rouzao-rice", tags: ["rec"], set: true },
      { id: "p3", name: "豬排肉燥飯", price: 100, desc: "含荷包蛋", set: true },
      { id: "p4", name: "雞排肉燥飯", price: 105, desc: "含荷包蛋", set: true },
      { id: "p5", name: "卡啦雞腿肉燥飯", price: 115, desc: "含荷包蛋", opts: ["kala"], set: true },
      { id: "p6", name: "日式雞排咖哩飯", price: 130, desc: "酥炸雞排配日式咖哩", img: "curry-rice", tags: ["rec"], set: true }
    ]
  },
  {
    id: "noodle", name: "麵食", en: "Noodles",
    items: [
      { id: "n1", name: "炒麵", price: 45, img: "chaomian" },
      { id: "n2", name: "鐵板麵", price: 45, desc: "黑胡椒／蘑菇／義大利", img: "tieban", opts: ["sauce"] },
      { id: "n3", name: "豬柳炒麵", price: 75, img: "zhuliu-chaomian" },
      { id: "n4", name: "豬柳／豬排鐵板麵", price: 75, img: "zhupai-tieban", tags: ["rec"], opts: ["porkKind", "sauce"] },
      { id: "n5", name: "雞絲麵（湯）", price: 55, img: "jisi-tang" }
    ]
  },
  {
    id: "burger", name: "漢堡", en: "Burgers",
    items: [
      { id: "b1", name: "美式培根蛋堡", price: 45, img: "bacon-burger" },
      { id: "b2", name: "香雞肉蛋堡", price: 50, img: "chicken-burger" },
      { id: "b3", name: "深海鮪魚蛋堡", price: 50 },
      { id: "b4", name: "火腿起司蛋堡", price: 55 },
      { id: "b5", name: "蔬果起司堡", price: 60, tags: ["veg"] },
      { id: "b6", name: "豬排蛋堡", price: 60, img: "zhupai-burger", tags: ["rec"] },
      { id: "b7", name: "日式雞排蛋堡", price: 65, tags: ["rec"] },
      { id: "b8", name: "藍帶豬排蛋堡", price: 65 },
      { id: "b9", name: "卡啦雞腿蛋堡", price: 75, img: "kala-burger", opts: ["kala"] }
    ]
  },
  {
    id: "toast", name: "土司", en: "Toast",
    items: [
      { id: "t1", name: "土司", price: 20, opts: ["spread"], tags: ["veg"] },
      { id: "t2", name: "厚片", price: 35, opts: ["spread"], tags: ["veg"] },
      { id: "t3", name: "蛋吐司", price: 40, desc: "培根／起司／火腿／肉鬆／玉米", img: "egg-toast", opts: ["eggFill"] },
      { id: "t4", name: "高鈣乳酪餅", price: 35, opts: ["spread5"] },
      { id: "t5", name: "高鈣乳酪餅（鹹）", price: 50, desc: "蛋沙拉／火腿蛋／培根蛋", opts: ["cheeseEgg"], tags: ["rec"] },
      { id: "t6", name: "蛋沙拉土司", price: 40, tags: ["veg"] },
      { id: "t7", name: "鮪魚蛋土司", price: 45 },
      { id: "t8", name: "火腿起司蛋土司", price: 50, img: "ham-toast" },
      { id: "t9", name: "蔬果起司土司", price: 55, tags: ["veg"] },
      { id: "t10", name: "豬排蛋土司", price: 55 },
      { id: "t11", name: "總匯土司", price: 80, desc: "豬排／鮪魚／蔬果蛋沙拉", opts: ["clubToast"] }
    ]
  },
  {
    id: "danbing", name: "蛋餅", en: "Egg Crepes",
    items: [
      { id: "d1", name: "原味蛋餅", price: 35, img: "danbing" },
      { id: "d2", name: "蛋餅（加料）", price: 40, desc: "火腿／培根／起司／肉鬆／玉米", img: "danbing-ham", opts: ["eggFill"] },
      { id: "d3", name: "鮪魚蛋餅", price: 50 },
      { id: "d4", name: "豬排蛋餅", price: 55 },
      { id: "d5", name: "薯餅起司蛋餅", price: 60, img: "danbing-shubing", tags: ["rec"] },
      { id: "d6", name: "時蔬起司蛋餅", price: 60, img: "danbing-shishu" },
      { id: "d7", name: "總匯蛋餅", price: 60, desc: "玉米＋起司＋肉鬆", img: "danbing-zonghui" }
    ]
  },
  {
    id: "bagel", name: "貝果", en: "Bagels",
    items: [
      { id: "g1", name: "果醬貝果", price: 55, img: "bagel", opts: ["spread"], tags: ["veg"] },
      { id: "g2", name: "火腿起司貝果", price: 70 },
      { id: "g3", name: "培根起司貝果", price: 70 },
      { id: "g4", name: "蔬果起司貝果", price: 70, tags: ["veg"] },
      { id: "g5", name: "鮪魚起司貝果", price: 70 }
    ]
  },
  {
    id: "snack", name: "精選小點", en: "Sides",
    items: [
      { id: "k1", name: "荷包蛋", price: 15 },
      { id: "k2", name: "薯餅", price: 20, img: "hashbrown" },
      { id: "k3", name: "小熱狗（4 條）", price: 25, img: "hotdog" },
      { id: "k4", name: "薯條", price: 35, img: "fries" },
      { id: "k5", name: "香煎豬排", price: 35 },
      { id: "k6", name: "日式雞排", price: 40 },
      { id: "k7", name: "芋香蘿蔔糕", price: 40, img: "luobogao" },
      { id: "k8", name: "麥克雞塊（5 塊）", price: 45, img: "nuggets" },
      { id: "k9", name: "卡啦雞腿排", price: 45, opts: ["kala"] },
      { id: "k10", name: "蔥抓餅＋蛋", price: 50 },
      { id: "k11", name: "玉米雞茸粥", price: 55, img: "congee" }
    ]
  },
  {
    id: "coffee", name: "咖啡", en: "Coffee",
    items: [
      { id: "c1", name: "美式黑咖啡", price: 50, img: "americano", opts: ["temp"], drink: true },
      { id: "c2", name: "招牌咖啡", price: 55, desc: "含奶精", tags: ["rec"], opts: ["temp"], drink: true },
      { id: "c3", name: "拿鐵", price: 70, desc: "含鮮奶", img: "latte", opts: ["temp"], drink: true },
      { id: "c4", name: "榛果拿鐵", price: 80, opts: ["temp"], drink: true },
      { id: "c5", name: "香草拿鐵", price: 80, opts: ["temp"], drink: true }
    ]
  },
  {
    id: "drink", name: "飲料", en: "Drinks",
    items: [
      { id: "r1", name: "伯爵紅茶", price: 20, sizes: [20, 25], img: "blacktea", opts: ["temp"], drink: true },
      { id: "r2", name: "伯爵奶茶", price: 25, sizes: [25, 30], img: "milktea", opts: ["temp"], drink: true },
      { id: "r3", name: "全營養豆漿", price: 30, sizes: [30, 40], img: "soymilk", tags: ["rec"], opts: ["temp"], drink: true },
      { id: "r4", name: "鮮奶茶", price: 35, sizes: [35, 45], opts: ["temp"], drink: true },
      { id: "r5", name: "可可亞", price: 45, sizes: [45, 55], opts: ["temp"], drink: true },
      { id: "r6", name: "柳橙汁", price: 30, sizes: [30, 40], desc: "冰飲", drink: true }
    ]
  }
];
