import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Truck, Users, Award, Clock } from 'lucide-react'

const CREDENTIALS = [
  { icon: Award, label: 'Licensed & Insured', detail: 'State of Alabama motor carrier permit' },
  { icon: Truck, label: 'Flatbed Fleet', detail: '4 flatbed trucks, 1 heavy-duty unit' },
  { icon: Users, label: 'Owner-Operated', detail: 'Same team since day one' },
  { icon: Clock, label: '24/7 Dispatch', detail: 'No answering service. Real people.' },
]

const TIMELINE = [
  { year: '2008', event: 'Started with one truck and a phone on Putman Drive.' },
  { year: '2012', event: 'Added second flatbed. Began covering Madison and Harvest.' },
  { year: '2016', event: 'Heavy-duty unit added for commercial vehicles up to 14,000 lbs.' },
  { year: '2019', event: 'GPS dispatch system installed. Average response dropped to 22 minutes.' },
  { year: '2023', event: 'Fourth flatbed joins the fleet. Coverage expands to full Madison County.' },
  { year: '2025', event: '1,847 tows logged. Zero vehicles left stranded.' },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Lappdog Towing | Huntsville AL Towing Since 2008</title>
        <meta
          name="description"
          content="Owner-operated towing service in Huntsville, Alabama since 2008. Flatbed fleet, GPS dispatch, 1,847 tows completed. Meet the team behind Lappdog Towing."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">About</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              ONE TRUCK. ONE PHONE.<br />
              THAT WAS 2008.
            </h1>
          </div>
        </section>

        {/* Founder story + photo */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="aspect-[4/5] overflow-hidden bg-steel-mid">
                <img
                  src="https://images.unsplash.com/photo-1760944016562-35f97c8c34e5?auto=format&fit=crop&w=800&q=80"
                  alt="Tow truck operator standing by a truck"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="iron-display text-2xl sm:text-3xl mb-6">
                  OWNER-OPERATED MEANS<br />
                  THE OWNER OPERATES.
                </h2>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  Lappdog Towing started in 2008 with a single truck parked at 1224 Putman Drive. The phone number on that truck is the same one on this website. The person who answers it is the same person who started the company.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  Seventeen years later, the fleet has grown to five trucks and the coverage reaches every corner of Madison County. The operating principle has not changed: flatbed towing standard, GPS-dispatched to your location, and the owner picks up the phone.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed">
                  Every driver on the team was trained by the same person who answers the calls. Every truck is maintained to the same standard. When a driver loads your vehicle, the process is identical whether it is a 2024 BMW or a 2006 Civic. The flatbed goes down. The vehicle goes on. Eight tie-downs. Done.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials strip */}
        <section className="bg-steel-mid py-12 border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {CREDENTIALS.map((cred) => (
                <div key={cred.label} className="flex items-start gap-3">
                  <cred.icon size={20} className="text-brass flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-sans text-bone text-sm font-medium block">{cred.label}</span>
                    <span className="font-sans text-concrete text-xs">{cred.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-2xl sm:text-3xl mb-10">
              THE TIMELINE
            </h2>
            <div className="space-y-6">
              {TIMELINE.map((item) => (
                <div key={item.year} className="flex gap-4 items-start border-l-2 border-brass pl-5 py-2">
                  <span className="font-display text-brass text-lg font-semibold flex-shrink-0 w-12">
                    {item.year}
                  </span>
                  <p className="font-body text-concrete text-sm leading-relaxed">
                    {item.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fleet photo */}
        <section className="bg-steel-mid py-16 border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-[3/2] overflow-hidden bg-steel-deep">
                <img
                  src="https://plus.unsplash.com/premium_photo-1670650045841-5dc105d8c459?auto=format&fit=crop&w=800&q=80"
                  alt="Mechanic working on a truck tire"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="iron-display text-2xl sm:text-3xl mb-4">
                  THE FLEET
                </h2>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  Four standard flatbeds and one heavy-duty unit. Every truck is GPS-tracked and carries a full roadside assistance kit: jump pack, air compressor, fuel can, coolant, and a professional lockout set.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed">
                  Trucks are inspected weekly and rotated through service on a 90-day cycle. When you call, the dispatcher sees which truck is closest to your location and sends it. No guessing, no "let me check who's available."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder credibility strip */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-16 h-16 bg-brass flex items-center justify-center mx-auto mb-6">
              <span className="font-display text-steel-deep text-2xl font-bold leading-none">LT</span>
            </div>
            <p className="font-sans text-concrete text-xs uppercase tracking-[0.22em] mb-3">
              Owner-Operated Since 2008
            </p>
            <h3 className="iron-display text-2xl sm:text-3xl mb-4">
              1,847 TOWS LOGGED. SAME PHONE NUMBER.
            </h3>
            <p className="font-body text-concrete text-sm max-w-lg mx-auto mb-8 leading-relaxed">
              The same person who started this company still answers the dispatch line, trains every driver, and inspects every truck. That has not changed in seventeen years.
            </p>
            <a href="tel:+12565390017" className="iron-btn justify-center">
              <Phone size={16} />
              (256) 539-0017
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brass py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-semibold uppercase mb-4">
              QUESTIONS ABOUT THE TEAM?
            </h2>
            <p className="font-body text-steel-deep/80 text-base mb-8">
              The owner answers the phone. Ask anything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+12565390017"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-steel-deep text-bone font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-mid transition-colors"
              >
                <Phone size={14} />
                Call Us
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-steel-deep text-steel-deep font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-deep/10 transition-colors"
              >
                Send a Message <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
