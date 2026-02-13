
import { SamplingData, Period } from './types';

export const DATASET: SamplingData[] = [
  {
    id: '1',
    name: 'HV-207-AI Muestreo normal',
    method: 'Normal',
    sensor: 'HV-207-AI',
    metrics: {
      alerta: { '2024': 5, '2025': 3, '2025(Dic)': 0, '2026(Ene-Feb)': 1 },
      accion: { '2024': 4, '2025': 5, '2025(Dic)': 0, '2026(Ene-Feb)': 1 },
      rfe: { '2024': 1, '2025': 0, '2025(Dic)': 2, '2026(Ene-Feb)': 1 }
    }
  },
  {
    id: '2',
    name: 'HV-207-AI Muestreo Válvula',
    method: 'Válvula',
    sensor: 'HV-207-AI',
    metrics: {
      alerta: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      rfe: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  },
  {
    id: '3',
    name: 'HV-207-DI Muestreo normal',
    method: 'Normal',
    sensor: 'HV-207-DI',
    metrics: {
      alerta: { '2024': 10, '2025': 1, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 13, '2025': 2, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      rfe: { '2024': 9, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  },
  {
    id: '4',
    name: 'HV-207-DI Muestreo Válvula',
    method: 'Válvula',
    sensor: 'HV-207-DI',
    metrics: {
      alerta: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      rfe: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  },
  {
    id: '5',
    name: 'HV-208-AI Muestreo normal',
    method: 'Normal',
    sensor: 'HV-208-AI',
    metrics: {
      alerta: { '2024': 17, '2025': 3, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 10, '2025': 1, '2025(Dic)': 0, '2026(Ene-Feb)': 1 },
      rfe: { '2024': 1, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  },
  {
    id: '6',
    name: 'HV-208-AI Muestreo Válvula',
    method: 'Válvula',
    sensor: 'HV-208-AI',
    metrics: {
      alerta: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      rfe: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  },
  {
    id: '7',
    name: 'HV-208-DI Muestreo normal',
    method: 'Normal',
    sensor: 'HV-208-DI',
    metrics: {
      alerta: { '2024': 6, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 6, '2025': 1, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      rfe: { '2024': 4, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  },
  {
    id: '8',
    name: 'HV-208-DI Muestreo Válvula',
    method: 'Válvula',
    sensor: 'HV-208-DI',
    metrics: {
      alerta: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      accion: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 },
      rfe: { '2024': 0, '2025': 0, '2025(Dic)': 0, '2026(Ene-Feb)': 0 }
    }
  }
];

// Corrected: Import Period from types.ts to use here
export const PERIODS: Period[] = ['2024', '2025', '2025(Dic)', '2026(Ene-Feb)'];
