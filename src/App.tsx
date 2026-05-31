import React, { useState, useCallback } from "react";
import { usePetState } from "./hooks/usePetState";
import { PigCharacter } from "./components/PigCharacter";
import { StatusPanel } from "./components/StatusPanel";
import { ButtonPanel } from "./components/ButtonPanel";
import { MiniGame } from "./components/MiniGame";
import { COLORS } from "./config";

export const App: React.FC = () => {
  const { state, doAction, addGameReward, manualSave, clearMessage } = usePetState();
  const [showGame, setShowGame] = useState(false);

  const handleGameClose = useCallback((score: number) => {
    setShowGame(false);
    if (score > 0) addGameReward(score);
  }, [addGameReward]);

  return (
    <div style={{
      width: "100vw", height: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: `linear-gradient(135deg, #C8E4F8 0%, #E0F0FF 30%, #D4ECFC 60%, #C0E0F8 100%)`,
      fontFamily: "'ZCOOL KuaiLe', 'Comic Sans MS', cursive, sans-serif",
      padding: "10px",
    }}>
      {/* 背景装饰 */}
      <BgDecorations />

      {/* 设备外壳 */}
      <div style={{
        width: "100%", maxWidth: "400px", minWidth: "340px",
        background: `linear-gradient(160deg, ${COLORS.device} 0%, ${COLORS.deviceDark} 100%)`,
        borderRadius: "36px", padding: "16px",
        boxShadow: `
          0 12px 40px rgba(60,120,180,0.3),
          inset 0 2px 8px rgba(255,255,255,0.4),
          inset 0 -4px 12px rgba(0,0,0,0.08)
        `,
        border: "3px solid #A0D0EC",
        position: "relative",
      }}>
        {/* 顶部装饰条 */}
        <TopDecor />

        {/* 标题 */}
        <div style={{
          textAlign: "center", marginBottom: "8px",
          color: COLORS.text, fontSize: "22px", fontWeight: 900,
          letterSpacing: "3px", textShadow: "0 1px 2px rgba(255,255,255,0.5)",
        }}>
          🐷 小猪电子宠物 🐷
        </div>

        {/* 屏幕区域 */}
        <div style={{
          background: COLORS.screen,
          borderRadius: "24px", padding: "14px",
          border: `3px solid ${COLORS.accent}`,
          boxShadow: "inset 0 4px 16px rgba(0,0,0,0.06)",
          position: "relative",
        }}>
          {/* 宠物展示区 */}
          <div style={{
            height: "170px", display: "flex",
            alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
            <PigCharacter state={state} />
          </div>

          {/* 状态面板 */}
          <StatusPanel
            stats={state.stats}
            stage={state.stage}
            playTime={state.playTime}
            isSick={state.isSick}
            eventMessage={state.eventMessage}
            onDismissMessage={clearMessage}
          />

          {/* 迷你游戏层 */}
          {showGame && <MiniGame onClose={handleGameClose} />}
        </div>

        {/* 按钮区 */}
        <div style={{ marginTop: "12px" }}>
          <ButtonPanel
            onAction={doAction}
            isSick={state.isSick}
            onOpenGame={() => setShowGame(true)}
            onSave={manualSave}
          />
        </div>

        {/* 底部 */}
        <div style={{
          textAlign: "center", marginTop: "8px",
          fontSize: "10px", color: COLORS.textLight,
        }}>
          照顾好小猪猪哦~ 💕
        </div>
      </div>
    </div>
  );
};

// ──── 顶部装饰 ────
const TopDecor: React.FC = () => (
  <div style={{
    display: "flex", justifyContent: "center", gap: "20px",
    marginBottom: "6px",
  }}>
    <div style={{
      width: "50px", height: "12px", borderRadius: "6px",
      background: "linear-gradient(90deg, #FFD700, #FF9F9F, #9FD4FF)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    }} />
    <div style={{
      width: "8px", height: "8px", borderRadius: "50%",
      background: "#FF6B8A", boxShadow: "0 0 6px #FF6B8A",
    }} />
    <div style={{
      width: "50px", height: "12px", borderRadius: "6px",
      background: "linear-gradient(90deg, #9FD4FF, #FF9F9F, #FFD700)",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    }} />
  </div>
);

// ──── 背景装饰 ────
const BgDecorations: React.FC = () => {
  const [dots] = React.useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 12 + 4,
      delay: Math.random() * 4,
      type: i % 4,
    })),
  );

  return (
    <>
      {dots.map((d, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${d.x}%`, top: `${d.y}%`,
          width: d.size, height: d.size,
          borderRadius: d.type === 0 ? "50%" : d.type === 1 ? "30%" : "3px",
          background: d.type === 2
            ? "rgba(255,215,0,0.2)"
            : d.type === 3
              ? "rgba(255,107,138,0.15)"
              : "rgba(100,180,220,0.2)",
          animation: `float ${3 + d.delay}s ease-in-out infinite`,
          animationDelay: `${d.delay}s`,
        }} />
      ))}
    </>
  );
};
