export default function Hero() {
  return (
    <section className="relative min-h-[520px] overflow-hidden bg-deep-purple sm:min-h-[580px]" aria-label="Christyanah Enterprise introduction">
      <img src="/images/perfume-oils.jpg" alt="Perfume oils arranged on purple fabric with flowers" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-deep-purple/65" />
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-4 py-16 sm:min-h-[580px] sm:px-6 lg:px-8">
        <div className="max-w-xl text-white">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-gold">Osogbo, Osun State · Open 24 hours</p>
          <h1 className="font-heading text-5xl font-bold leading-[0.95] sm:text-6xl">Smell nice. Feel comfy.</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/90">Perfumes, body sprays, lingerie, nightwear and thrift wears, delivered nationwide with discreet packaging.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="grid min-h-12 place-items-center rounded-full bg-royal-purple px-6 text-sm font-semibold text-white shadow-lg">Shop Now</a>
            <a href="#find-my-pick" className="grid min-h-12 place-items-center rounded-full border-2 border-gold px-6 text-sm font-semibold text-white">Find My Pick</a>
          </div>
        </div>
      </div>
    </section>
  )
}
