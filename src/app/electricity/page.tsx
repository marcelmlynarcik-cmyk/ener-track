import { 
  getElectricityMeters, 
  getActiveMeterSummary, 
  getProcessedElectricityReadings 
} from './actions';

import View from './view';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [activeSummary, readings] = await Promise.all([
    getElectricityMeters().then(([meter]) => meter ? getActiveMeterSummary(meter.id) : null),
    getProcessedElectricityReadings(),
  ]);
  return <View activeSummary={activeSummary} readings={readings} year={new Date().getFullYear()} />;
}
