"use client";

export function ScanningAnimation({ statusText }: { statusText?: string }) {
  return (
    <div className="flex flex-col items-center gap-5 py-6">
      {/* Scanning visual — magnifying glass sweeping over documents */}
      <div className="relative" style={{ width: "120px", height: "70px" }}>
        {/* Three document icons — static base */}
        {[0, 1, 2].map((i) => (
          <svg
            key={i}
            width="28"
            height="34"
            viewBox="0 0 28 34"
            fill="none"
            style={{
              position: "absolute",
              bottom: "0",
              left: `${20 + i * 28}px`,
              opacity: 0.5,
              animation: `doc-magnify 2.4s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            <rect
              x="1" y="1" width="26" height="32" rx="3"
              stroke="var(--color-stone-300)"
              strokeWidth="1.5"
              fill="var(--color-cream)"
            />
            <line x1="7" y1="10" x2="21" y2="10" stroke="var(--color-stone-200)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="7" y1="15" x2="18" y2="15" stroke="var(--color-stone-200)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="7" y1="20" x2="21" y2="20" stroke="var(--color-stone-200)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="7" y1="25" x2="14" y2="25" stroke="var(--color-stone-200)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ))}

        {/* Magnifying glass — the mover */}
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            position: "absolute",
            top: "2px",
            left: "50%",
            marginLeft: "-16px",
            animation: "scan-sweep 2.4s ease-in-out infinite",
            zIndex: 10,
          }}
        >
          <circle
            cx="11" cy="11" r="7"
            stroke="#4d7c3e"
            strokeWidth="2"
            fill="rgba(77, 124, 62, 0.06)"
          />
          <line
            x1="16.5" y1="16.5" x2="21" y2="21"
            stroke="#4d7c3e"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Status text */}
      {statusText && (
        <p
          className="text-sm font-medium text-center"
          style={{ color: "var(--color-stone-600)" }}
        >
          {statusText}
        </p>
      )}
    </div>
  );
}
