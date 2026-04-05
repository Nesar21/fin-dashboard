"use client";

export function NotFoundAnimation() {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Animated 404 — the "0" is a magnifying glass that searches */}
      <div
        className="flex items-center select-none"
        style={{ fontFamily: "var(--font-serif)", letterSpacing: "-0.05em" }}
      >
        <span
          style={{
            fontSize: "6rem",
            fontWeight: 700,
            color: "var(--color-stone-300)",
            lineHeight: 1,
          }}
        >
          4
        </span>

        {/* The searching "0" — magnifying glass */}
        <div
          style={{
            display: "inline-flex",
            animation: "search-tilt 2.5s ease-in-out infinite",
            transformOrigin: "center center",
          }}
        >
          <svg
            width="80"
            height="100"
            viewBox="0 0 80 100"
            fill="none"
            style={{ marginTop: "-8px" }}
          >
            {/* Lens circle (the "0") */}
            <circle
              cx="40" cy="38" r="28"
              stroke="var(--color-stone-300)"
              strokeWidth="5"
              fill="none"
            />
            {/* Handle */}
            <line
              x1="58" y1="58" x2="72" y2="88"
              stroke="var(--color-stone-300)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Glare on lens */}
            <path
              d="M28 26 Q32 18 40 22"
              stroke="var(--color-stone-200)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        <span
          style={{
            fontSize: "6rem",
            fontWeight: 700,
            color: "var(--color-stone-300)",
            lineHeight: 1,
          }}
        >
          4
        </span>
      </div>

      <p
        className="text-sm font-medium"
        style={{ color: "var(--color-stone-500)" }}
      >
        We searched everywhere, but this page doesn&apos;t exist.
      </p>
    </div>
  );
}
