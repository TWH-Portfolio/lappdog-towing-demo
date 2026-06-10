import { Helmet } from 'react-helmet-async'
import { Phone, MapPin, Clock } from 'lucide-react'

const AREAS = [
  {
    name: 'Huntsville',
    detail: 'Home base. 1224 Putman Dr NW. Fastest response times across the city, Research Park to downtown.',
    avgResponse: '18 min',
    primary: true,
  },
  {
    name: 'Madison',
    detail: 'Hughes Road to County Line Road. Regular coverage of the US-72 corridor and Madison Boulevard.',
    avgResponse: '22 min',
    primary: true,
  },
  {
    name: 'Decatur',
    detail: 'South of the river. Point Mallard area, Beltline Road, and the 565/65 interchange.',
    avgResponse: '28 min',
    primary: false,
  },
  {
    name: 'Athens',
    detail: 'Limestone County coverage. US-72 and US-31 corridors through town.',
    avgResponse: '30 min',
    primary: false,
  },
  {
    name: 'Harvest',
    detail: 'North Huntsville and the 53/231 corridor. Bob Wade Lane, Jeff Road, and Harvest Square.',
    avgResponse: '20 min',
    primary: true,
  },
  {
    name: 'Meridianville',
    detail: 'US-231 north corridor. Meridianville Road to the Tennessee state line.',
    avgResponse: '24 min',
    primary: false,
  },
  {
    name: 'Hazel Green',
    detail: 'US-231 and Highway 53 junction. Northern Madison County coverage.',
    avgResponse: '26 min',
    primary: false,
  },
  {
    name: 'Owens Cross Roads',
    detail: 'US-431 south. Hampton Cove, Big Cove area, and the base of Monte Sano.',
    avgResponse: '25 min',
    primary: false,
  },
]

const HIGHWAYS = [
  'I-565 (east-west through Huntsville)',
  'US-72 (Madison to Huntsville to Scottsboro)',
  'US-231/431 (north-south through Madison County)',
  'Memorial Parkway (Research Park to south Huntsville)',
  'I-65 (Decatur to Athens corridor)',
]

export default function ServiceAreas() {
  return (
    <>
      <Helmet>
        <title>Service Areas | Lappdog Towing, Huntsville AL</title>
        <meta
          name="description"
          content="Lappdog Towing serves Huntsville, Madison, Decatur, Athens, Harvest, Meridianville, Hazel Green, and Owens Cross Roads. Average response: 18-30 minutes."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Coverage Area</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              THE TENNESSEE VALLEY.<br />
              ONE DISPATCH RADIUS.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              We cover Huntsville and the surrounding communities within a 35-mile radius. Response times below are averages based on the last 12 months of dispatch data.
            </p>
          </div>
        </section>

        {/* Areas grid */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AREAS.map((area) => (
                <div
                  key={area.name}
                  className={`bg-steel-mid border border-steel-light p-5 transition-all duration-200 hover:translate-y-[-2px] hover:border-l-2 hover:border-l-brass ${
                    area.primary ? 'border-l-2 border-l-brass' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={14} className="text-brass flex-shrink-0" />
                    <h3 className="font-display text-bone text-base font-semibold uppercase">
                      {area.name}
                    </h3>
                  </div>
                  <p className="font-body text-concrete text-xs leading-relaxed mb-3">
                    {area.detail}
                  </p>
                  <div className="flex items-center gap-1.5 font-sans text-brass text-xs uppercase tracking-wider">
                    <Clock size={12} />
                    <span>Avg. {area.avgResponse}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Highway coverage */}
        <section className="bg-steel-mid py-16 border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-2xl sm:text-3xl mb-8">
              HIGHWAY COVERAGE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HIGHWAYS.map((hwy) => (
                <div key={hwy} className="flex items-center gap-3 border-l-2 border-brass pl-4 py-2">
                  <span className="font-body text-bone text-sm">{hwy}</span>
                </div>
              ))}
            </div>
            <p className="font-body text-concrete text-sm mt-8 leading-relaxed max-w-2xl">
              Interstate breakdowns get priority dispatch. Our trucks are equipped with DOT-compliant lighting and traffic cones for safe roadside loading on high-speed corridors.
            </p>
          </div>
        </section>

        {/* Map embed (keyless) */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-2xl sm:text-3xl mb-8">
              FIND US
            </h2>
            <div className="aspect-[16/9] md:aspect-[21/9] bg-steel-mid overflow-hidden border border-steel-light">
              <iframe
                title="Lappdog Towing location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3274.5!2d-86.6104!3d34.7604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xcf6e5c9e9c9e5c6d!2sLappdog+Towing+%26+Recovery!5e0!3m2!1sen!2sus!4v1714200000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brass py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-semibold uppercase mb-4">
              IN OUR COVERAGE AREA?
            </h2>
            <p className="font-body text-steel-deep/80 text-base mb-8">
              Call the number. We will tell you the nearest truck and estimated arrival time.
            </p>
            <a
              href="tel:+12565390017"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-steel-deep text-bone font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-mid transition-colors"
            >
              <Phone size={14} />
              (256) 539-0017
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
