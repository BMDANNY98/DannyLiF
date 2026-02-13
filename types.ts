
export type Period = '2024' | '2025' | '2025(Dic)' | '2026(Ene-Feb)';

export interface SamplingData {
  id: string;
  name: string;
  method: 'Normal' | 'Válvula';
  sensor: 'HV-207-AI' | 'HV-207-DI' | 'HV-208-AI' | 'HV-208-DI';
  metrics: {
    alerta: Record<Period, number>;
    accion: Record<Period, number>;
    rfe: Record<Period, number>;
  };
}

export interface ChartDataPoint {
  period: string;
  normal: number;
  valvula: number;
}
