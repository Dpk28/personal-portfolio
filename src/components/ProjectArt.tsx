import type { Project } from "@/content/work";

function Wave() {
  return Array.from({ length: 75 }, (_, i) => {
    const t = i / 74;
    return (
      <path key={i} opacity={0.25 + t * 0.7}
        d={`M-15 ${95 + i * 1.1} C105 ${220 - i * 1.9} 160 ${-180 + i * 6} 270 ${90 + i * 1.8}
          S410 ${-20 - i * .2} 578 ${114 + i * .65}`} />
    );
  });
}

function Layers() {
  return (
    <g transform="translate(280 152) scale(1 .52) rotate(45)">
      {[-1, 0, 1].map((layer) => (
        <g key={layer} transform={`translate(${layer * 56} ${layer * 56})`}>
          {Array.from({ length: 24 }, (_, i) => {
            const size = 192 - i * 7.8;
            return <rect key={i} x={-size / 2} y={-size / 2} width={size} height={size}
              rx={Math.min(19, size * .25)} opacity={1 - i / 26} />;
          })}
        </g>
      ))}
    </g>
  );
}

function Orbit() {
  return (
    <g transform="translate(280 150) rotate(-18)">
      {Array.from({ length: 74 }, (_, i) => (
        <ellipse key={i} rx="94" ry="70" transform={`translate(${(i - 37) * 3} 0) rotate(${i * 2.8})`} />
      ))}
    </g>
  );
}

function Helix() {
  return (
    <g transform="translate(280 150) rotate(-18)">
      {Array.from({ length: 86 }, (_, i) => {
        const x = (i - 43) * 7;
        const t = x / 48;
        const y = Math.sin(t) * 76;
        const curve = 56 * Math.cos(t);
        return <path key={i} d={`M${x} ${y} q${curve} ${-y} 0 ${-2 * y}`}
          strokeWidth="1.3" opacity={.65 + .35 * Math.cos(t)} />;
      })}
    </g>
  );
}

const illustrations = { wave: Wave, layers: Layers, orbit: Orbit, helix: Helix };

export function ProjectArt({ art }: Pick<Project, "art">) {
  const Illustration = illustrations[art];
  return (
    <div className={`project-art ${art}`} aria-hidden="true">
      <svg viewBox="0 0 560 300" stroke="currentColor" strokeWidth=".95" fill="none">
        <Illustration />
      </svg>
    </div>
  );
}
