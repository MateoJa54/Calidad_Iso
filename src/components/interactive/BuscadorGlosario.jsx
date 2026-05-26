import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import glosarioData from '../../data/glosario.json';

const categorias = [...new Set(glosarioData.map(t => t.categoria))];

export default function BuscadorGlosario() {
  const [search, setSearch] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('');

  const fuse = useMemo(() => new Fuse(glosarioData, {
    keys: ['termino', 'expansion', 'definicionOficial', 'ejemplo'],
    threshold: 0.3,
    includeMatches: true,
  }), []);

  const filteredTerminos = useMemo(() => {
    let results = glosarioData;

    if (search.trim()) {
      results = fuse.search(search).map(r => r.item);
    }

    if (selectedCategoria) {
      results = results.filter(t => t.categoria === selectedCategoria);
    }

    return results;
  }, [search, selectedCategoria, fuse]);

  return (
    <div>
      {/* Search and filters */}
      <div className="sticky top-20 z-10 bg-white/90 backdrop-blur-md pb-4 border-b border-neutral-200 mb-6">
        <div className="relative mb-4">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar término, definición o ejemplo..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none text-neutral-800 placeholder:text-neutral-400 transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategoria('')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              !selectedCategoria ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            Todas ({glosarioData.length})
          </button>
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategoria(cat === selectedCategoria ? '' : cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                selectedCategoria === cat ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {cat} ({glosarioData.filter(t => t.categoria === cat).length})
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="text-sm text-neutral-500 mb-4">
        {filteredTerminos.length} {filteredTerminos.length === 1 ? 'término encontrado' : 'términos encontrados'}
      </div>

      {/* Results */}
      {filteredTerminos.length === 0 ? (
        <div className="text-center py-12 text-neutral-500">
          <svg className="w-12 h-12 mx-auto mb-3 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <p className="font-medium">Sin resultados</p>
          <p className="text-sm mt-1">Intenta con otro término o quita los filtros.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTerminos.map((termino, i) => (
            <div key={i} className="bg-white rounded-xl border border-neutral-200 p-5 hover:shadow-md hover:border-primary-200 transition-all">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h3 className="font-bold text-neutral-900 text-lg">{termino.termino}</h3>
                  {termino.expansion && (
                    <span className="text-sm text-primary-600 font-medium">{termino.expansion}</span>
                  )}
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${
                  termino.categoria === 'Conceptos base' ? 'bg-blue-100 text-blue-700' :
                  termino.categoria === 'Procesos' ? 'bg-green-100 text-green-700' :
                  termino.categoria === 'Roles' ? 'bg-purple-100 text-purple-700' :
                  'bg-neutral-100 text-neutral-700'
                }`}>{termino.categoria}</span>
              </div>
              <p className="text-neutral-700 mb-3">{termino.definicionOficial}</p>
              {termino.ejemplo && (
                <div className="bg-neutral-50 rounded-lg p-3 border border-neutral-100">
                  <span className="text-xs font-semibold text-neutral-500 uppercase">Ejemplo:</span>
                  <p className="text-sm text-neutral-600 mt-1">{termino.ejemplo}</p>
                </div>
              )}
              <div className="mt-3 text-xs text-neutral-400">
                Fuente: {termino.fuente}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
