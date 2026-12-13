import { cn } from "@/lib/cn";

type SlabKind = "hero" | "screens" | "stack" | "shield" | "layers" | "flow" | "menu";

const fills = {
  pine: "var(--pine-900)",
  sand: "var(--sand-100)",
  sage: "var(--sage-100)",
  lime: "var(--lime-soft)",
  ink: "var(--ink-950)",
  cream: "var(--cream-50)",
};

export function SlabArt({
  kind = "hero",
  className,
  parallax = false,
  fit = "center",
}: {
  kind?: SlabKind;
  className?: string;
  parallax?: boolean;
  fit?: "center" | "start";
}) {
  return (
    <div className={cn("slab-art", parallax && "slab-art--parallax", className)} aria-hidden="true">
      <svg
        viewBox="0 0 640 640"
        className="h-full w-full"
        preserveAspectRatio={fit === "start" ? "xMinYMid meet" : "xMidYMid meet"}
        role="presentation"
      >
        {kind === "hero" ? <HeroSlabs /> : null}
        {kind === "screens" ? <Screens /> : null}
        {kind === "stack" ? <Stack /> : null}
        {kind === "shield" ? <Shield /> : null}
        {kind === "layers" ? <Layers /> : null}
        {kind === "flow" ? <Flow /> : null}
        {kind === "menu" ? (
          <g transform={fit === "start" ? "translate(-40 0)" : undefined}>
            <MenuSlabs />
          </g>
        ) : null}
      </svg>
    </div>
  );
}

function Slab({
  x,
  y,
  w,
  h,
  fill,
  delay = 0,
  className,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  delay?: number;
  className?: string;
}) {
  return (
    <rect
      className={cn("slab", className)}
      x={x}
      y={y}
      width={w}
      height={h}
      rx="18"
      fill={fill}
      style={{ ["--d" as string]: `${delay}ms` }}
    />
  );
}

function HeroSlabs() {
  return (
    <g>
      <Slab className="slab-hero" x={72} y={86} w={500} h={72} fill={fills.sand} delay={40} />
      <Slab className="slab-hero" x={48} y={178} w={544} h={78} fill={fills.sage} delay={120} />
      <Slab className="slab-hero" x={24} y={276} w={592} h={86} fill={fills.pine} delay={200} />
      <Slab className="slab-hero" x={56} y={382} w={528} h={80} fill={fills.lime} delay={280} />
      <Slab className="slab-hero" x={88} y={482} w={464} h={70} fill={fills.sand} delay={360} />
      <Slab className="slab-hero" x={128} y={568} w={384} h={42} fill={fills.ink} delay={440} />
    </g>
  );
}

function Screens() {
  return (
    <g>
      <Slab x={70} y={70} w={500} h={88} fill={fills.pine} />
      <Slab x={90} y={176} w={460} h={88} fill={fills.sand} />
      <Slab x={110} y={282} w={420} h={88} fill={fills.sage} />
      <Slab x={130} y={388} w={380} h={88} fill={fills.lime} />
      <Slab x={150} y={494} w={340} h={72} fill={fills.ink} />
    </g>
  );
}

function Stack() {
  return (
    <g>
      <Slab x={120} y={60} w={400} h={64} fill={fills.ink} />
      <Slab x={96} y={148} w={448} h={72} fill={fills.pine} />
      <Slab x={72} y={244} w={496} h={80} fill={fills.sand} />
      <Slab x={96} y={348} w={448} h={72} fill={fills.sage} />
      <Slab x={120} y={444} w={400} h={64} fill={fills.lime} />
      <Slab x={160} y={532} w={320} h={48} fill={fills.pine} />
    </g>
  );
}

function Shield() {
  return (
    <g>
      <Slab x={80} y={80} w={480} h={70} fill={fills.sage} />
      <Slab x={110} y={170} w={420} h={78} fill={fills.pine} />
      <Slab x={140} y={268} w={360} h={86} fill={fills.lime} />
      <Slab x={170} y={374} w={300} h={78} fill={fills.sand} />
      <Slab x={200} y={472} w={240} h={70} fill={fills.ink} />
    </g>
  );
}

function Layers() {
  return (
    <g>
      <Slab x={40} y={90} w={560} h={76} fill={fills.ink} />
      <Slab x={64} y={186} w={512} h={76} fill={fills.pine} />
      <Slab x={88} y={282} w={464} h={76} fill={fills.sage} />
      <Slab x={112} y={378} w={416} h={76} fill={fills.sand} />
      <Slab x={136} y={474} w={368} h={76} fill={fills.lime} />
    </g>
  );
}

function Flow() {
  return (
    <g>
      <Slab x={48} y={100} w={240} h={70} fill={fills.lime} />
      <Slab x={312} y={100} w={280} h={70} fill={fills.sand} />
      <Slab x={48} y={196} w={544} h={78} fill={fills.pine} />
      <Slab x={80} y={300} w={200} h={70} fill={fills.sage} />
      <Slab x={304} y={300} w={288} h={70} fill={fills.ink} />
      <Slab x={64} y={396} w={512} h={78} fill={fills.sand} />
      <Slab x={96} y={500} w={448} h={64} fill={fills.lime} />
    </g>
  );
}

function MenuSlabs() {
  return (
    <g>
      <Slab x={40} y={80} w={560} h={78} fill={fills.sand} />
      <Slab x={64} y={186} w={512} h={86} fill={fills.sage} />
      <Slab x={88} y={300} w={464} h={94} fill={fills.lime} />
      <Slab x={112} y={422} w={416} h={78} fill={fills.cream} />
    </g>
  );
}
