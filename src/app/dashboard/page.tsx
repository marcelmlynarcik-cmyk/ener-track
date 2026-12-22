import { Reserve } from "@/components/reserve";
import { AddPelletConsumptionForm } from "@/app/pellets/_components/add-pellet-consumption-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Plus, Package, Zap } from "lucide-react"; // Updated icons
import { addDays, format } from "date-fns";
import { sk } from "date-fns/locale";
// Removed KpiCard import as it will be refactored or used differently

import {
  getElectricityMeters,
  getLatestReadingForMeter,
  getDashboardConsumptionData,
} from "@/app/electricity/actions";
import { getPelletOverviewData } from "@/app/pellets/actions";
import {
  formatAverageDailyConsumption,
  formatEstimatedPelletDuration,
  getEstimatedPelletDurationColor,
} from "@/lib/pellet-duration";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [[lastReading, dashboardData], {
    currentStock, estimatedPelletDuration, averageDailyConsumption, lastConsumption
  }] = await Promise.all([
    getElectricityMeters().then(([meter]) => Promise.all([
      meter ? getLatestReadingForMeter(meter.id) : null,
      meter ? getDashboardConsumptionData(meter.id) : null,
    ] as const)),
    getPelletOverviewData(),
  ]);

  const lastUpdateDate = lastConsumption 
    ? format(new Date(lastConsumption.consumption_date), "dd. MM. yyyy", { locale: sk })
    : "Bez záznamu";

  const estimatedDepletionDate = estimatedPelletDuration === null
    ? null
    : format(
        addDays(new Date(), Math.max(0, Math.ceil(estimatedPelletDuration))),
        "dd. MM. yyyy",
        { locale: sk }
      );

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-semibold">Prehľad domácnosti</h1>
          <p className="text-muted-foreground text-slate-500">Spotreba elektriny a zásoby peliet</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="bg-slate-900 text-white">
            <Link href="/electricity/add-reading"><Plus />Nový odpočet</Link>
          </Button>
          <AddPelletConsumptionForm trigger={
            <Button variant="outline"><Plus />Spotreba peliet</Button>
          } />
        </div>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1 – ELEKTRINA (Combined card) */}
        <Card className="p-6 energy-power shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between p-0 space-y-0 pb-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Zap className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-sm uppercase tracking-wide text-slate-500">ELEKTRINA</p>
            </div>
          </CardHeader>
          <CardContent className="p-0 space-y-2">
            <div>
              <p className="text-sm uppercase tracking-wide text-slate-500">Posledný odpočet</p>
              <p className="text-4xl font-bold tracking-tight mt-1">
                {lastReading ? lastReading.value.toString() : "—"} kWh
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {lastReading ? `Dátum: ${format(new Date(lastReading.reading_date), "dd. MM. yyyy", { locale: sk })}` : "Zatiaľ neboli zaznamenané žiadne odpočty."}
              </p>
            </div>
            <div className="border-t my-4"></div>
            <div>
              <p className="text-sm uppercase tracking-wide text-slate-500">Spotreba medzi odpočtami</p>
              <p className="text-4xl font-bold tracking-tight mt-1">
                {dashboardData && dashboardData.status === "success" ? dashboardData.consumption!.toFixed(0) : "—"} kWh
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {dashboardData && dashboardData.status === "success" ?
                  `${format(new Date(dashboardData.periodStart!), "dd. MM. yyyy", { locale: sk })} – ${format(new Date(dashboardData.periodEnd!), "dd. MM. yyyy", { locale: sk })}`
                  : "Nedostatok dát."}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* CARD 2 – PELLETY (Combined card: Zásoby + Odhad výdrže) */}
        <Card className="p-6 energy-fuel shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between p-0 space-y-0 pb-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Package className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-sm uppercase tracking-wide text-slate-500">PELETY</p>
            </div>
          </CardHeader>
          <CardContent className="p-0 space-y-2">
            {/* Stock Section */}
            <div>
              <p className="text-sm uppercase tracking-wide text-slate-500">Aktuálny stav zásob</p>
              <p className="text-4xl font-bold tracking-tight mt-1">
                {currentStock.toFixed(0)} kg
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Posledná spotreba: {lastUpdateDate}
              </p>
            </div>
            <div className="border-t my-4"></div> {/* Divider */}
            {/* Estimated Duration Section */}
            <div>
              <p className="text-sm uppercase tracking-wide text-slate-500">Odhad výdrže</p>
              <p className={`text-4xl font-bold tracking-tight mt-1 ${getEstimatedPelletDurationColor(estimatedPelletDuration)}`}>
                {formatEstimatedPelletDuration(estimatedPelletDuration)}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {estimatedDepletionDate
                  ? `Pri aktuálnom tempe spotreby do: ${estimatedDepletionDate}`
                  : "Pri aktuálnom tempe spotreby"}
              </p>
            </div>
            <Reserve days={estimatedPelletDuration} stock={currentStock} />
            <p className="text-xs text-slate-500 mt-4">
              Priemerná denná spotreba: {formatAverageDailyConsumption(averageDailyConsumption)}
            </p>
          </CardContent>
        </Card>
      </div>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Porovnanie elektriny</h2>
        <p className="mt-2 text-sm">{dashboardData?.comparison?.text ?? "Na medziročné porovnanie zatiaľ chýbajú odpočty."}</p>
        <Link className="mt-3 inline-flex min-h-11 items-center font-semibold text-teal-700" href="/statistics">Otvoriť štatistiky →</Link>
      </section>
    </div>
  );
}
