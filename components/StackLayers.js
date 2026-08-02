const LAYERS = [
  { label: "REACT / NEXT.JS", sub: "interface", color: "#2F6F5E", width: 100 },
  { label: "ASP.NET CORE", sub: "api", color: "#3E8873", width: 84 },
  { label: "POSTGRESQL", sub: "data", color: "#16213A", width: 68 },
];

export default function StackLayers({ className = "" }) {
  return (
    <div className={`w-full max-w-md ${className}`} aria-hidden="true">
      {LAYERS.map((layer, i) => (
        <div
          key={layer.label}
          className="rise mb-3"
          style={{ animationDelay: `${0.15 + i * 0.15}s` }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="eyebrow" style={{ color: layer.color }}>
              {layer.label}
            </span>
            <span className="text-xs font-mono text-muted">{layer.sub}</span>
          </div>
          <div className="h-3 rounded-sm bg-line/60 overflow-hidden">
            <div
              className="h-full rounded-sm"
              style={{
                width: `${layer.width}%`,
                backgroundColor: layer.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
