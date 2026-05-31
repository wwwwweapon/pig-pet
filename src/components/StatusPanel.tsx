import React from "react";
import { PetStats, PetStage } from "../types";
import { COLORS } from "../config";

interface Props {
  stats: PetStats;
  stage: PetStage;
  playTime: number;
  isSick: boolean;
  eventMessage: string | null;
  onDismissMessage: () => void;
}

const barWidth = 140;

export const StatusPanel: React.FC<Props> = ({
  stats, stage, playTime, isSick, eventMessage, onDismissMessage,
}) => {
  const mins = Math.floor(playTime / 60);
  const hrs = Math.floor(mins / 60);
  const timeStr = hrs > 0 ? `${hrs}h ${mins % 60}m` : `${mins}m`;

  return (
    <div style={{
      background: COLORS.screen, borderRadius: "16px",
      padding: "12px 16px", fontSize: "13px",
      border: `2px solid ${COLORS.accent}`,
      boxShadow: "inset 0 0 12px rgba(0,0,0,0.04)",
    }}>
      {/* 头部 */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: "10px",
      }}>
        <span style={{ fontWeight: 700, color: COLORS.text, fontSize: "15px" }}>
          {stage === "baby" ? "🍼 幼年" : "🌸 成年"} 小猪
          {isSick && <span style={{ color: "#E57373" }}>  🤒</span>}
        </span>
        <span style={{ color: COLORS.textLight, fontSize: "12px" }}>⏱ {timeStr}</span>
      </div>

      {/* 属性条 */}
      <StatBar label="🍎" value={stats.hunger} color={COLORS.barHunger} />
      <StatBar label="🛁" value={stats.hygiene} color={COLORS.barHygiene} />
      <StatBar label="💖" value={stats.mood} color={COLORS.barMood} />
      <StatBar label="⚡" value={stats.energy} color={COLORS.barEnergy} />

      {/* 事件消息 */}
      {eventMessage && (
        <div onClick={onDismissMessage} style={{
          marginTop: "10px", padding: "7px 12px",
          background: "rgba(255,255,255,0.8)", borderRadius: "10px",
          textAlign: "center", cursor: "pointer",
          animation: "fadeIn 0.3s ease",
          color: COLORS.text, fontWeight: 600, fontSize: "14px",
          border: `1px dashed ${COLORS.accent}`,
        }}>
          {eventMessage}
        </div>
      )}
    </div>
  );
};

const StatBar: React.FC<{ label: string; value: number; color: string }> = ({
  label, value, color,
}) => (
  <div style={{
    display: "flex", alignItems: "center", gap: "6px",
    marginBottom: "5px",
  }}>
    <span style={{ width: "26px", textAlign: "center", fontSize: "14px" }}>{label}</span>
    <div style={{
      flex: 1, height: "12px", background: COLORS.barBg,
      borderRadius: "6px", overflow: "hidden",
      border: "1px solid #D8E0E8",
    }}>
      <div style={{
        width: `${value}%`, height: "100%",
        background: color, borderRadius: "6px",
        transition: "width 0.5s ease",
        boxShadow: `0 0 4px ${color}66`,
      }} />
    </div>
    <span style={{
      width: "28px", textAlign: "right", fontWeight: 600,
      color: value < 20 ? "#E57373" : value < 40 ? "#FF9800" : COLORS.text,
      fontSize: "12px",
    }}>
      {value}
    </span>
  </div>
);
