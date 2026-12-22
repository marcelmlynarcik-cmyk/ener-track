export default function Loading() {
  return <div role="status" className="mx-auto max-w-6xl space-y-6 p-6 motion-safe:animate-pulse">
    <span className="sr-only">Načítavam údaje…</span>
    <div className="h-10 w-56 rounded-xl bg-slate-200" />
    <div className="grid gap-6 md:grid-cols-2">
      <div className="h-72 rounded-3xl bg-slate-200" />
      <div className="h-72 rounded-3xl bg-slate-200" />
    </div>
  </div>
}
