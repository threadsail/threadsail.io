export default function HeroVisual() {
  return (
    <div className="relative hidden h-full min-h-[200px] w-full max-w-md lg:block" aria-hidden>
      {/* Abstract "platform / services" graphic: connected cards */}
      <div className="absolute right-0 top-1/2 flex -translate-y-1/2 flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="h-14 w-24 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] shadow-sm" />
          <div className="h-2 w-2 rounded-full bg-[var(--accent)]" />
        </div>
        <div className="flex items-center gap-2 pl-6">
          <div className="h-2 w-2 rounded-full bg-[var(--muted)]" />
          <div className="h-14 w-28 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] shadow-sm" />
          <div className="h-2 w-2 rounded-full bg-[var(--accent)]" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-14 w-20 rounded-lg border-2 border-[var(--border)] bg-[var(--background)] shadow-sm" />
          <div className="h-2 w-2 rounded-full bg-[var(--muted)]" />
        </div>
      </div>
    </div>
  );
}
