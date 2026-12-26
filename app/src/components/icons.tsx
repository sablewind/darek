const PATHS = {
  home: "M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4",
  heart: "M12 20s-8-4.6-8-10.4C4 6.5 6.2 5 8.3 5c1.6 0 3 .9 3.7 2.2C12.7 5.900 14.100 5 15.700 5 17.800 5 20 6.500 20 9.600 20 15.400 12 20 12 20Z",
  deal: "M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c1-4 4.500-6 8-6s7 2 8 6",
  back: "M15 5l-7 7 7 7",
  pin: "M12 21s7-6.300 7-12a7 7 0 0 0-14 0c0 5.700 7 12 7 12ZM12 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4",
  check: "M5 13l4 4L19 7",
  play: "M8 5v14l11-7z",
  send: "M4 12l16-8-6 16-3-6z",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  sliders: "M4 7h16M7 12h10M10 17h4",
};
export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/** The signature mark: a land-registry sketch with a plot number. */
export function Plot({ no = "214", size = 44 }: { no?: string; size?: number }) {
  return (
    <svg className="plot" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M2 14 17 9M31 4 28 13M41 30l6 2M12 39 9 46M3 27l9-2" stroke="currentColor" strokeWidth="1" opacity=".55" fill="none" />
      <path d="M14 11 36 15 39 33 11 38z" fill="var(--seal)" stroke="var(--ink-fixed)" strokeWidth="1.5" />
      <text x="25" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-fixed)" fontFamily="Readex Pro">
        {no}
      </text>
    </svg>
  );
}
