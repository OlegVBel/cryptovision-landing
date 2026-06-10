const partners = ['TripAdvisor', 'Binance', 'CryptoPay', 'Axonius', 'Airbnb']

export default function TrustedBy() {
  return (
    <section className="w-full px-40 py-20 bg-[#060a16]">
      <h2 className="text-white font-bold text-[40px] leading-[1.4] mb-10">Trusted By</h2>
      <div className="flex flex-wrap items-center gap-12 opacity-70">
        {partners.map((name) => (
          <span key={name} className="text-white font-bold text-xl tracking-wide">
            {name}
          </span>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-12 opacity-40">
        {partners.map((name) => (
          <span key={name + '2'} className="text-white font-bold text-xl tracking-wide">
            {name}
          </span>
        ))}
      </div>
    </section>
  )
}
