import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Truck, Wrench, Shield, AlertTriangle, MapPin, Lock } from 'lucide-react'

const SERVICES = [
  {
    id: 'flatbed-towing',
    icon: Truck,
    title: 'Flatbed Towing',
    subtitle: 'Every vehicle rides on the bed.',
    description: 'Our entire fleet runs flatbeds. Your car, truck, or SUV is loaded hydraulically and secured with eight-point tie-downs. No wheel contact with the road, no transmission stress, no body scrapes. We tow sedans, pickups, SUVs, and luxury vehicles the same way.',
    idealFor: 'AWD/4WD vehicles, luxury cars, lowered vehicles, motorcycles',
    photo: 'https://images.unsplash.com/photo-1742069028629-790f9d5b014b?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Flatbed tow truck ready for vehicle transport',
  },
  {
    id: 'roadside-assistance',
    icon: Wrench,
    title: 'Roadside Assistance',
    subtitle: 'Back on the road without a tow.',
    description: 'Dead battery, flat tire, empty tank, or overheated engine. Our trucks carry jump packs, air compressors, fuel cans, and coolant. Most roadside calls are resolved on-site in under 30 minutes without needing a tow.',
    idealFor: 'Commuters, long-distance drivers, fleet vehicles',
    photo: 'https://images.unsplash.com/photo-1742069028920-c2acf52aaa9e?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck ready for roadside emergency assistance',
  },
  {
    id: 'heavy-duty-towing',
    icon: Shield,
    title: 'Heavy-Duty Towing',
    subtitle: 'F-350s to box trucks. Full-size rigs.',
    description: 'Our heavy-duty flatbed handles vehicles up to 14,000 lbs GVWR. Dually pickups, cargo vans, box trucks, and RVs. Integrated winch for disabled vehicles that cannot roll onto the bed under their own power.',
    idealFor: 'Contractors, fleet operators, RV owners, commercial vehicles',
    photo: 'https://images.unsplash.com/photo-1742069028875-93c524b6fa95?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'White tow truck parked and ready for heavy-duty towing',
  },
  {
    id: 'accident-recovery',
    icon: AlertTriangle,
    title: 'Accident & Collision Recovery',
    subtitle: 'Scene cleared. Vehicle secured.',
    description: 'We respond to collision calls from law enforcement, insurance adjusters, and drivers. Debris removal, fluid containment, and vehicle transport to the body shop or impound lot of your choice. We photograph damage before loading for your insurance records.',
    idealFor: 'Insurance claims, law enforcement referrals, collision scenes',
    photo: 'https://images.unsplash.com/photo-1742069029211-44d5c98b2514?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck prepared for emergency accident recovery',
  },
  {
    id: 'long-distance-towing',
    icon: MapPin,
    title: 'Long-Distance Towing',
    subtitle: 'Birmingham. Nashville. Anywhere in between.',
    description: 'Need your vehicle moved beyond Madison County? We run long-distance flatbed hauls across Alabama, into Tennessee, Georgia, and Mississippi. Flat-rate pricing quoted before the truck rolls. No mileage surprises.',
    idealFor: 'Relocations, out-of-state purchases, snowbird transport',
    photo: 'https://images.unsplash.com/photo-1742069029207-0aacf8fa4401?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck on the highway for long-distance towing',
  },
  {
    id: 'lockout-service',
    icon: Lock,
    title: 'Lockout Service',
    subtitle: 'Keys inside? We open it.',
    description: 'Locked out of your car, truck, or SUV? Our drivers carry professional lockout kits and open most vehicles in under 10 minutes without damage. If the lock cannot be picked safely, we arrange a locksmith referral on-site.',
    idealFor: 'Parking lots, residential driveways, roadside lockouts',
    photo: 'https://images.unsplash.com/photo-1742069029212-60e03b0e938d?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'White tow truck parked on the street for lockout service',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Towing Services | Lappdog Towing, Huntsville AL</title>
        <meta
          name="description"
          content="Flatbed towing, roadside assistance, heavy-duty towing, accident recovery, long-distance transport, and lockout service. Huntsville, Alabama."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Page header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Our Services</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              FLATBED FIRST. EVERY TIME.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              Six core services, one operating principle: your vehicle rides on a flatbed unless you ask otherwise. Every truck carries the tools for roadside fixes. Every driver knows the county roads.
            </p>
          </div>
        </section>

        {/* Quick nav strip */}
        <div className="bg-steel-mid border-b border-steel-light sticky top-16 md:top-20 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="font-sans text-xs uppercase tracking-wider text-concrete hover:text-brass border border-steel-light hover:border-brass px-3 py-1.5 transition-colors duration-200 whitespace-nowrap"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Service sections */}
        <div className="bg-steel-deep">
          {SERVICES.map((service, i) => (
            <section
              key={service.id}
              id={service.id}
              className="border-b border-steel-light scroll-mt-32"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
                  i % 2 === 1 ? 'md:[direction:rtl]' : ''
                }`}>
                  {/* Photo */}
                  <div className={i % 2 === 1 ? 'md:[direction:ltr]' : ''}>
                    <div className="aspect-[3/2] overflow-hidden bg-steel-mid">
                      <img
                        src={service.photo}
                        alt={service.photoAlt}
                        width={600}
                        height={400}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Copy */}
                  <div className={i % 2 === 1 ? 'md:[direction:ltr]' : ''}>
                    <service.icon size={28} className="text-brass mb-4" />
                    <h2 className="font-display text-bone text-2xl sm:text-3xl font-semibold uppercase mb-2">
                      {service.title}
                    </h2>
                    <p className="font-display text-brass text-sm uppercase tracking-wide mb-4">
                      {service.subtitle}
                    </p>
                    <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <p className="font-sans text-xs text-concrete/80 uppercase tracking-wider">
                      <span className="text-brass font-medium">Ideal for:</span> {service.idealFor}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* CTA */}
        <section className="bg-brass py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-semibold uppercase mb-4">
              NEED A TOW RIGHT NOW?
            </h2>
            <p className="font-body text-steel-deep/80 text-base mb-8 max-w-xl mx-auto">
              One call, one dispatch, one flatbed. We answer the phone and send the nearest truck.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+12565390017"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-steel-deep text-bone font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-mid transition-colors"
              >
                <Phone size={14} />
                (256) 539-0017
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-steel-deep text-steel-deep font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-deep/10 transition-colors"
              >
                Request Online <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
