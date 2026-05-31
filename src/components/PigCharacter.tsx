import React from "react";
import { PetState } from "../types";
import { COLORS } from "../config";

interface Props {
  state: PetState;
}

export const PigCharacter: React.FC<Props> = ({ state }) => {
  const { mood, stage, isSick } = state;
  const scale = stage === "baby" ? 0.75 : 1;
  const Pig = stage === "baby" ? BabyPig : AdultPig;

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      height: "100%", transform: `scale(${scale})`,
      transition: "transform 0.5s ease",
    }}>
      <Pig mood={mood} isSick={isSick} />
    </div>
  );
};

// ──── 幼年小猪 ────
const BabyPig: React.FC<{ mood: string; isSick: boolean }> = ({ mood, isSick }) => {
  const eyeStyle = getEyeStyle(mood, isSick);

  return (
    <svg width="160" height="150" viewBox="0 0 160 150">
      {/* 身体 */}
      <ellipse cx="80" cy="100" rx="52" ry="38" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      {/* 头 */}
      <circle cx="80" cy="55" r="42" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      {/* 耳朵 */}
      <ellipse cx="42" cy="25" rx="14" ry="10" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" transform="rotate(-20 42 25)" />
      <ellipse cx="42" cy="25" rx="8" ry="5" fill={COLORS.pigSnout} transform="rotate(-20 42 25)" />
      <ellipse cx="118" cy="25" rx="14" ry="10" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" transform="rotate(20 118 25)" />
      <ellipse cx="118" cy="25" rx="8" ry="5" fill={COLORS.pigSnout} transform="rotate(20 118 25)" />
      {/* 眼睛 */}
      {eyeStyle === "happy" ? (
        <>
          <path d="M58 52 Q62 44 66 52" fill="none" stroke={COLORS.pigEye} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M94 52 Q98 44 102 52" fill="none" stroke={COLORS.pigEye} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : eyeStyle === "tired" ? (
        <>
          <ellipse cx="62" cy="54" rx="4" ry="2" fill={COLORS.pigEye} />
          <ellipse cx="98" cy="54" rx="4" ry="2" fill={COLORS.pigEye} />
        </>
      ) : (
        <>
          <circle cx="62" cy="54" r="5" fill={COLORS.pigEye} />
          <circle cx="63" cy="52" r="1.5" fill="white" />
          <circle cx="98" cy="54" r="5" fill={COLORS.pigEye} />
          <circle cx="99" cy="52" r="1.5" fill="white" />
        </>
      )}
      {/* 鼻子 */}
      <ellipse cx="80" cy="68" rx="12" ry="8" fill={COLORS.pigSnout} stroke={COLORS.pigDark} strokeWidth="1.5" />
      <circle cx="76" cy="67" r="2" fill={COLORS.pigDark} />
      <circle cx="84" cy="67" r="2" fill={COLORS.pigDark} />
      {/* 嘴巴 */}
      <path d="M74 74 Q80 80 86 74" fill="none" stroke={COLORS.pigEye} strokeWidth="2" strokeLinecap="round" />
      {/* 腮红 */}
      <ellipse cx="52" cy="64" rx="8" ry="5" fill="#FFB8B8" opacity="0.6" />
      <ellipse cx="108" cy="64" rx="8" ry="5" fill="#FFB8B8" opacity="0.6" />
      {/* 腿 */}
      <ellipse cx="50" cy="125" rx="12" ry="8" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="1.5" />
      <ellipse cx="78" cy="128" rx="10" ry="7" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="1.5" />
      <ellipse cx="108" cy="125" rx="12" ry="8" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="1.5" />
      {/* 卷尾 */}
      <path d="M132 100 Q145 88 138 78" fill="none" stroke={COLORS.pigDark} strokeWidth="2.5" strokeLinecap="round" />
      {/* 状态标记 */}
      {mood === "hungry" && <HungryIcon />}
      {mood === "dirty" && <DirtyIcon />}
      {isSick && <SickIcon />}
      {mood === "surprise" && <SurpriseIcon />}
    </svg>
  );
};

// ──── 成年小猪 ────
const AdultPig: React.FC<{ mood: string; isSick: boolean }> = ({ mood, isSick }) => {
  const eyeStyle = getEyeStyle(mood, isSick);

  return (
    <svg width="200" height="180" viewBox="0 0 200 180">
      {/* 身体 */}
      <ellipse cx="100" cy="120" rx="65" ry="45" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      {/* 头 */}
      <circle cx="100" cy="65" r="50" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      {/* 耳朵 */}
      <ellipse cx="54" cy="28" rx="18" ry="12" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" transform="rotate(-25 54 28)" />
      <ellipse cx="54" cy="28" rx="10" ry="6" fill={COLORS.pigSnout} transform="rotate(-25 54 28)" />
      <ellipse cx="146" cy="28" rx="18" ry="12" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" transform="rotate(25 146 28)" />
      <ellipse cx="146" cy="28" rx="10" ry="6" fill={COLORS.pigSnout} transform="rotate(25 146 28)" />
      {/* 眼睛 */}
      {eyeStyle === "happy" ? (
        <>
          <path d="M68 60 Q75 48 82 60" fill="none" stroke={COLORS.pigEye} strokeWidth="3" strokeLinecap="round" />
          <path d="M118 60 Q125 48 132 60" fill="none" stroke={COLORS.pigEye} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : eyeStyle === "tired" ? (
        <>
          <line x1="70" y1="62" x2="80" y2="62" stroke={COLORS.pigEye} strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="62" x2="130" y2="62" stroke={COLORS.pigEye} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : eyeStyle === "sad" ? (
        <>
          <circle cx="75" cy="62" r="5" fill={COLORS.pigEye} />
          <circle cx="125" cy="62" r="5" fill={COLORS.pigEye} />
          <circle cx="76" cy="60" r="1.5" fill="white" />
          <circle cx="126" cy="60" r="1.5" fill="white" />
          {/* 泪滴 */}
          <path d="M70 68 Q68 74 70 78" fill="none" stroke="#6BB5FF" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="75" cy="60" r="6" fill={COLORS.pigEye} />
          <circle cx="77" cy="58" r="2" fill="white" />
          <circle cx="125" cy="60" r="6" fill={COLORS.pigEye} />
          <circle cx="127" cy="58" r="2" fill="white" />
        </>
      )}
      {/* 鼻子 */}
      <ellipse cx="100" cy="78" rx="15" ry="10" fill={COLORS.pigSnout} stroke={COLORS.pigDark} strokeWidth="2" />
      <circle cx="94" cy="77" r="2.5" fill={COLORS.pigDark} />
      <circle cx="106" cy="77" r="2.5" fill={COLORS.pigDark} />
      {/* 嘴巴 */}
      {mood === "happy" || mood === "surprise" ? (
        <path d="M88 86 Q100 96 112 86" fill="none" stroke={COLORS.pigEye} strokeWidth="2.5" strokeLinecap="round" />
      ) : mood === "hungry" || isSick ? (
        <path d="M90 88 Q100 82 110 88" fill="none" stroke={COLORS.pigEye} strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M92 86 Q100 92 108 86" fill="none" stroke={COLORS.pigEye} strokeWidth="2" strokeLinecap="round" />
      )}
      {/* 腮红 */}
      <ellipse cx="62" cy="74" rx="10" ry="6" fill="#FFB8B8" opacity="0.5" />
      <ellipse cx="138" cy="74" rx="10" ry="6" fill="#FFB8B8" opacity="0.5" />
      {/* 腿 */}
      <ellipse cx="58" cy="148" rx="15" ry="10" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      <ellipse cx="95" cy="152" rx="13" ry="8" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      <ellipse cx="142" cy="148" rx="15" ry="10" fill={COLORS.pigBody} stroke={COLORS.pigDark} strokeWidth="2" />
      {/* 卷尾 */}
      <path d="M165 115 Q182 100 172 85" fill="none" stroke={COLORS.pigDark} strokeWidth="3" strokeLinecap="round" />
      {/* 花花头饰（成年有） */}
      <circle cx="58" cy="22" r="8" fill="#FFD700" />
      <circle cx="58" cy="22" r="4" fill="#FF9800" />
      {[0, 60, 120, 180, 240, 300].map(a => (
        <ellipse key={a} cx={58 + Math.cos(a*Math.PI/180)*10} cy={22 + Math.sin(a*Math.PI/180)*10}
          rx="3" ry="5" fill="#FFEB3B" transform={`rotate(${a} ${58+Math.cos(a*Math.PI/180)*10} ${22+Math.sin(a*Math.PI/180)*10})`} />
      ))}
      {/* 状态标记 */}
      {mood === "hungry" && <HungryIcon />}
      {mood === "dirty" && <DirtyIcon />}
      {isSick && <SickIcon />}
      {mood === "surprise" && <SurpriseIcon />}
    </svg>
  );
};

// ──── 眼睛样式 ────
function getEyeStyle(mood: string, isSick: boolean): string {
  if (isSick) return "sad";
  if (mood === "hungry" || mood === "dirty") return "sad";
  if (mood === "happy" || mood === "surprise") return "happy";
  if (mood === "tired") return "tired";
  return "normal";
}

// ──── 状态小图标 ────
const HungryIcon = () => (
  <g transform="translate(10, 0)">
    <text x="0" y="18" fontSize="18">🍎</text>
  </g>
);

const DirtyIcon = () => (
  <g transform="translate(150, 10)">
    <text x="0" y="18" fontSize="14">💧</text>
  </g>
);

const SickIcon = () => (
  <g transform="translate(20, -10)">
    <text x="0" y="18" fontSize="16">🤒</text>
  </g>
);

const SurpriseIcon = () => (
  <g transform="translate(0, -20)">
    <text x="60" y="18" fontSize="18">✨</text>
    <text x="120" y="18" fontSize="18">✨</text>
  </g>
);
