/**
 * AxonMark — The exact red liquid blob mark from the AXON logo.
 * Shape: a "7"-like fluid form with a small circular head on the upper-left,
 * a curved neck, and a large rounded body at the bottom.
 */
export function AxonMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Main deep-red gradient for the body */}
        <radialGradient id="axonBodyGrad" cx="45%" cy="35%" r="60%" gradientUnits="objectBoundingBox">
          <stop offset="0%"  stopColor="#9b0c0c" />
          <stop offset="40%" stopColor="#7a0a0a" />
          <stop offset="100%" stopColor="#3d0404" />
        </radialGradient>

        {/* Glossy top-left shine on the small dot */}
        <radialGradient id="axonDotShine" cx="35%" cy="30%" r="55%" gradientUnits="objectBoundingBox">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.45)" />
          <stop offset="60%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>

        {/* Glossy shine on the main body */}
        <radialGradient id="axonBodyShine" cx="38%" cy="28%" r="50%" gradientUnits="objectBoundingBox">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.30)" />
          <stop offset="70%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>

      {/*
        The full shape in one path:
        - Starts at the small dot (upper-left circle)
        - Flows through a curved neck rightward and downward
        - Ends in a large rounded teardrop body at the bottom-right
        
        Traced to match the "7-like liquid blob" from the AXON logo image.
      */}
      <path
        d="
          M 22 26
          C 22 16, 36 16, 36 26
          C 36 33, 30 37, 34 43
          C 40 52, 62 52, 68 65
          C 76 82, 68 105, 52 110
          C 36 115, 20 103, 18 88
          C 15 72, 26 58, 38 52
          C 42 49, 42 44, 38 40
          C 33 35, 22 36, 22 26
          Z
        "
        fill="url(#axonBodyGrad)"
      />

      {/* Shine layer on the small dot (upper-left bubble) */}
      <ellipse
        cx="27"
        cy="22"
        rx="5.5"
        ry="5"
        fill="url(#axonDotShine)"
        transform="rotate(-15 27 22)"
      />

      {/* Shine layer on the main lower body */}
      <ellipse
        cx="36"
        cy="75"
        rx="10"
        ry="15"
        fill="url(#axonBodyShine)"
        transform="rotate(-10 36 75)"
      />
    </svg>
  );
}
