// ──── 衰减速率 (每秒减少量) ────
export const DECAY_RATES = {
  hunger: 0.08,    // 约20分钟从100到0
  hygiene: 0.06,   // 约28分钟从100到0
  mood: 0.04,      // 约40分钟从100到0
  energy: 0.05,    // 约33分钟从100到0
};

// ──── 互动效果 ────
export const ACTIONS = {
  feed:   { hunger: 35,   hygiene: -3,  mood: 5,   energy: 3  },
  wash:   { hunger: -3,   hygiene: 40,  mood: 5,   energy: -5 },
  play:   { hunger: -10,  hygiene: -8,  mood: 30,  energy: -30 },
  rest:   { hunger: -5,   hygiene: -2,  mood: 0,   energy: 40 },
  medic:  { hunger: 0,    hygiene: 0,   mood: 15,  energy: 20 },
};

// ──── 随机事件概率 (每小时触发次数期望) ────
export const EVENT_CHANCE = 0.003; // 每tick(3s)概率

// ──── 成长阶段 ────
export const GROWTH_TIME = 1800; // 30分钟(秒) 幼年→成年

// ──── 状态阈值 ────
export const THRESHOLDS = {
  hungry: 30,   // 低于此值显示饥饿
  dirty: 30,    // 低于此值显示脏乱
  happy: 80,    // 高于此值显示开心
  tired: 20,    // 低于此值显示疲惫
  sick: 10,     // 任意两项同时低于此值触发生病
};

// ──── 颜色(蓝色系) ────
export const COLORS = {
  bg:        "#E8F4FD",
  device:    "#B8DCF0",
  deviceDark:"#8CC8E8",
  screen:    "#F0F8FF",
  accent:    "#5BA4D6",
  accentDark:"#3A7FB5",
  button:    "#7EC8E3",
  buttonHover:"#5BA4D6",
  text:      "#2C5F8A",
  textLight: "#5A8FB5",
  barHunger: "#FF9F9F",
  barHygiene:"#9FD4FF",
  barMood:   "#FFD89F",
  barEnergy: "#9FDF9F",
  barBg:     "#E0E8F0",
  pigBody:   "#FFD5D5",
  pigDark:   "#F0B0B0",
  pigSnout:  "#FFB8B8",
  pigEye:    "#4A3030",
  heart:     "#FF6B8A",
  star:      "#FFD700",
};
