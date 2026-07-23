type BottleProps = {
  liquid: string;
  height?: number;
};

export function Bottle({ liquid, height = 220 }: BottleProps) {
  return (
    <svg width={height * 0.44} height={height} viewBox="0 0 100 220" fill="none">
      <path
        d="M38 8h24v26c0 4 10 8 10 22v138a10 10 0 0 1-10 10H38a10 10 0 0 1-10-10V56c0-14 10-18 10-22V8Z"
        fill="#ffffff"
        stroke="#dde1d2"
        strokeWidth={2}
      />
      <path
        d="M32 96h36v88a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10V96Z"
        fill={liquid}
        opacity={0.9}
      />
      <path d="M32 96h36" stroke={liquid} strokeWidth={2} opacity={0.6} />
      <rect x="34" y="4" width="32" height="10" rx="3" fill="#4f6b47" />
    </svg>
  );
}
