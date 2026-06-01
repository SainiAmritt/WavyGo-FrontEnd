import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, ChevronDown } from 'lucide-react'
import { toast } from 'react-hot-toast'
import ScrollReveal from '../components/ScrollReveal'
import './TermsPage.css'

const sections = [
  {
    id: 'usage-policy',
    title: 'Usage Policy',
    content: [
      {
        text: 'WavyGo services are available to individuals who are at least 18 years of age and possess a valid government-issued identification document (Aadhaar, PAN, Driving License, or Passport). All riders must hold a valid driving license appropriate for the class of vehicle being rented.',
      },
      {
        text: 'Riders are responsible for the proper care and handling of rented vehicles during the entire rental period. This includes maintaining adequate fuel or charge levels, following all traffic laws, and returning the vehicle in the same condition as received, accounting for normal wear and tear.',
      },
      {
        callout: true,
        text: 'Prohibited uses include: racing, off-road driving (unless specified), sub-renting to third parties, riding under the influence of alcohol or drugs, and transporting hazardous materials.',
      },
      {
        text: 'Violation of usage policies may result in immediate termination of the rental agreement, forfeiture of the security deposit, and permanent suspension from the WavyGo platform. WavyGo reserves the right to track vehicle location during the rental period for safety and recovery purposes.',
      },
    ],
  },
  {
    id: 'booking-cancellation',
    title: 'Booking & Cancellation',
    content: [
      {
        text: 'Bookings can be made through the WavyGo website or mobile application. A confirmed booking is a binding agreement between the rider and the vehicle vendor, facilitated by WavyGo. Upon confirmation, riders receive a digital booking receipt with all relevant details including pickup location, time, and vehicle specifications.',
      },
      {
        callout: true,
        text: 'Free cancellation is available up to 24 hours before the scheduled pickup time. Cancellations made 12-24 hours prior receive a 50% refund. No refund is issued for cancellations within 6 hours of pickup.',
      },
      {
        text: 'In the event of a no-show (rider fails to pick up the vehicle within 1 hour of the scheduled time without prior communication), the booking is automatically cancelled and no refund is provided. WavyGo reserves the right to modify cancellation policies during peak seasons or special events with prior notice.',
      },
      {
        text: 'Extensions to active bookings can be requested through the app, subject to vehicle availability. Extended bookings are charged at the standard daily rate. Early returns are not eligible for partial refunds unless otherwise stated in the specific booking terms.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    content: [
      {
        text: 'WavyGo accepts multiple payment methods including UPI (Google Pay, PhonePe, Paytm), credit and debit cards (Visa, Mastercard, RuPay), net banking, and select digital wallets. All transactions are processed through PCI DSS-compliant payment gateways to ensure maximum security.',
      },
      {
        callout: true,
        text: 'A refundable security deposit of ₹500–₹2,000 (depending on vehicle category) is required at the time of booking. This deposit is refunded within 5–7 business days after successful vehicle return, subject to damage inspection.',
      },
      {
        text: 'Rental charges are calculated on a per-day basis. Pricing displayed on the platform includes all standard charges. Additional charges may apply for exceeding the daily kilometer limit (if applicable), late returns, fuel shortfall, or traffic violations incurred during the rental period.',
      },
      {
        text: 'WavyGo does not store any payment card details on its servers. All payment data is handled directly by our certified payment partners. In case of any payment disputes, riders must raise a ticket within 48 hours of the transaction through the support section.',
      },
    ],
  },
  {
    id: 'liability-insurance',
    title: 'Liability & Insurance',
    content: [
      {
        text: 'All vehicles listed on WavyGo come with basic third-party insurance coverage as mandated by Indian law. This coverage protects against claims from third parties for bodily injury or property damage caused during the rental period.',
      },
      {
        callout: true,
        text: 'Riders are personally liable for any damage to the rented vehicle beyond normal wear and tear. This includes scratches, dents, mechanical damage due to misuse, and any accessories or parts that are damaged or missing upon return.',
      },
      {
        text: 'In the event of an accident, riders must immediately: (1) Ensure safety of all parties involved, (2) Contact emergency services if needed, (3) Report the incident to WavyGo through the app or helpline within 30 minutes, (4) File a police report if required. Failure to report accidents promptly may void insurance coverage.',
      },
      {
        text: 'WavyGo offers optional comprehensive insurance add-ons at the time of booking, which can reduce rider liability for accidental damages. We strongly recommend all riders opt for comprehensive coverage, especially for long-duration rentals and motorcycles.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    content: [
      {
        text: 'WavyGo collects personal information including name, email address, phone number, government ID details, and driving license information for the purpose of identity verification, booking management, and safety compliance. We may also collect location data during active rentals for vehicle tracking and safety.',
      },
      {
        text: 'Your personal information is used to: provide and improve our services, process transactions, communicate booking details and updates, provide customer support, ensure platform safety and prevent fraud, and comply with legal obligations.',
      },
      {
        callout: true,
        text: 'WavyGo does not sell personal data to third parties. Information may be shared with: vehicle vendors (limited to booking fulfillment), payment processors, insurance partners, and law enforcement (when legally required).',
      },
      {
        text: 'We retain personal data for a period of 3 years from your last activity on the platform, or as required by applicable law. Riders can request data deletion by contacting support@wavygo.in. Upon account deletion, we will remove personal data within 30 days, except where retention is required for legal or regulatory compliance.',
      },
    ],
  },
]

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState(sections[0].id)
  const [expandedMobile, setExpandedMobile] = useState(sections[0].id)
  const sectionRefs = useRef({})

  useEffect(() => {
    const observers = []
    sections.forEach((section) => {
      const el = sectionRefs.current[section.id]
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section.id)
          }
        },
        { rootMargin: '-30% 0px -60% 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollToSection = (id) => {
    const el = sectionRefs.current[id]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const toggleMobileSection = (id) => {
    setExpandedMobile(expandedMobile === id ? null : id)
  }

  return (
    <div className="terms">
      <div className="container terms-layout">
        {/* Sidebar — Desktop */}
        <aside className="terms-sidebar">
          <h3 className="terms-sidebar-title">Contents</h3>
          <nav className="terms-sidebar-nav">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`terms-sidebar-link ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => scrollToSection(section.id)}
              >
                <span className="terms-sidebar-dot" />
                {section.title}
              </button>
            ))}
          </nav>
          <div className="terms-support-card">
            <Mail size={20} />
            <p>Need help understanding our policies?</p>
            <button
              className="btn btn-primary btn-sm"
              onClick={() =>
                toast.success("Support ticket created! We'll get back to you within 24 hours.")
              }
            >
              Contact Support
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="terms-content">
          <span className="badge badge-mint terms-effective">
            Effective January 1, 2026
          </span>
          <h1 className="terms-title">Terms & Conditions</h1>
          <p className="terms-intro">
            Please read these terms and conditions carefully before using the WavyGo
            platform. By accessing or using our services, you agree to be bound by these
            terms.
          </p>

          {/* Desktop — all sections visible */}
          <div className="terms-sections-desktop">
            {sections.map((section, sIdx) => (
              <ScrollReveal key={section.id}>
                <section
                  className="terms-section"
                  id={section.id}
                  ref={(el) => (sectionRefs.current[section.id] = el)}
                >
                  <div className="terms-section-header">
                    <span className="terms-section-number">{sIdx + 1}</span>
                    <h2>{section.title}</h2>
                  </div>
                  {section.content.map((block, bIdx) =>
                    block.callout ? (
                      <div className="terms-callout" key={bIdx}>
                        <p>{block.text}</p>
                      </div>
                    ) : (
                      <p key={bIdx} className="terms-paragraph">
                        {block.text}
                      </p>
                    )
                  )}
                </section>
              </ScrollReveal>
            ))}
          </div>

          {/* Mobile — accordion */}
          <div className="terms-sections-mobile">
            {sections.map((section, sIdx) => (
              <div
                className={`terms-accordion ${expandedMobile === section.id ? 'expanded' : ''}`}
                key={section.id}
                ref={(el) => {
                  if (window.innerWidth < 768) sectionRefs.current[section.id] = el
                }}
              >
                <button
                  className="terms-accordion-header"
                  onClick={() => toggleMobileSection(section.id)}
                  aria-expanded={expandedMobile === section.id}
                >
                  <div className="terms-accordion-left">
                    <span className="terms-section-number">{sIdx + 1}</span>
                    <h2>{section.title}</h2>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`terms-accordion-chevron ${expandedMobile === section.id ? 'rotated' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedMobile === section.id && (
                    <motion.div
                      className="terms-accordion-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      {section.content.map((block, bIdx) =>
                        block.callout ? (
                          <div className="terms-callout" key={bIdx}>
                            <p>{block.text}</p>
                          </div>
                        ) : (
                          <p key={bIdx} className="terms-paragraph">
                            {block.text}
                          </p>
                        )
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
