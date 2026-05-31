import React from "react";
import { COLORS } from "../config";

interface Props {
  onAction: (action: "feed" | "wash" | "play" | "rest" | "medic") => void;
  isSick: boolean;
  onOpenGame: () => void;
  onSave: () => void;
}

const buttons = [
  { key: "feed",  label: "🍎 喂食", desc: "+饥饿值",   color: "#FF9F9F" },
  { key: "wash",  label: "🛁 洗澡", desc: "+清洁值",   color: "#9FD4FF" },
  { key: "play",  label: "⚽ 玩耍", desc: "+心情 -体力", color: "#FFD89F" },
  { key: "rest",  label: "💤 休息", desc: "+体力值",   color: "#9FDF9F" },
] as const;

export const ButtonPanel: React.FC<Props> = ({
  onAction, isSick, onOpenGame, onSave,
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {/* 4个主要按钮 */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "8px",
      }}>
        {buttons.map(b => (
          <button
            key={b.key}
            onClick={() => onAction(b.key)}
            style={{
              padding: "10px 6px", borderRadius: "14px",
              border: `2px solid ${b.color}`,
              background: `${b.color}22`,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.12s ease",
              fontSize: "13px",
              color: COLORS.text,
              fontWeight: 600,
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.background = `${b.color}44`;
              (e.target as HTMLElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.background = `${b.color}22`;
              (e.target as HTMLElement).style.transform = "scale(1)";
            }}
          >
            <div style={{ fontSize: "16px" }}>{b.label}</div>
            <div style={{ fontSize: "10px", color: COLORS.textLight, marginTop: "1px" }}>
              {b.desc}
            </div>
          </button>
        ))}
      </div>

      {/* 底部按钮行 */}
      <div style={{ display: "flex", gap: "8px" }}>
        {/* 生病时显示吃药按钮 */}
        {isSick && (
          <button
            onClick={() => onAction("medic")}
            style={{
              flex: 1, padding: "10px", borderRadius: "14px",
              border: "2px solid #FF6B6B", background: "#FF6B6B22",
              cursor: "pointer", fontSize: "14px", fontWeight: 700,
              color: "#E57373", animation: "pulse 0.8s infinite",
            }}
          >
            💊 吃药
          </button>
        )}
        <button
          onClick={onOpenGame}
          style={{
            flex: 1, padding: "10px", borderRadius: "14px",
            border: `2px solid ${COLORS.accent}`,
            background: `${COLORS.accent}18`,
            cursor: "pointer", fontSize: "14px", fontWeight: 700,
            color: COLORS.accent,
          }}
        >
          🎮 小游戏
        </button>
        <button
          onClick={onSave}
          style={{
            flex: 1, padding: "10px", borderRadius: "14px",
            border: `2px solid ${COLORS.accent}`,
            background: `${COLORS.accent}18`,
            cursor: "pointer", fontSize: "14px", fontWeight: 700,
            color: COLORS.accent,
          }}
        >
          💾 保存
        </button>
      </div>
    </div>
  );
};
