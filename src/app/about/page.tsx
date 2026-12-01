import type { Metadata } from 'next'
import Image from 'next/image'
import { BOOKING_URL } from '@/lib/utils'
import { IMAGES } from '@/lib/images'

export const metadata: Metadata = {
  title: 'About New Beauty Med Spa | Encino CA',
  description: 'Learn about New Beauty Med Spa — a premier luxury medical aesthetics spa in Encino, Los Angeles. Expert team, advanced treatments, personalized care.',
}

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 overflow-hidden bg-charcoal text-ivory min-h-[50vh] flex items-end">
        <Image
          src={IMAGES.heroAbout}
          alt="About New Beauty Med Spa"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <p className="section-label text-gold mb-4">Our Story</p>
          <h1 className="font-cormorant text-display text-ivory font-light leading-none mb-4">
            About New Beauty
          </h1>
          <span className="gold-line mx-0" />
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-cormorant text-3xl text-espresso italic font-light mb-8 leading-snug">
            Expert guidance. Thoughtful details. Care that feels personal.
          </p>
          <span className="gold-line mx-0 mb-8" />
          <div className="font-manrope text-sm text-taupe leading-relaxed space-y-4">
            <p>
              Located in the heart of Encino, New Beauty Med Spa pairs advanced aesthetic treatments with
              attentive, one-on-one care. For more than four years, we&apos;ve welcomed thousands of clients and
              built our experience around helping each person feel informed, comfortable, and cared for.
            </p>
            <p>
              We believe the details matter. From listening closely to your goals and explaining your options to
              making your visit easy from the moment you arrive, our team is here to make every step feel
              considered. Onsite parking is conveniently located right in front of the spa.
            </p>
            <p>
              Whether you&apos;re exploring a facial, skin tightening, body contouring, or injectables, we&apos;ll help you
              find an approach tailored to you—with a focus on refreshed, natural-looking results.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-champagne/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '10+', label: 'Years of Excellence' },
              { value: '49+', label: 'Treatments Offered' },
              { value: '5★', label: 'Client Rating' },
              { value: '100%', label: 'Non-Surgical Focus' },
            ].map((stat) => (
              <div key={stat.label} className="glass-panel rounded-2xl p-6 text-center">
                <p className="font-cormorant text-4xl text-gold font-semibold mb-1">{stat.value}</p>
                <p className="font-manrope text-xs text-espresso tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-espresso text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-cormorant text-3xl text-ivory mb-4">Visit Us in Encino</h2>
          <address className="not-italic font-manrope text-sm text-ivory/60 mb-8 leading-relaxed">
            15622 Ventura Blvd, Encino, CA 91436<br />
            <a href="tel:+12132237963" className="hover:text-gold transition-colors">(213) 223-7963</a>
          </address>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-gold px-10 py-4 text-sm">
            Book a Consultation
          </a>
        </div>
      </section>
    </>
  )
}
