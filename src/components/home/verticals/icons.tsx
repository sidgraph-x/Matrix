/*
 * The stage drawings along each field's route on the rollout tree: two per field, oldest first,
 * in the same ink as the tree. Each is a 40 × 40 line drawing.
 */

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="block size-full">
    {children}
  </svg>
);
const dot = (cx: number, cy: number, r = 1.8) => <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />;

export const STAGE_ICONS: Record<string, [React.ReactNode, React.ReactNode]> = {
  nuclear: [
    <Svg key="a">
      <ellipse cx="20" cy="20" rx="15" ry="5.5" />
      <ellipse cx="20" cy="20" rx="15" ry="5.5" transform="rotate(60 20 20)" />
      <ellipse cx="20" cy="20" rx="15" ry="5.5" transform="rotate(-60 20 20)" />
      {dot(20, 20, 2.6)}
    </Svg>,
    <Svg key="b">
      <rect x="9" y="7" width="22" height="27" rx="2" />
      <path d="M14 12v17M18 12v17M22 12v17M26 12v17" />
      {dot(14, 12, 1.4)}{dot(18, 12, 1.4)}{dot(22, 12, 1.4)}{dot(26, 12, 1.4)}
    </Svg>,
  ],
  cyber: [
    <Svg key="a">
      <rect x="10" y="18" width="20" height="15" rx="2" />
      <path d="M14 18v-5a6 6 0 0 1 12 0v5M20 25v3.5" />
      {dot(20, 24.5, 1.8)}
    </Svg>,
    <Svg key="b">
      <path d="M20 6l12 4v10c0 7-5 12-12 15C13 32 8 27 8 20V10z" />
      <path d="M14.5 20.5l4 4 7-8" />
    </Svg>,
  ],
  finance: [
    <Svg key="a">
      <rect x="7" y="8" width="26" height="24" rx="1.5" />
      <path d="M7 14h26M7 20h26M7 26h26" />
      {dot(11.5, 14, 2)}{dot(15.5, 14, 2)}{dot(26, 14, 2)}
      {dot(11.5, 20, 2)}{dot(22, 20, 2)}{dot(26, 20, 2)}
      {dot(15.5, 26, 2)}{dot(19.5, 26, 2)}{dot(29, 26, 2)}
    </Svg>,
    <Svg key="b">
      <path d="M8 7v25h25" />
      <path d="M12 32v-7h4v7M18 32v-12h4v12M24 32v-17h4v17" />
      <path d="M11 21l6-5 6-3 8-6" />
      <path d="M27 7h4v4" />
    </Svg>,
  ],
  design: [
    <Svg key="a">
      <path d="M20 9l-8 24M20 9l8 24" />
      <circle cx="20" cy="8" r="2.2" />
      <path d="M10 30q10 6 20 0" strokeDasharray="2 2.4" />
    </Svg>,
    <Svg key="b">
      <path d="M8 31C13 11 27 11 32 31" />
      <path d="M8 31l6-20M32 31l-6-20" strokeWidth={1} />
      <rect x="6.5" y="29.5" width="3" height="3" fill="currentColor" />
      <rect x="30.5" y="29.5" width="3" height="3" fill="currentColor" />
      <circle cx="14" cy="11" r="1.6" />
      <circle cx="26" cy="11" r="1.6" />
    </Svg>,
  ],
  healthcare: [
    <Svg key="a">
      <path d="M11 7h3M26 7h3M12.5 7v9a7.5 7.5 0 0 0 15 0V7" />
      <path d="M20 23.5v4a5 5 0 0 0 10 0v-2" />
      <circle cx="30" cy="22.5" r="3" />
    </Svg>,
    <Svg key="b">
      <path d="M13 6c14 5 14 9 0 14s-14 9 0 14" />
      <path d="M27 6c-14 5-14 9 0 14s14 9 0 14" />
      <path d="M15 9.5h10M17 15h6M15 24.5h10M17 30h6" strokeWidth={1.1} />
    </Svg>,
  ],
  law: [
    <Svg key="a">
      <rect x="11" y="9" width="18" height="22" />
      <path d="M8 9h24M8 31h24" />
      <circle cx="8.5" cy="9" r="2" /><circle cx="31.5" cy="9" r="2" />
      <circle cx="8.5" cy="31" r="2" /><circle cx="31.5" cy="31" r="2" />
      <path d="M14.5 15h11M14.5 19h11M14.5 23h8" strokeWidth={1.1} />
    </Svg>,
    <Svg key="b">
      <rect x="14" y="8" width="16" height="7" rx="1.5" transform="rotate(-35 22 11.5)" />
      <path d="M24 14.5l9 13" strokeWidth={2.2} />
      <rect x="6" y="30" width="16" height="4" rx="1" />
    </Svg>,
  ],
  materials: [
    <Svg key="a">
      <path d="M16 7h8M17 7v9L9 31a2 2 0 0 0 2 3h18a2 2 0 0 0 2-3l-8-15V7" />
      <path d="M12.5 25h15" />
      <circle cx="18" cy="29" r="1.2" /><circle cx="22.5" cy="27.5" r="0.9" />
    </Svg>,
    <Svg key="b">
      <path d="M9 15h16v16H9zM15 9h16v16H15zM9 15l6-6M25 15l6-6M9 31l6-6M25 31l6-6" strokeWidth={1.2} />
      {dot(9, 15)}{dot(25, 15)}{dot(9, 31)}{dot(25, 31)}
      {dot(15, 9)}{dot(31, 9)}{dot(15, 25)}{dot(31, 25)}
    </Svg>,
  ],
  public: [
    <Svg key="a">
      <path d="M7 14L20 7l13 7z" />
      <path d="M8 16.5h24M9 30h22M7 33h26" />
      <path d="M11.5 19v8.5M17 19v8.5M23 19v8.5M28.5 19v8.5" strokeWidth={2.2} />
    </Svg>,
    <Svg key="b">
      <circle cx="20" cy="20" r="13" />
      <ellipse cx="20" cy="20" rx="5.5" ry="13" />
      <path d="M7 20h26M9.5 13.5q10.5 3 21 0M9.5 26.5q10.5-3 21 0" strokeWidth={1.2} />
    </Svg>,
  ],
};
