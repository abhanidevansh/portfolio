export default function LayerDivider() {
  return (
    <div className="flex items-center gap-1.5 py-2" aria-hidden="true">
      <span className="h-[3px] w-10 rounded-full bg-teal" />
      <span className="h-[3px] w-6 rounded-full bg-teal/70" />
      <span className="h-[3px] w-3 rounded-full bg-ink/40" />
    </div>
  );
}
