const NODES = [
  { id: "cron", label: "CircleCI cron", sub: "Scheduled trigger" },
  { id: "detect", label: "Ticket detection", sub: "Scan the open queue" },
  { id: "context", label: "Codebase analysis", sub: "Repo and dependency context" },
  { id: "claude", label: "Claude API", sub: "Fix generation" },
  { id: "pr", label: "Fix pull request", sub: "Patch and ticket link" },
  { id: "review", label: "Human review", sub: "Engineer approves, merges" },
];

const NODE_W = 160;
const NODE_H = 64;

function Diagram({ vertical }: { vertical: boolean }) {
  const gap = vertical ? 36 : 34;
  const positions = NODES.map((_, i) =>
    vertical ? { x: 1, y: 1 + i * (NODE_H + gap) } : { x: 1 + i * (NODE_W + gap), y: 1 }
  );
  const width = vertical ? NODE_W + 2 : NODES.length * (NODE_W + gap) - gap + 2;
  const height = vertical ? NODES.length * (NODE_H + gap) - gap + 2 : NODE_H + 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={vertical ? "mx-auto w-full max-w-[260px]" : "w-full"}
      role="img"
      aria-label="Pipeline: CircleCI cron, then ticket detection, then codebase analysis, then Claude API fix generation, then a fix pull request, then human review"
    >
      {NODES.slice(0, -1).map((node, i) => {
        const from = positions[i];
        const to = positions[i + 1];
        const line = vertical
          ? `M ${from.x + NODE_W / 2} ${from.y + NODE_H} L ${to.x + NODE_W / 2} ${to.y - 4}`
          : `M ${from.x + NODE_W} ${from.y + NODE_H / 2} L ${to.x - 4} ${to.y + NODE_H / 2}`;
        const head = vertical
          ? `M ${to.x + NODE_W / 2 - 5} ${to.y - 9} L ${to.x + NODE_W / 2} ${to.y - 3} L ${to.x + NODE_W / 2 + 5} ${to.y - 9}`
          : `M ${to.x - 9} ${to.y + NODE_H / 2 - 5} L ${to.x - 3} ${to.y + NODE_H / 2} L ${to.x - 9} ${to.y + NODE_H / 2 + 5}`;
        return (
          <g key={node.id} className="stroke-muted" strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d={line} />
            <path d={head} />
          </g>
        );
      })}
      {NODES.map((node, i) => {
        const pos = positions[i];
        const isAccent = node.id === "claude";
        return (
          <g key={node.id}>
            <rect
              x={pos.x}
              y={pos.y}
              width={NODE_W}
              height={NODE_H}
              rx="8"
              strokeWidth={isAccent ? 1.5 : 1}
              className={isAccent ? "fill-accent/10 stroke-accent" : "fill-surface stroke-line"}
            />
            <text
              x={pos.x + NODE_W / 2}
              y={pos.y + 28}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              className="fill-ink font-sans"
            >
              {node.label}
            </text>
            <text
              x={pos.x + NODE_W / 2}
              y={pos.y + 46}
              textAnchor="middle"
              fontSize="10.5"
              className="fill-muted font-sans"
            >
              {node.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ArchitectureDiagram() {
  return (
    <div className="rounded-xl border border-line bg-page p-5 sm:p-8">
      <div className="hidden lg:block">
        <Diagram vertical={false} />
      </div>
      <div className="lg:hidden">
        <Diagram vertical={true} />
      </div>
    </div>
  );
}
