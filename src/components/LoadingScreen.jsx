export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950">
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-300" />
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Loading portfolio</p>
      </div>
    </div>
  );
}
