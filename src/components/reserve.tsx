export function Reserve({ days, stock }: { days: number | null; stock: number }) {
  if (stock <= 0) return <p className="font-semibold text-amber-700">Bez zásob · skontrolujte nákupy</p>;
  if (days == null || !Number.isFinite(days)) return null;
  const low = days <= 14;
  return <div className="space-y-2 pt-3">
    <div className="h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
      <div className={low ? "h-full bg-amber-500" : "h-full bg-teal-600"}
        style={{width: Math.min(100, Math.max(0, days / 30 * 100)) + "%"}} />
    </div>
    <p className={low ? "text-sm font-semibold text-amber-700" : "text-sm text-slate-500"}>
      {low ? "Zásoby na 14 dní alebo menej · naplánujte nákup" :
        days >= 30 ? "Zásoby pokrývajú ďalších 30 dní" : "Zásoby na menej ako 30 dní"}
    </p>
  </div>
}
