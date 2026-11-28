import { useCallback, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import {
  setSelectedRoad,
  setSelectedSensor,
  setPeriod,
  setGranularity,
} from './store/uiSlice';
import { useGetSensorsQuery, useGetAnomaliesQuery } from './store/api';
import Chart from './Chart';
import Comparison from './Comparison';
import MapSection from './MapSection';
import SidePanel from './SidePanel';
import Toolbar from './Toolbar';
import { useUrlState } from './urlState';
import type { Period, Road } from './types';

export default function App() {
  const dispatch = useAppDispatch();
  const ui = useAppSelector((state) => state.ui);
  const [urlState, patchUrl] = useUrlState();

  const { data: sensors, isLoading: sensorsLoading } = useGetSensorsQuery(
    ui.selectedRoad
  );

  const { data: anomalies, isLoading: anomaliesLoading } =
    useGetAnomaliesQuery({
      road: ui.selectedRoad,
      from: ui.periodFrom,
      to: ui.periodTo,
    });

  const roads: Road[] = useMemo(
    () => [
      { code: 'a133', name: 'А-133', sensors: sensors?.length ?? 0 },
      { code: 'a134', name: 'А-134', sensors: 0 },
      { code: 'r22', name: 'Р-22', sensors: 0 },
      { code: 'r298', name: 'Р-298', sensors: 0 },
    ],
    [sensors]
  );

  const period: Period = { from: ui.periodFrom, to: ui.periodTo };

  const handleSelectRoad = useCallback(
    (code: string) => {
      dispatch(setSelectedRoad(code));
      patchUrl({ road: code, sensor: null });
    },
    [dispatch, patchUrl]
  );

  const handleSelectSensor = useCallback(
    (sensorId: string | null) => {
      dispatch(setSelectedSensor(sensorId));
      patchUrl({ sensor: sensorId });
    },
    [dispatch, patchUrl]
  );

  const handleSelectAnomaly = useCallback(
    (id: string) => {
      patchUrl({ anomaly: id });
    },
    [patchUrl]
  );

  const handlePeriodChange = useCallback(
    (from: string, to: string) => {
      dispatch(setPeriod({ from, to }));
      patchUrl({ from, to });
    },
    [dispatch, patchUrl]
  );

  const handleGranularityChange = useCallback(
    (granularity: 'week' | 'day' | 'hour') => {
      dispatch(setGranularity(granularity));
      patchUrl({ granularity });
    },
    [dispatch, patchUrl]
  );

  return (
    <div className="app">
      <Toolbar
        state={urlState}
        roads={roads}
        road={ui.selectedRoad}
        sensor={ui.selectedSensor}
        features={[]}
        typeLabels={{}}
        period={period}
        onPatch={patchUrl}
        onRoadChange={handleSelectRoad}
        onPeriodChange={handlePeriodChange}
        onGranularityChange={handleGranularityChange}
      />
      <div className="app-body">
        <div className="app-main">
          <MapSection
            road={ui.selectedRoad}
            sensors={sensors ?? []}
            anomalies={anomalies ?? []}
            loading={sensorsLoading || anomaliesLoading}
            onSelectSensor={handleSelectSensor}
            onSelectAnomaly={handleSelectAnomaly}
          />
          <Chart
            sensor={ui.selectedSensor}
            from={ui.periodFrom}
            to={ui.periodTo}
            granularity={ui.granularity}
            anomalies={anomalies ?? []}
            onSelectAnomaly={handleSelectAnomaly}
          />
          <Comparison
            road={ui.selectedRoad}
            from={ui.periodFrom}
            to={ui.periodTo}
            onSelectAnomaly={handleSelectAnomaly}
            onSelectRoad={handleSelectRoad}
          />
        </div>
        <SidePanel
          anomalyId={urlState.anomaly}
          anomalies={anomalies ?? []}
          onClose={() => patchUrl({ anomaly: null })}
        />
      </div>
    </div>
  );
}
