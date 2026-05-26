import { useState } from 'react';

const criterios = [
  { aspecto: "Audiencia objetivo", entry: "Start-ups < 3 años", basic: "VSEs maduras y establecidas", diferente: true },
  { aspecto: "Tamaño de proyecto", entry: "< 6 persona-meses", basic: "Sin límite específico", diferente: true },
  { aspecto: "Procesos principales", entry: "PM + SI (simplificados)", basic: "PM + SI (completos)", diferente: true },
  { aspecto: "Actividades PM", entry: "3 actividades", basic: "4 actividades", diferente: true },
  { aspecto: "Actividades SI", entry: "4 actividades", basic: "6 actividades", diferente: true },
  { aspecto: "Nivel de documentación", entry: "Mínimo esencial", basic: "Completo y formal", diferente: true },
  { aspecto: "Roles definidos", entry: "3 roles (PM, WT, CUS)", basic: "6 roles (PM, WT, AN, DES, PR, CUS)", diferente: true },
  { aspecto: "Gestión de riesgos", entry: "Básica / implícita", basic: "Explícita y documentada", diferente: true },
  { aspecto: "Tipo de documento ISO", entry: "Technical Report (TR)", basic: "Technical Report (TR)", diferente: false },
  { aspecto: "Disponible gratis", entry: "Sí ✓", basic: "Sí ✓", diferente: false },
  { aspecto: "Deployment Packages", entry: "Disponibles", basic: "Disponibles", diferente: false },
  { aspecto: "Evaluable (Parte 3)", entry: "Sí", basic: "Sí", diferente: false },
  { aspecto: "Control de cambios", entry: "Informal", basic: "Formal con registro", diferente: true },
  { aspecto: "Trazabilidad", entry: "No requerida", basic: "Requerida", diferente: true },
  { aspecto: "Caso de estudio con ROI", entry: "Limitados", basic: "Múltiples documentados ($780K)", diferente: true },
];

export default function ComparadorPerfiles() {
  const [highlight, setHighlight] = useState(false);

  return (
    <div>
      {/* Toggle */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-neutral-900">Comparación detallada</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <span className="text-sm text-neutral-600">Resaltar diferencias</span>
          <div className="relative">
            <input type="checkbox" checked={highlight} onChange={() => setHighlight(!highlight)} className="sr-only peer" />
            <div className="w-10 h-5 bg-neutral-300 peer-checked:bg-primary-500 rounded-full transition-colors"></div>
            <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5 shadow-sm"></div>
          </div>
        </label>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-left p-4 bg-neutral-50 border-b-2 border-neutral-200 font-semibold text-neutral-700 w-1/3">Aspecto</th>
              <th className="text-left p-4 bg-cyan-50 border-b-2 border-cyan-200 font-semibold text-cyan-800 w-1/3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-cyan-500 rounded-full"></span>
                  Entry Profile (5-1-1)
                </div>
              </th>
              <th className="text-left p-4 bg-pink-50 border-b-2 border-pink-200 font-semibold text-pink-800 w-1/3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-pink-500 rounded-full"></span>
                  Basic Profile (5-1-2)
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {criterios.map((c, i) => (
              <tr key={i} className={`border-b border-neutral-100 transition-colors ${highlight && c.diferente ? 'bg-yellow-50' : 'hover:bg-neutral-50'}`}>
                <td className="p-4 font-medium text-neutral-800">{c.aspecto}</td>
                <td className="p-4 text-neutral-600">{c.entry}</td>
                <td className="p-4 text-neutral-600">{c.basic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-4">
        {criterios.map((c, i) => (
          <div key={i} className={`rounded-xl border p-4 transition-colors ${highlight && c.diferente ? 'border-yellow-300 bg-yellow-50' : 'border-neutral-200 bg-white'}`}>
            <h4 className="font-semibold text-neutral-900 mb-3 text-sm">{c.aspecto}</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-cyan-50 rounded-lg p-3 border border-cyan-100">
                <div className="text-xs font-medium text-cyan-700 mb-1">Entry</div>
                <div className="text-sm text-neutral-700">{c.entry}</div>
              </div>
              <div className="bg-pink-50 rounded-lg p-3 border border-pink-100">
                <div className="text-xs font-medium text-pink-700 mb-1">Basic</div>
                <div className="text-sm text-neutral-700">{c.basic}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="bg-cyan-50 rounded-xl p-5 border border-cyan-200">
          <h4 className="font-bold text-cyan-800 mb-2">Entry Profile es ideal si...</h4>
          <ul className="text-sm text-neutral-700 space-y-1.5">
            <li>• Eres una start-up con menos de 3 años</li>
            <li>• Tu proyecto es de menos de 6 persona-meses</li>
            <li>• Nunca has usado un estándar de proceso</li>
            <li>• Necesitas empezar con lo mínimo</li>
          </ul>
        </div>
        <div className="bg-pink-50 rounded-xl p-5 border border-pink-200">
          <h4 className="font-bold text-pink-800 mb-2">Basic Profile es ideal si...</h4>
          <ul className="text-sm text-neutral-700 space-y-1.5">
            <li>• Tu VSE tiene más de 3 años de experiencia</li>
            <li>• Desarrollas una aplicación sin riesgos críticos</li>
            <li>• Quieres procesos documentados y repetibles</li>
            <li>• Buscas certificación o evaluación formal</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
