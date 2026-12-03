export function ContactHero() {
  return (
    <section className="relative bg-gradient-to-br from-accent via-accent/95 to-accent/90 py-20 md:py-28 text-white overflow-hidden">
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(246,141,62,0.16), transparent 67%)" }}
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center max-w-3xl relative">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary mb-5">Contact</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-balance">Let&apos;s Talk</h1>
        <p className="text-lg md:text-xl text-white/90 leading-relaxed">
          Book your FREE Next Chapter Conversation — a complimentary 45-minute conversation. We&apos;ll identify
          what&apos;s blocking you and find your clear next step.
        </p>
      </div>
    </section>
  )
}
