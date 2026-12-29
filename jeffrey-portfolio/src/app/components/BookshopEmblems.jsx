'use client';

export function OpenBookEmblem({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Left and right open pages */}
      <path
        d="M6 10.5C6 9.67 6.67 9 7.5 9H17.5C19.99 9 22 11.01 22 13.5V34.5C22 32.84 20.66 31.5 19 31.5H7.5C6.67 31.5 6 30.83 6 30V10.5Z"
        stroke="var(--espresso)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M38 10.5C38 9.67 37.33 9 36.5 9H26.5C24.01 9 22 11.01 22 13.5V34.5C22 32.84 23.34 31.5 25 31.5H36.5C37.33 31.5 38 30.83 38 30V10.5Z"
        stroke="var(--espresso)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Ruled text lines */}
      <path
        d="M10 15H17.5M10 19.5H17.5M10 24H15.5"
        stroke="var(--espresso)"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      <path
        d="M26.5 15H34M26.5 19.5H34M26.5 24H32"
        stroke="var(--espresso)"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      {/* Oxblood ribbon bookmark */}
      <path
        d="M29.5 9V21L31.5 19.2L33.5 21V9"
        fill="var(--oxblood)"
        stroke="var(--oxblood)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FolioEmblem({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Back folio */}
      <rect
        x="11"
        y="6.5"
        width="25"
        height="31"
        rx="1.5"
        stroke="var(--espresso)"
        strokeWidth="1.5"
      />
      {/* Spine binding */}
      <path
        d="M15.5 6.5V37.5"
        stroke="var(--espresso)"
        strokeWidth="1.5"
      />
      {/* Spine cord ticks */}
      <path
        d="M8.5 13H11M8.5 22H11M8.5 31H11"
        stroke="var(--oxblood)"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      {/* Title plate on cover */}
      <rect
        x="19.5"
        y="12"
        width="12.5"
        height="7.5"
        stroke="var(--oxblood)"
        strokeWidth="1.35"
      />
      <path
        d="M22 15.75H29.5"
        stroke="var(--espresso)"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      {/* Colophon rule */}
      <path
        d="M20 27.5H31.5M20 31H27.5"
        stroke="var(--espresso)"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CompassEmblem({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer stamp ring */}
      <circle
        cx="22"
        cy="22"
        r="15.5"
        stroke="var(--espresso)"
        strokeWidth="1.5"
      />
      <circle
        cx="22"
        cy="22"
        r="12"
        stroke="var(--espresso)"
        strokeWidth="1"
        strokeDasharray="2 2.5"
      />
      {/* Cardinal ticks */}
      <path
        d="M22 6.5V9.5M22 34.5V37.5M6.5 22H9.5M34.5 22H37.5"
        stroke="var(--espresso)"
        strokeWidth="1.4"
      />
      {/* Compass needle */}
      <path
        d="M22 11.5L25.2 22L22 20.2L18.8 22L22 11.5Z"
        fill="var(--oxblood)"
        stroke="var(--oxblood)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M22 32.5L25.2 22L22 23.8L18.8 22L22 32.5Z"
        stroke="var(--espresso)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WaxSealEmblem({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Envelope / letter card */}
      <rect
        x="6.5"
        y="11"
        width="31"
        height="22"
        rx="1.5"
        stroke="var(--espresso)"
        strokeWidth="1.5"
      />
      <path
        d="M7.5 12L22 22.5L36.5 12"
        stroke="var(--espresso)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Oxblood wax seal centered on flap */}
      <circle
        cx="22"
        cy="23.5"
        r="5.5"
        fill="var(--parchment)"
        stroke="var(--oxblood)"
        strokeWidth="1.6"
      />
      <circle
        cx="22"
        cy="23.5"
        r="2.4"
        fill="var(--oxblood)"
      />
    </svg>
  );
}
