import Timeline from '@/components/Timeline'

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-red-900/20" />
        <div className="relative max-w-5xl mx-auto px-6 py-20 text-center">
          <div className="inline-block mb-6">
            <span className="text-sm font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 px-4 py-2 rounded-full">
              2022 — 2025
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            La IA No Va a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
              Reemplazarte
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Línea de tiempo de las predicciones fallidas de CEOs y figuras
            tecnológicas que dijeron que los programadores iban a desaparecer.
            <span className="text-white font-medium"> Se equivocaron.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="w-3 h-3 rounded-full bg-indigo-500" />
              Evento
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              Predicción Fallida
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              Predicción Matizada
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              Realidad
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <Timeline />
      </section>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm">
            Los programadores siguen aquí. La IA es una herramienta poderosa, pero
            el pensamiento humano es insustituible.
          </p>
          <p className="text-gray-600 text-xs mt-3">
            Construido con Next.js — Los datos son referencias públicas de declaraciones reales
          </p>
        </div>
      </footer>
    </main>
  )
}
