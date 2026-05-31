import React, { useState, useEffect, useCallback, useRef } from "react";
import { COLORS } from "../config";

interface Props {
  onClose: (score: number) => void;
}

const GAME_W = 280;
const GAME_H = 200;
const PLAYER_W = 36;
const ITEM_SIZE = 20;
const GAME_DURATION = 25;

export const MiniGame: React.FC<Props> = ({ onClose }) => {
  const [playerX, setPlayerX] = useState(GAME_W / 2 - PLAYER_W / 2);
  const [items, setItems] = useState<{ id: number; x: number; y: number; type: "food" | "bomb" }[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const itemIdRef = useRef(0);
  const gameRef = useRef<HTMLDivElement>(null);

  // 移动端/桌面端统一触摸
  useEffect(() => {
    const el = gameRef.current;
    if (!el) return;

    const handleMove = (clientX: number) => {
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left - PLAYER_W / 2;
      setPlayerX(Math.max(0, Math.min(GAME_W - PLAYER_W, x)));
    };

    const onMouse = (e: MouseEvent) => handleMove(e.clientX);
    const onTouch = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };

    el.addEventListener("mousemove", onMouse);
    el.addEventListener("touchmove", onTouch, { passive: false });
    return () => {
      el.removeEventListener("mousemove", onMouse);
      el.removeEventListener("touchmove", onTouch);
    };
  }, []);

  // 物品生成
  useEffect(() => {
    const spawn = setInterval(() => {
      setItems(prev => {
        const filtered = prev.filter(i => i.y < GAME_H + ITEM_SIZE);
        const newItem = {
          id: itemIdRef.current++,
          x: Math.random() * (GAME_W - ITEM_SIZE),
          y: -ITEM_SIZE,
          type: Math.random() < 0.22 ? "bomb" as const : "food" as const,
        };
        return [...filtered, newItem];
      });
    }, 700);

    return () => clearInterval(spawn);
  }, []);

  // 物品下落 & 碰撞
  useEffect(() => {
    const fall = setInterval(() => {
      setItems(prev => {
        let newScore = 0;
        const updated = prev.map(item => {
          const newY = item.y + 3;
          // 碰撞检测
          if (
            newY + ITEM_SIZE > GAME_H - 20 &&
            item.x + ITEM_SIZE > playerX &&
            item.x < playerX + PLAYER_W
          ) {
            if (item.type === "food") newScore += 10;
            else newScore -= 15;
            return null; // 移除
          }
          if (newY > GAME_H) return null; // 超出
          return { ...item, y: newY };
        }).filter(Boolean) as typeof items;

        if (newScore !== 0) setScore(s => Math.max(0, s + newScore));
        return updated;
      });
    }, 30);

    return () => clearInterval(fall);
  }, [playerX]);

  // 倒计时
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 游戏结束
  useEffect(() => {
    if (timeLeft === 0) {
      const finalScore = score;
      setTimeout(() => onClose(finalScore), 500);
    }
  }, [timeLeft, onClose, score]);

  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 20,
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", background: "rgba(0,0,0,0.6)",
      borderRadius: "20px", backdropFilter: "blur(2px)",
    }}>
      <div style={{
        background: COLORS.screen, borderRadius: "16px",
        padding: "10px", textAlign: "center",
        border: `3px solid ${COLORS.accent}`,
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          marginBottom: "6px", color: COLORS.text, fontWeight: 700,
          fontSize: "14px",
        }}>
          <span>⭐ {score}</span>
          <span>⏱ {timeLeft}s</span>
          <span>🏆 {10 * score}</span>
        </div>
        <div
          ref={gameRef}
          style={{
            width: GAME_W, height: GAME_H,
            background: "linear-gradient(180deg, #E8F8FF, #FFF0E8)",
            borderRadius: "10px", position: "relative",
            overflow: "hidden", cursor: "none",
            border: "1px solid #D0D8E0",
          }}
        >
          {/* 物品 */}
          {items.map(item => (
            <div key={item.id} style={{
              position: "absolute", left: item.x, top: item.y,
              width: ITEM_SIZE, height: ITEM_SIZE,
              fontSize: "20px", display: "flex",
              alignItems: "center", justifyContent: "center",
              filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.15))",
            }}>
              {item.type === "food" ? "🍎" : "💣"}
            </div>
          ))}
          {/* 玩家 */}
          <div style={{
            position: "absolute", left: playerX, bottom: 8,
            width: PLAYER_W, height: 24,
            background: COLORS.pigBody, borderRadius: "12px 12px 4px 4px",
            border: `2px solid ${COLORS.pigDark}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px", transition: "left 0.05s ease",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}>
            🐷
          </div>
        </div>
        <div style={{
          marginTop: "6px", fontSize: "11px", color: COLORS.textLight,
        }}>
          移动鼠标/手指接住 🍎  避开 💣
        </div>
      </div>
    </div>
  );
};
