interface RobotLoaderProps {
  visible: boolean;
  label?: string;
}

export function RobotLoader({ visible, label = 'Loading...' }: RobotLoaderProps) {
  if (!visible) return null;

  return (
    <div className="robot-loader" role="status" aria-live="polite" aria-label={label}>
      <div className="robot-loader__card">
        <div className="robot-loader__bot" aria-hidden="true">
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
            {/* Antenna */}
            <line x1="42" y1="14" x2="42" y2="26" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <circle className="bot-antenna" cx="42" cy="11" r="4.5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />

            {/* Side ears */}
            <rect x="11" y="39" width="7" height="14" rx="3.5" fill="var(--node-amber)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="66" y="39" width="7" height="14" rx="3.5" fill="var(--node-amber)" stroke="var(--ink)" strokeWidth="2" />

            {/* Head body */}
            <rect
              x="18"
              y="26"
              width="48"
              height="38"
              rx="14"
              fill="var(--card)"
              stroke="var(--ink)"
              strokeWidth="2.4"
            />

            {/* Visor screen */}
            <rect x="24" y="33" width="36" height="20" rx="8" fill="#1a1a1a" stroke="var(--ink)" strokeWidth="1.6" />

            {/* Blinking eyes */}
            <ellipse className="bot-eye" cx="34" cy="43" rx="3.4" ry="4" fill="#4ec9b0" />
            <ellipse className="bot-eye" cx="50" cy="43" rx="3.4" ry="4" fill="#4ec9b0" />

            {/* Tiny cheeks */}
            <circle cx="26" cy="57" r="2.6" fill="var(--accent-soft)" />
            <circle cx="58" cy="57" r="2.6" fill="var(--accent-soft)" />

            {/* Cute smile */}
            <path
              d="M36 57.5 Q42 61.5 48 57.5"
              stroke="var(--ink)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Little base feet */}
            <rect x="29" y="65" width="9" height="6" rx="3" fill="var(--node-sage)" stroke="var(--ink)" strokeWidth="2" />
            <rect x="46" y="65" width="9" height="6" rx="3" fill="var(--node-sage)" stroke="var(--ink)" strokeWidth="2" />
          </svg>
        </div>

        <div className="robot-loader__shadow" aria-hidden="true" />
        <p className="robot-loader__text">{label}</p>
        <div className="robot-loader__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
