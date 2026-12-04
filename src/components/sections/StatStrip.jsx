export default function StatStrip() {
  const stats = ['Open 24 hours', 'Nationwide delivery', 'Original & quality products', 'Discreet packaging']
  return (
    <section className="border-b border-blush bg-blush/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat} className="flex min-h-20 items-center justify-center border-b border-blush px-3 text-center text-xs font-semibold text-deep-purple sm:border-b-0 sm:border-r sm:last:border-r-0">{stat}</div>
        ))}
      </div>
    </section>
  )
}
