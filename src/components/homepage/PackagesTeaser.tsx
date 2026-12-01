'use client'
import Link from 'next/link'
import Image from 'next/image'
import { IMAGES } from '@/lib/images'

const PACKAGE_CATEGORIES = [
  {
    label: 'Face Packages',
    description: 'Targeted combinations for facial lifting, skin renewal, and total rejuvenation.',
    examples: ['Full Face', 'Gold Package', 'Look at That Smile', 'Turn Back Time'],
    image: IMAGES.heroFace,
  },
  {
    label: 'Body Packages',
    description: 'Sculpting and tightening bundles for a contoured, confident silhouette.',
    examples: ['Full Body', 'Sexy Bash', 'Shake That Booty', 'The Dreamer'],
    image: IMAGES.heroBody,
  },
]

export function PackagesTeaser() {
  return (
    <section className="py-24 bg-champagne/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Bundle & Save</p>
          <h2 className="font-cormorant text-editorial text-espresso">Treatment Packages</h2>
          <span className="gold-line" />
          <p className="font-manrope text-sm text-taupe max-w-xl mx-auto mt-4">
            Great results take a little consistency. Find a treatment series tailored to your goals—and save with a package.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-14">
          {PACKAGE_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href="/packages"
              className="group relative overflow-hidden rounded-2xl min-h-[280px] flex flex-col justify-end border border-champagne hover:border-gold transition-all duration-500"
            >
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
              <div className="relative z-10 p-8">
                <h3 className="font-cormorant text-2xl text-ivory mb-2">{cat.label}</h3>
                <p className="font-manrope text-xs text-ivory/70 leading-relaxed mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {cat.examples.map((ex) => (
                    <span key={ex} className="font-manrope text-xs bg-ivory/10 text-ivory/80 px-3 py-1 rounded-full border border-ivory/20">
                      {ex}
                    </span>
                  ))}
                </div>
                <span className="font-manrope text-xs tracking-widest uppercase text-gold">
                  View Packages →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/packages" className="btn-gold px-10 py-4 text-sm">
            Explore Our Packages
          </Link>
        </div>
      </div>
    </section>
  )
}
