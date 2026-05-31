import { useState, useEffect, useCallback, useRef } from "react";
import { PetState, PetMood } from "../types";
import { DECAY_RATES, ACTIONS, EVENT_CHANCE, THRESHOLDS, GROWTH_TIME } from "../config";

const STORAGE_KEY = "pig-pet-save";

function createInitialState(): PetState {
  return {
    stage: "baby",
    stats: { hunger: 80, hygiene: 80, mood: 70, energy: 80 },
    mood: "normal",
    name: "小猪猪",
    playTime: 0,
    isSick: false,
    sicknessTimer: 0,
    lastSaved: Date.now(),
    eventMessage: null,
    miniGameHighScore: 0,
  };
}

function clamp(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function computeMood(s: PetState): PetMood {
  if (s.isSick) return "sick";
  if (s.eventMessage?.includes("惊喜")) return "surprise";
  if (s.stats.hunger < THRESHOLDS.hungry) return "hungry";
  if (s.stats.hygiene < THRESHOLDS.dirty) return "dirty";
  if (s.stats.energy < THRESHOLDS.tired) return "tired";
  if (s.stats.mood > THRESHOLDS.happy) return "happy";
  return "normal";
}

// 存档
function saveState(s: PetState) {
  try {
    const toSave = { ...s, lastSaved: Date.now(), eventMessage: null };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch { /* quota exceeded */ }
}

function loadState(): PetState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as PetState;
    // 计算离线衰减
    const elapsed = (Date.now() - saved.lastSaved) / 1000;
    const ticks = Math.floor(elapsed / 3);
    for (let i = 0; i < ticks; i++) {
      saved.stats.hunger = clamp(saved.stats.hunger - DECAY_RATES.hunger * 3);
      saved.stats.hygiene = clamp(saved.stats.hygiene - DECAY_RATES.hygiene * 3);
      saved.stats.mood = clamp(saved.stats.mood - DECAY_RATES.mood * 3);
      saved.stats.energy = clamp(saved.stats.energy + 0.02 * 3); // 离线缓慢恢复体力
    }
    // 离线时间计入
    saved.playTime += Math.floor(elapsed);
    if (saved.playTime >= GROWTH_TIME) saved.stage = "adult";
    saved.mood = computeMood(saved);
    saved.eventMessage = null;
    return saved;
  } catch {
    return null;
  }
}

export function usePetState() {
  const [state, setState] = useState<PetState>(() => loadState() ?? createInitialState());
  const messageTimer = useRef<number | null>(null);

  // 清除提示消息
  const clearMessage = useCallback(() => {
    setState(s => ({ ...s, eventMessage: null }));
  }, []);

  // 3s 一个 tick，自动衰减
  useEffect(() => {
    const tick = setInterval(() => {
      setState(s => {
        const newStats = {
          hunger: clamp(s.stats.hunger - DECAY_RATES.hunger * 3),
          hygiene: clamp(s.stats.hygiene - DECAY_RATES.hygiene * 3),
          mood: clamp(s.stats.mood - DECAY_RATES.mood * 3),
          energy: clamp(s.stats.energy - DECAY_RATES.energy * 3),
        };
        let newPlayTime = s.playTime + 3;
        let newStage = s.stage;
        if (newPlayTime >= GROWTH_TIME && s.stage === "baby") {
          newStage = "adult";
        }

        // 随机事件
        let eventMsg = s.eventMessage;
        let newSick = s.isSick;
        let newSickTimer = s.sicknessTimer;

        if (Math.random() < EVENT_CHANCE && !newSick && !eventMsg) {
          const roll = Math.random();
          if (roll < 0.4) {
            // 生病事件
            if (
              s.stats.hunger < THRESHOLDS.sick ||
              s.stats.hygiene < THRESHOLDS.sick
            ) {
              newSick = true;
              newSickTimer = 120; // 2分钟不治疗
              eventMsg = "🤒 小猪生病了！快给它吃药吧~";
            }
          } else if (roll < 0.7) {
            // 泥坑事件
            newStats.hygiene = clamp(newStats.hygiene - 25);
            eventMsg = "💦 不好！小猪掉进泥坑里了...";
          } else {
            // 惊喜事件
            newStats.mood = clamp(newStats.mood + 25);
            eventMsg = "🎁 小猪收到了神秘礼物！好开心~";
          }
        }

        // 生病倒计时
        if (newSick) {
          newSickTimer -= 3;
          if (newSickTimer <= 0) {
            newSick = false;
            newStats.hunger = clamp(newStats.hunger - 20);
            newStats.mood = clamp(newStats.mood - 20);
            eventMsg = "💊 病情加重了...赶紧吃药！";
          }
        }

        // 生病时加速衰减
        if (newSick) {
          newStats.hunger = clamp(newStats.hunger - 0.04 * 3);
          newStats.hygiene = clamp(newStats.hygiene - 0.03 * 3);
          newStats.mood = clamp(newStats.mood - 0.05 * 3);
        }

        const newState: PetState = {
          ...s,
          stats: newStats,
          playTime: newPlayTime,
          stage: newStage,
          isSick: newSick,
          sicknessTimer: newSickTimer,
          eventMessage: eventMsg,
        };
        newState.mood = computeMood(newState);

        // 每5分钟存档
        if (newState.playTime % 300 < 3) saveState(newState);

        return newState;
      });
    }, 3000);

    return () => clearInterval(tick);
  }, []);

  // 互动操作
  const doAction = useCallback((action: keyof typeof ACTIONS) => {
    setState(s => {
      const eff = ACTIONS[action];
      const newStats = {
        hunger: clamp(s.stats.hunger + eff.hunger),
        hygiene: clamp(s.stats.hygiene + eff.hygiene),
        mood: clamp(s.stats.mood + eff.mood),
        energy: clamp(s.stats.energy + eff.energy),
      };

      let eventMsg: string | null = null;
      let newSick = s.isSick;
      let newSickTimer = s.sicknessTimer;

      switch (action) {
        case "feed":
          eventMsg = "🍎 好吃好吃！";
          break;
        case "wash":
          eventMsg = "🛁 洗干净啦，香喷喷！";
          break;
        case "play":
          eventMsg = s.stats.energy < 25
            ? "😴 太累了，先休息一下吧..."
            : "⚽ 玩得超开心！";
          break;
        case "rest":
          eventMsg = "💤 Zzz... 睡得真香~";
          break;
        case "medic":
          newSick = false;
          newSickTimer = 0;
          eventMsg = "💊 吃完药好多啦！";
          break;
      }

      const newState: PetState = {
        ...s,
        stats: newStats,
        isSick: newSick,
        sicknessTimer: newSickTimer,
        eventMessage: eventMsg,
      };
      newState.mood = computeMood(newState);
      saveState(newState);
      return newState;
    });

    // 3-5秒后清除消息
    if (messageTimer.current) clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(clearMessage, 3500);
  }, [clearMessage]);

  // 迷你游戏奖励
  const addGameReward = useCallback((score: number) => {
    setState(s => {
      const bonus = Math.floor(score / 3);
      const newStats = {
        hunger: clamp(s.stats.hunger - 5),
        hygiene: clamp(s.stats.hygiene - 3),
        mood: clamp(s.stats.mood + bonus),
        energy: clamp(s.stats.energy - 15),
      };
      const newState: PetState = {
        ...s,
        stats: newStats,
        miniGameHighScore: Math.max(s.miniGameHighScore, score),
        eventMessage: `🎮 获得了 ${bonus} 点心情加成！`,
      };
      newState.mood = computeMood(newState);
      saveState(newState);
      return newState;
    });
    if (messageTimer.current) clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(clearMessage, 3500);
  }, [clearMessage]);

  // 手动存档
  const manualSave = useCallback(() => {
    setState(s => {
      saveState(s);
      return { ...s, eventMessage: "💾 已保存！" };
    });
    if (messageTimer.current) clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(clearMessage, 2000);
  }, [clearMessage]);

  return { state, doAction, addGameReward, manualSave, clearMessage };
}
