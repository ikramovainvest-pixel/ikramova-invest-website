import { FreightEstimate, OriginHub, ShippingMode } from '../types';
import { TRANSIT_TIMES } from '../data/translations';

export interface FreightSpecInput {
  origin: OriginHub;
  mode: ShippingMode;
  volumeCbm: number;
  weightKg: number;
  goodsType: string;
  includeInspection: boolean;
}

export function calculateFreightSpecs(input: FreightSpecInput): FreightEstimate {
  const transit = TRANSIT_TIMES[input.origin] ?? TRANSIT_TIMES.china;
  const volumeCbm = Math.max(0.25, Math.min(200, Number.isFinite(input.volumeCbm) ? input.volumeCbm : 1));
  const weightKg = Math.max(1, Math.min(100000, Number.isFinite(input.weightKg) ? input.weightKg : 100));

  let billableUnits = 1;
  let billableUnitLabel = 'CBM';
  let chargeableWeightKg: number | null = null;
  let transitRange = transit.seaTransit;

  if (input.mode === 'sea_lcl') {
    const metricTons = Number((weightKg / 1000).toFixed(2));
    billableUnits = Number(Math.max(volumeCbm, metricTons).toFixed(2));
    billableUnitLabel = 'CBM / RT';
    transitRange = transit.seaTransit;
  } else if (input.mode === 'container_20') {
    billableUnits = 1;
    billableUnitLabel = '20ft FCL';
    transitRange = transit.seaTransit;
  } else if (input.mode === 'container_40hc') {
    billableUnits = 1;
    billableUnitLabel = '40ft HC FCL';
    transitRange = transit.seaTransit;
  } else {
    const volumetricKg = Math.ceil(volumeCbm * 167);
    chargeableWeightKg = Math.max(Math.ceil(weightKg), volumetricKg);
    billableUnits = chargeableWeightKg;
    billableUnitLabel = 'KG (Chargeable)';
    transitRange = transit.airTransit;
  }

  return {
    origin: input.origin,
    mode: input.mode,
    billableUnitLabel,
    billableUnits,
    chargeableWeightKg,
    transitDaysMin: transitRange[0],
    transitDaysMax: transitRange[1],
    includeInspection: input.includeInspection,
    includesCustomsClearance: true,
    pricingMode: 'private_quote',
  };
}
