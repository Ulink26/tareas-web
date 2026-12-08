import { useEffect, useState } from 'react'
import { getOffers } from '../services/offers.service'
import type { Offer } from '../types'

export function OfferSection() {
  const [offers, setOffers] = useState<Offer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    async function loadOffers() {
      try {
        const data = await getOffers()
        setOffers(data)
      } catch {
        setHasError(true)
      }
      setIsLoading(false)
    }

    loadOffers()
  }, [])

  return (
    <section className="mt-10">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">Cupones disponibles</h2>
      {isLoading && <p className="text-slate-600">Cargando cupones...</p>}
      {hasError && <p className="text-red-700">No se pudieron cargar los cupones.</p>}
      {!isLoading && !hasError && offers.length === 0 && <p className="text-slate-600">No hay cupones disponibles</p>}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((offer) => (
          <article key={offer.id} className="flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-4">
            <h3 className="text-lg font-semibold">{offer.name}</h3>
            <p className="text-sm text-slate-600">Código: {offer.code}</p>
            <p className="font-semibold text-teal-900">Descuento: {offer.discountPercentage}%</p>
          </article>
        ))}
      </div>
    </section>
  )
}
