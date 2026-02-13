
import React, { useState, useMemo, useRef } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  ReferenceArea
} from 'recharts';
import * as htmlToImage from 'html-to-image';
import ExcelJS from 'exceljs';
import { DATASET, PERIODS } from './constants';
import { ChartDataPoint } from './types';

// Icons
const ExcelIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>
);

const ImageIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
);

const InfoIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
);

// Slicer Component (Excel Style)
const Slicer: React.FC<{ title: string; options: string[]; selected: string; onChange: (val: any) => void }> = ({ title, options, selected, onChange }) => (
  <div className="bg-white border border-gray-200 rounded shadow-sm w-full">
    <div className="bg-gray-50 border-b border-gray-200 px-3 py-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-tight">
      {title}
    </div>
    <div className="p-1 flex flex-col gap-0.5">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`slicer-button px-3 py-1.5 text-xs text-left rounded transition-colors ${
            selected === opt 
            ? 'bg-blue-50 text-blue-700 font-semibold active' 
            : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          {opt.toUpperCase()}
        </button>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  const [selectedSensor, setSelectedSensor] = useState<string>('HV-207-AI');
  const [metric, setMetric] = useState<'alerta' | 'accion' | 'rfe'>('alerta');
  const chartRef = useRef<HTMLDivElement>(null);

  const chartData: ChartDataPoint[] = useMemo(() => {
    return PERIODS.map(period => {
      const normal = DATASET.find(d => d.sensor === selectedSensor && d.method === 'Normal')?.metrics[metric][period] || 0;
      const valvula = DATASET.find(d => d.sensor === selectedSensor && d.method === 'Válvula')?.metrics[metric][period] || 0;
      return {
        period,
        normal,
        valvula
      };
    });
  }, [selectedSensor, metric]);

  const exportToExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Datos de Muestreo');

    const data: any[] = [];
    const sensors = ['HV-207-AI', 'HV-207-DI', 'HV-208-AI', 'HV-208-DI'];
    const metrics = ['alerta', 'accion', 'rfe'];

    sensors.forEach(s => {
      metrics.forEach(m => {
        PERIODS.forEach(p => {
          const normal = DATASET.find(d => d.sensor === s && d.method === 'Normal')?.metrics[m as any][p] || 0;
          const valvula = DATASET.find(d => d.sensor === s && d.method === 'Válvula')?.metrics[m as any][p] || 0;
          data.push({
            Sensor: s,
            Metrica: m.toUpperCase(),
            Periodo: p,
            Metodo_Normal: normal,
            Metodo_Valvula: valvula,
            Diferencia: normal - valvula
          });
        });
      });
    });

    worksheet.columns = [
      { header: 'Sensor', key: 'Sensor', width: 15 },
      { header: 'Métrica', key: 'Metrica', width: 12 },
      { header: 'Periodo', key: 'Periodo', width: 15 },
      { header: 'Límite Normal', key: 'Metodo_Normal', width: 15 },
      { header: 'Límite Válvula', key: 'Metodo_Valvula', width: 15 },
      { header: 'Diferencia', key: 'Diferencia', width: 12 },
    ];

    worksheet.addTable({
      name: 'TablaMuestreo',
      ref: 'A1',
      headerRow: true,
      totalsRow: false,
      style: {
        theme: 'TableStyleMedium2',
        showRowStripes: true,
      },
      columns: [
        { name: 'Sensor', filterButton: true },
        { name: 'Métrica', filterButton: true },
        { name: 'Periodo', filterButton: true },
        { name: 'Límite Normal', filterButton: false },
        { name: 'Límite Válvula', filterButton: false },
        { name: 'Diferencia', filterButton: false },
      ],
      rows: data.map(d => Object.values(d)),
    });

    const buffer = await workbook.xlsx.writeBuffer();
    
    // Implementación nativa de descarga para evitar errores de librerías externas
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `Dashboard_Muestreo_Industrial.xlsx`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.URL.revokeObjectURL(url);
  };

  const exportImage = () => {
    if (chartRef.current === null) return;
    htmlToImage.toPng(chartRef.current, { backgroundColor: '#ffffff', pixelRatio: 2 })
      .then((url) => {
        const link = document.createElement('a');
        link.download = `Grafico_${selectedSensor}.png`;
        link.href = url;
        link.click();
      });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Bar */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <ExcelIcon />
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-800 tracking-tight">DATA ANALYTICS PRO</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Industrial Monitoring System</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={exportImage}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50 transition-all shadow-sm"
          >
            <ImageIcon /> Capturar para PPT
          </button>
          <button 
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md"
          >
            <ExcelIcon /> Exportar Dashboard Excel
          </button>
        </div>
      </nav>

      <div className="flex flex-1 p-6 gap-6 overflow-hidden">
        {/* Slicers Sidebar (Excel Style) */}
        <aside className="w-64 flex flex-col gap-4 shrink-0">
          <Slicer 
            title="Sensor / Tag" 
            options={['HV-207-AI', 'HV-207-DI', 'HV-208-AI', 'HV-208-DI']} 
            selected={selectedSensor}
            onChange={setSelectedSensor}
          />
          <Slicer 
            title="Métrica de Límite" 
            options={['alerta', 'accion', 'rfe']} 
            selected={metric}
            onChange={setMetric}
          />

          <div className="mt-4 bg-blue-50 border border-blue-100 p-4 rounded text-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <InfoIcon />
              <span className="text-xs font-bold uppercase">Guía de Excel</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Al abrir el archivo en Excel:
              <br/>1. Haz clic en la tabla.
              <br/>2. Ve a <b>Diseño de tabla</b>.
              <br/>3. Selecciona <b>Insertar segmentación de datos</b>.
              <br/>4. Elige 'Sensor' y 'Metrica'.
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col gap-6 overflow-auto">
          {/* Summary Banner */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Valor Actual ({metric})</p>
              <p className="text-3xl font-black text-blue-600">{chartData[chartData.length - 1]?.normal}</p>
              <p className="text-[10px] text-gray-500 mt-1">Método Normal - 2026</p>
            </div>
            <div className="bg-white p-4 rounded border border-gray-200 shadow-sm">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Optimización ({metric})</p>
              <p className="text-3xl font-black text-emerald-500">{chartData[chartData.length - 1]?.valvula}</p>
              <p className="text-[10px] text-gray-500 mt-1">Método Válvula - 2026</p>
            </div>
            <div className="bg-white p-4 rounded border border-gray-200 shadow-sm border-l-4 border-l-amber-400">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Status Periodo 2026</p>
              <p className="text-lg font-bold text-gray-700 mt-2">Diferencia: {chartData[chartData.length - 1]?.normal - chartData[chartData.length - 1]?.valvula}</p>
              <div className="w-full bg-gray-100 h-1.5 mt-2 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <section ref={chartRef} className="bg-white p-8 rounded border border-gray-200 shadow-sm flex-1 flex flex-col min-h-[500px]">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                Tendencia Temporal: {selectedSensor} 
                <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded uppercase">{metric}</span>
              </h2>
              <p className="text-sm text-gray-400">Comparativa histórica de límites de operación (2024 - 2026)</p>
            </div>

            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="period" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9ca3af', fontSize: 11 }} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
                  
                  <ReferenceArea 
                    x1="2026(Ene-Feb)" 
                    x2="2026(Ene-Feb)" 
                    fill="#3b82f6" 
                    fillOpacity={0.03} 
                  />

                  <Line 
                    name="Normal" 
                    type="monotone"
                    dataKey="normal" 
                    stroke="#2563eb" 
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    name="Válvula" 
                    type="monotone"
                    dataKey="valvula" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </main>
      </div>

      <footer className="bg-white border-t border-gray-200 px-8 py-3 text-[10px] font-bold text-gray-400 flex justify-between uppercase tracking-widest">
        <span>Monitorización Industrial v2.5</span>
        <span>© 2025 Todos los derechos reservados</span>
        <span className="text-blue-500">Enfoque 2026: Punto Crítico Detectado</span>
      </footer>
    </div>
  );
};

export default App;
