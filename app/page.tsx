import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -right-[20%] w-[700px] h-[700px] rounded-full bg-gradient-to-br from-red-500/5 to-transparent blur-3xl" />
        <div className="absolute -bottom-[30%] -left-[15%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-red-500/5 to-transparent blur-3xl" />
      </div>

      {/* Content card */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        {/* Logo / Brand */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
            Orsyndic
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-500 leading-relaxed">
            Gestion de syndic simplifiée.
            <br />
            <span className="text-gray-400">Tout-en-un pour les copropriétés.</span>
          </p>
        </div>

        {/* Divider */}
        <div className="w-12 h-1 rounded-full bg-red-500 mb-10" />

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Link
            href="/syndic/login"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-semibold
                       bg-red-500 text-white shadow-lg shadow-red-500/25 
                       hover:bg-red-600 hover:shadow-red-600/30 hover:scale-[1.02]
                       active:scale-[0.98] transition-all duration-200 ease-out
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            Se connecter
          </Link>
          <Link
            href="/syndic/register"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-semibold
                       bg-white text-gray-800 border border-gray-200 shadow-sm
                       hover:bg-gray-50 hover:border-gray-300 hover:scale-[1.02]
                       active:scale-[0.98] transition-all duration-200 ease-out
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            Créer un compte
          </Link>
        </div>

        {/* Footer hint */}
        <p className="mt-10 text-xs text-gray-400">
          Plateforme SaaS de gestion de copropriété
        </p>
      </div>
    </div>
  )
}
