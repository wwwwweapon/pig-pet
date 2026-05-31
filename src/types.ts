// ──── 宠物状态 ────
export type PetStage = "baby" | "adult";

export type PetMood =
  | "normal"    // 正常
  | "hungry"    // 饥饿(饥饿值<30)
  | "dirty"     // 脏乱(清洁值<30)
  | "happy"     // 开心(心情值>80)
  | "tired"     // 疲惫(体力值<20)
  | "sick"      // 生病
  | "surprise"; // 惊喜

export interface PetStats {
  hunger: number;   // 饥饿值 0-100 (100=饱)
  hygiene: number;  // 清洁值 0-100
  mood: number;     // 心情值 0-100
  energy: number;   // 体力值 0-100
}

export interface PetState {
  stage: PetStage;
  stats: PetStats;
  mood: PetMood;
  name: string;
  playTime: number;     // 总游戏时间(秒)
  isSick: boolean;
  sicknessTimer: number; // 生病倒计时
  lastSaved: number;     // 上次保存时间戳
  eventMessage: string | null;
  miniGameHighScore: number;
}

// ──── 事件 ────
export interface GameEvent {
  type: "sick" | "surprise" | "mud";
  message: string;
  requiresAction?: boolean;
}

// ──── 迷你游戏 ────
export interface MiniGameState {
  active: boolean;
  score: number;
  items: MiniGameItem[];
  playerX: number;
  timeLeft: number;
}

export interface MiniGameItem {
  id: number;
  x: number;
  y: number;
  type: "food" | "bomb";
  speed: number;
}
