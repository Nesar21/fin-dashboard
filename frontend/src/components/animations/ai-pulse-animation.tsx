"use client";

export function AiPulseAnimation({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: i % 2 === 0 ? "#4d7c3e" : "#8b5cf6",
              animation: "dot-pulse 1.4s ease-in-out infinite",
              animationDelay: `${i * 0.16}s`,
              boxShadow:
                i % 2 === 0
                  ? "0 0 8px rgba(77, 124, 62, 0.4)"
                  : "0 0 8px rgba(139, 92, 246, 0.4)",
            }}
          />
        ))}
      </div>
      {label && (
        <p
          className="text-xs font-medium"
          style={{ color: "var(--color-stone-500)" }}
        >
          {label}
        </p>
      )}
    </div>
  );
}
