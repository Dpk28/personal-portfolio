const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  diagonal: "M5.5 18.5 18 6M6.5 6H18v11.5",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
  mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 7l9 6 9-6",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z",
  plus: "M4 12h16M12 4v16",
  terminal: "m3 5 7 7-7 7m9-1h9",
  copy: "M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4.5 15A2 2 0 0 1 3 13V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 1.5",
  check: "m4 12 5 5L20 6",
  expand: "M14 4h6v6M20 4l-7 7m-3 9H4v-6m0 6 7-7",
};

export function Icon({ name, size = 20, className }: {
  name: keyof typeof paths;
  size?: number;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
