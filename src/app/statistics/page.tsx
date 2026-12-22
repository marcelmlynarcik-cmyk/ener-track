import { getYearlyElectricityConsumptionChartData } from '@/app/electricity/actions';
import {
  getYearlyPelletConsumptionChartData,
  getPelletPriceEvolutionChartData,
  getYearlyPelletConsumptionSummaryData,
} from '@/app/pellets/actions';

import View from './view';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [electricityData, pelletData, pelletSummaryData, priceData] = await Promise.all([
    getYearlyElectricityConsumptionChartData(),
    getYearlyPelletConsumptionChartData(),
    getYearlyPelletConsumptionSummaryData(),
    getPelletPriceEvolutionChartData(),
  ]);
  return <View electricityData={electricityData} pelletData={pelletData}
    pelletSummaryData={pelletSummaryData} priceData={priceData} currentYear={new Date().getFullYear()} />;
}
