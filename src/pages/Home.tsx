import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Star, Truck, Shield, Clock, MapPin } from 'lucide-react'

const STATS = [
  { value: '1,847', label: 'Tows Completed' },
  { value: '17', label: 'Years Operating' },
  { value: '4.3', label: 'Google Rating' },
  { value: '24/7', label: 'Availability' },
]

const SERVICES_PREVIEW = [
  {
    title: 'Flatbed Towing',
    desc: 'Every vehicle rides flat. No dragging, no dolly risk, no transmission damage.',
    icon: Truck,
    href: '/services#flatbed-towing',
  },
  {
    title: 'Roadside Assistance',
    desc: 'Jump starts, tire changes, fuel delivery. We carry the tools so you do not have to.',
    icon: Shield,
    href: '/services#roadside-assistance',
  },
  {
    title: 'Accident Recovery',
    desc: 'Collision scenes cleared safely. We work directly with law enforcement and insurance.',
    icon: Clock,
    href: '/services#accident-recovery',
  },
]

const PILLARS = [
  { title: 'GPS-DISPATCHED', desc: 'Nearest truck to your location, not the one sitting at the lot.' },
  { title: 'FLATBED STANDARD', desc: 'Your vehicle rides on the bed. No wheel-lift unless you specifically request it.' },
  { title: 'OWNER-ANSWERED', desc: 'Call the main line, talk to the person who runs the company.' },
]

const TESTIMONIALS = [
  {
    text: 'Called at 11 PM on a Wednesday. Truck was there in 22 minutes. Driver loaded my Camry on the flatbed and had me at the shop before midnight. No drama, no upsell.',
    name: 'Rachel M.',
    role: 'Commuter',
    date: 'February 2025',
  },
  {
    text: 'My F-250 broke down on 565 during rush hour. Lappdog sent a heavy-duty rig that handled the weight without blinking. The driver even set up cones behind us while we waited.',
    name: 'James T.',
    role: 'Contractor',
    date: 'November 2024',
  },
  {
    text: 'Locked my keys in the car at Bridge Street. They quoted 30 minutes, showed up in 18. Opened the door without a scratch. Fair price, fast work.',
    name: 'Denise K.',
    role: 'Homeowner',
    date: 'March 2025',
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Lappdog Towing and Recovery | Huntsville AL Towing Service</title>
        <meta
          name="description"
          content="Lappdog Towing and Recovery. Flatbed towing, roadside assistance, heavy-duty recovery in Huntsville, Alabama. GPS-dispatched. Call (256) 539-0017."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* ===== HERO ===== */}
        <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center bg-steel-deep overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-16 md:pt-0 md:pb-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left: Copy */}
              <div className="animate-fade-up">
                <p className="iron-label mb-4">Huntsville, Alabama</p>
                <h1 className="iron-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 leading-[0.92]">
                  1,847 TOWS.<br />
                  ZERO LEFT<br />
                  STRANDED.
                </h1>
                <p className="font-body text-concrete text-base sm:text-lg max-w-md mb-8 leading-relaxed">
                  Flatbed-equipped fleet serving Madison County since 2008.
                  GPS-dispatched to your location. Owner answers the phone.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:+12565390017" className="iron-btn">
                    <Phone size={16} />
                    (256) 539-0017
                  </a>
                  <Link to="/services" className="iron-btn--ghost iron-btn">
                    View Services
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right: Photo */}
              <div className="relative animate-fade-up-delay-1">
                <div className="aspect-[4/5] overflow-hidden bg-steel-mid">
                  <img
                    src="https://images.unsplash.com/photo-1742069029207-0aacf8fa4401?auto=format&fit=crop&w=800&q=80"
                    alt="Flatbed tow truck transporting a vehicle on the road"
                    width={800}
                    height={1000}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover ken-burns"
                  />
                </div>
                {/* Floating trust badge */}
                <div className="absolute bottom-4 right-4 bg-steel-deep/90 backdrop-blur-sm px-4 py-3 border-l-2 border-brass">
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-brass fill-brass" />
                    <span className="font-display text-bone text-sm font-semibold">4.3 from 137 Reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== STATS STRIP ===== */}
        <section className="bg-steel-mid border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="border-l-2 border-brass pl-4">
                  <span className="font-display text-brass text-2xl sm:text-3xl font-semibold block">
                    {stat.value}
                  </span>
                  <span className="font-sans text-concrete text-xs uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SERVICES PREVIEW ===== */}
        <section className="bg-steel-deep py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-3xl sm:text-4xl mb-12">
              CALL. DISPATCH. HOOK.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES_PREVIEW.map((service) => (
                <Link
                  key={service.title}
                  to={service.href}
                  className="group bg-steel-mid border border-steel-light p-6 transition-all duration-200 hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_0_hsl(38_85%_55%)] hover:border-l-2 hover:border-l-brass"
                >
                  <service.icon size={24} className="text-brass mb-4" />
                  <h3 className="font-display text-bone text-lg font-semibold uppercase mb-2">
                    {service.title}
                  </h3>
                  <p className="font-body text-concrete text-sm leading-relaxed">
                    {service.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-4 font-sans text-brass text-xs uppercase tracking-wider group-hover:gap-2.5 transition-all duration-200">
                    Learn more <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link to="/services" className="iron-btn--ghost iron-btn">
                All Services <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* ===== BRANDED PILLARS ===== */}
        <section className="bg-steel-mid py-16 md:py-20 border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="border-l-2 border-brass pl-5">
                  <h3 className="font-display text-brass text-base font-semibold uppercase tracking-wide mb-2">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-concrete text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="bg-steel-deep py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">What Drivers Say</p>
            <h2 className="iron-display text-3xl sm:text-4xl mb-12">
              REAL CALLS. REAL ARRIVALS.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="bg-steel-mid border border-steel-light p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < 4 ? 'text-brass fill-brass' : 'text-brass fill-brass'} />
                    ))}
                  </div>
                  <p className="font-body text-bone text-sm leading-relaxed mb-6">
                    "{t.text}"
                  </p>
                  <div className="border-t border-steel-light pt-4">
                    <span className="font-sans text-bone text-sm font-medium block">{t.name}</span>
                    <span className="font-sans text-concrete text-xs">{t.role} | {t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SERVICE AREAS STRIP ===== */}
        <section className="bg-brass py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <MapPin size={16} className="text-steel-deep" />
              <span className="font-sans text-steel-deep text-xs uppercase tracking-[0.22em] font-medium">
                Serving the Tennessee Valley
              </span>
            </div>
            <p className="font-display text-steel-deep text-lg sm:text-xl font-semibold uppercase tracking-wide">
              Huntsville &middot; Madison &middot; Decatur &middot; Athens &middot; Harvest &middot; Meridianville &middot; Hazel Green
            </p>
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-1.5 mt-4 font-sans text-steel-deep text-xs uppercase tracking-wider font-medium border-b border-steel-deep/40 pb-0.5 hover:border-steel-deep transition-colors"
            >
              Full coverage map <ArrowRight size={12} />
            </Link>
          </div>
        </section>

        {/* ===== PRE-FOOTER CTA ===== */}
        <section className="bg-steel-deep py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="iron-display text-3xl sm:text-4xl lg:text-5xl mb-6">
              STRANDED IN HUNTSVILLE?<br />
              ONE CALL GETS A FLATBED.
            </h2>
            <p className="font-body text-concrete text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Day or night, rain or clear. The owner picks up, the nearest truck dispatches, and your vehicle rides on a flatbed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+12565390017" className="iron-btn justify-center">
                <Phone size={16} />
                Call Now: (256) 539-0017
              </a>
              <Link to="/contact" className="iron-btn--ghost iron-btn justify-center">
                Request Online
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
