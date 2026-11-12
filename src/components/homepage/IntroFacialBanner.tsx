import Image from 'next/image'
import { BOOKING_URL } from '@/lib/utils'
import { IMAGES } from '@/lib/images'

export function IntroFacialBanner() {
  return (
    <section className="bg-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 min-h-[480px]">
        {/* Copy side */}
        <div className="flex flex-col justify-center px-10 py-16 lg:px-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 rounded-full px-4 py-1.5 mb-6 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse flex-shrink-0" />
            <span className="font-manrope text-xs tracking-widest uppercase text-gold">New Client Offer</span>
          </div>

          <h2 className="font-cormorant text-4xl md:text-5xl text-ivory font-light leading-tight mb-4">
            Your First Facial,<br />
            <em className="italic text-champagne">Remarkably Priced</em>
          </h2>

          <span className="block w-12 h-px bg-gold mb-6" />

          <p className="font-manrope text-sm text-ivory/70 leading-relaxed mb-6 max-w-md">
            New to New Beauty? Experience our signature Introductory Facial — a full professional facial treatment curated for first-time guests. Discover what luxury aesthetics really feels like.
          </p>

          {/* What's included */}
          <ul className="space-y-2 mb-8">
            {[
              'Professional skin analysis',
              'Deep cleansing & exfoliation',
              'Custom mask & moisturizer',
              'Expert extractions (if needed)',
              'Personalized skincare consultation',
            ].map((item) => (
              <li key={item} className="font-manrope text-xs text-ivory/60 flex items-center gap-2">
                <span className="text-gold flex-shrink-0">✦</span>
                {item}
              </li>
            ))}
          </ul>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-cormorant text-5xl text-gold font-semibold">$60</span>
            <div className="flex flex-col">
              <span className="font-manrope text-xs text-ivory/40 line-through">$250 value</span>
              <span className="font-manrope text-xs text-ivory/50">First visit only</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-10 py-4 text-sm"
            >
              Book for $60
            </a>
            <a href="/face/hydrafacial" className="font-manrope text-xs text-ivory/50 hover:text-ivory transition-colors flex items-center gap-1 self-center">
              Learn about our facials →
            </a>
          </div>
        </div>

        {/* Image side */}
        <div className="relative min-h-[300px] lg:min-h-0">
          <Image
            src={IMAGES.skincare1}
            alt="Introductory facial treatment at New Beauty Med Spa"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso via-transparent to-transparent lg:block hidden" />
          {/* Floating price badge */}
          <div className="absolute top-6 right-6 bg-gold rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg">
            <span className="font-cormorant text-xl text-white font-bold leading-none">$60</span>
            <span className="font-manrope text-[9px] text-white/80 uppercase tracking-wide">intro offer</span>
          </div>
        </div>
      </div>
    </section>
  )
}
