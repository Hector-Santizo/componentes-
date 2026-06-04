const Information = () => {
  return (
    <div className="bg-[#0d1117] border-2 border-[#00FFFF]/30 rounded-xl p-6 shadow-[0_0_20px_rgba(0,255,255,0.1)] hover:border-[#00FFFF] hover:shadow-[0_0_25px_rgba(0,255,255,0.3)] transition-all duration-300 transform hover:-translate-y-1">
      <div>
        <h2 className="text-2xl font-black text-[#00FFFF] tracking-wide uppercase mb-3 drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]">
          ¿Qué es Vite?
        </h2>
        <p className="text-blue-50 text-sm leading-relaxed font-normal">
          Vite es una herramienta de build de frontend que compila nuestro proyecto de forma ultra rápida directamente en el navegador del cliente.
        </p>
      </div>

      <div className="mt-6 flex justify-end">
        <span className="text-xs tracking-widest font-mono font-bold text-[#FFD700] bg-[#221f02] px-3 py-1 rounded border border-[#FFD700]/40 drop-shadow-[0_0_6px_rgba(255,215,0,0.3)]">
        </span>
      </div>
    </div>
  )
}

export default Information;