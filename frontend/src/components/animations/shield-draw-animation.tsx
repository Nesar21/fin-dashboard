"use client";

export function ShieldDrawAnimation() {
  return (
    <div className="flex items-center justify-center">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
        {/* Shield outline — drawn with stroke animation */}
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="#4d7c3e"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(77, 124, 62, 0.04)"
          style={{
            strokeDasharray: 200,
            strokeDashoffset: 200,
            animation: "shield-draw 0.7s ease forwards",
          }}
        />
        {/* Checkmark — pops in after shield completes */}
        <path
          d="M9 12l2 2 4-4"
          stroke="#4d7c3e"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transformOrigin: "center",
            animation: "check-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            animationDelay: "0.6s",
            opacity: 0,
            transform: "scale(0)",
          }}
        />
      </svg>
    </div>
  );
}
