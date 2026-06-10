import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy and Terms | Lappdog Towing and Recovery</title>
        <meta name="description" content="Privacy policy and terms of service for Lappdog Towing and Recovery, Huntsville AL." />
      </Helmet>

      <main id="main" tabIndex={-1} className="bg-steel-deep min-h-screen pt-12 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-concrete text-xs uppercase tracking-wider hover:text-brass transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>

          <h1 className="iron-display text-3xl sm:text-4xl mb-10">
            PRIVACY & TERMS
          </h1>

          {/* Privacy */}
          <section className="mb-12">
            <h2 className="font-display text-bone text-xl uppercase font-semibold mb-4">
              Privacy Policy
            </h2>
            <div className="font-body text-concrete text-sm leading-relaxed space-y-4">
              <p>
                Lappdog Towing & Recovery ("we", "us") operates this website. This page describes how we collect, use, and protect your information.
              </p>
              <p>
                <strong className="text-bone">Information we collect:</strong> When you fill out our contact form, we collect your name, phone number, email address, and any details you provide about your vehicle and situation. We use this information to respond to your request and dispatch a tow truck if needed.
              </p>
              <p>
                <strong className="text-bone">Analytics:</strong> We use Google Analytics 4 to understand how visitors use this site. GA4 collects anonymized data about page views, device type, and general location. We do not sell or share this data with third parties for advertising purposes.
              </p>
              <p>
                <strong className="text-bone">Cookies:</strong> This site uses essential cookies to function and optional analytics cookies (GA4). You can decline analytics cookies through the cookie banner on your first visit.
              </p>
              <p>
                <strong className="text-bone">Data retention:</strong> Form submissions are retained for 90 days, then deleted. Analytics data is retained per Google's default settings.
              </p>
              <p>
                <strong className="text-bone">Contact:</strong> For privacy questions, call (256) 539-0017 or email info@lappdogtowing.com.
              </p>
            </div>
          </section>

          {/* Terms */}
          <section>
            <h2 className="font-display text-bone text-xl uppercase font-semibold mb-4">
              Terms of Service
            </h2>
            <div className="font-body text-concrete text-sm leading-relaxed space-y-4">
              <p>
                This website is operated by Lappdog Towing & Recovery. By using this site, you agree to the following terms.
              </p>
              <p>
                <strong className="text-bone">Service requests:</strong> Submitting a form on this site does not constitute a service agreement. Towing services are subject to availability, road conditions, and payment terms discussed at the time of dispatch.
              </p>
              <p>
                <strong className="text-bone">Pricing:</strong> Towing rates vary based on distance, vehicle type, time of day, and recovery conditions. We provide a verbal estimate before dispatching. Final pricing is confirmed on-site.
              </p>
              <p>
                <strong className="text-bone">Liability:</strong> Lappdog Towing & Recovery carries commercial liability insurance. We are responsible for damage caused by our equipment or personnel during the towing process. We are not responsible for pre-existing vehicle damage or mechanical failures.
              </p>
              <p>
                <strong className="text-bone">Modifications:</strong> We may update these terms at any time. Continued use of this site constitutes acceptance of the current terms.
              </p>
            </div>
          </section>

          <div className="mt-12 pt-8 border-t border-steel-light">
            <p className="font-sans text-concrete/60 text-xs">
              Last updated: April 2026
            </p>
          </div>
        </div>
      </main>
    </>
  )
}
