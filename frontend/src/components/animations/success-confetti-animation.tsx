"use client";

const CONFETTI_COLORS = ["#4d7c3e", "#8b5cf6", "#d97706", "#2563eb", "#ea580c", "#dc2626"];

export function SuccessConfettiAnimation() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: "80px", height: "80px" }}>
      {/* Confetti lines — shoot outward once */}
      {CONFETTI_COLORS.map((color, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: "4px",
            height: "14px",
            borderRadius: "2px",
            background: color,
            animation: `confetti-shoot-${(i % 6) + 1} 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
            animationDelay: "0.3s",
            opacity: 0,
          }}
        />
      ))}

      {/* Central circle with checkmark — pops in */}
      <div
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          background: "rgba(77, 124, 62, 0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "confetti-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
          animationIterationCount: 1,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="#4d7c3e"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
