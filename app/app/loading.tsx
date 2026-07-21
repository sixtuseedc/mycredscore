export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-4xl px-6 space-y-4">
        <div className="h-8 w-56 bg-zinc-200 rounded animate-pulse" />
        <div className="h-4 w-full bg-zinc-100 rounded animate-pulse" />
        <div className="h-4 w-5/6 bg-zinc-100 rounded animate-pulse" />
        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="h-32 bg-zinc-100 rounded border border-zinc-200 animate-pulse" />
          <div className="h-32 bg-zinc-100 rounded border border-zinc-200 animate-pulse" />
          <div className="h-32 bg-zinc-100 rounded border border-zinc-200 animate-pulse" />
        </div>
      </div>
    </div>
  );
}