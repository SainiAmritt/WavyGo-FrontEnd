// ============================================================
// WavyGo — Available Vehicles Page
// ============================================================
// Filterable vehicle card grid with skeleton loading,
// location banner, and booking CTA sections.

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getVehicles } from '../services/vehicleService'
import SkeletonCard from '../components/SkeletonCard'
import ScrollReveal from '../components/ScrollReveal'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  MapPin,
  Star,
  Bike,
  Zap,
  CircleDot,
  Calendar,
  Search,
  ArrowRight,
} from 'lucide-react'
import './VehiclesPage.css'

// ── Constants ────────────────────────────────────────────────
const FILTER_TAGS = ['All', 'For Commute', 'Electric Vehicles', 'Weekend Getaway']

const TYPE_ICON_MAP = {
  Motorcycle: Bike,
  Electric: Zap,
  Scooter: CircleDot,
}

const TYPE_GRADIENT_CLASS = {
  Scooter: 'vehicles-card__image-area--scooter',
  Electric: 'vehicles-card__image-area--electric',
  Motorcycle: 'vehicles-card__image-area--motorcycle',
}

const STEPS = [
  {
    icon: Search,
    number: 'Step 1',
    title: 'Search',
    desc: 'Browse vehicles near you and pick one that fits your ride.',
  },
  {
    icon: Calendar,
    number: 'Step 2',
    title: 'Book',
    desc: 'Select dates, confirm your booking instantly.',
  },
  {
    icon: Bike,
    number: 'Step 3',
    title: 'Ride',
    desc: 'Pick up your ride and hit the road — simple as that.',
  },
]

// ── Animation Variants ───────────────────────────────────────
const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.06, ease: 'easeOut' },
  }),
  exit: { opacity: 0, y: -12, scale: 0.96, transition: { duration: 0.25 } },
}

// ── Vehicle Card ─────────────────────────────────────────────
const VehicleCard = ({ vehicle, index }) => {
  const IconComponent = TYPE_ICON_MAP[vehicle.type] || CircleDot
  const gradientClass = TYPE_GRADIENT_CLASS[vehicle.type] || ''
  const isElectric = vehicle.type === 'Electric'

  const handleBook = () => {
    if (vehicle.available) {
      toast('Booking flow coming soon! 🚀')
    }
  }

  return (
    <motion.div
      className={`vehicles-card ${!vehicle.available ? 'vehicles-card--unavailable' : ''}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      custom={index}
      layout
    >
      {/* Unavailable Overlay */}
      {!vehicle.available && (
        <div className="vehicles-card__unavailable-overlay">
          <span className="badge badge-danger">Currently Unavailable</span>
        </div>
      )}

      {/* Image Area */}
      <div className={`vehicles-card__image-area ${gradientClass}`}>
        <IconComponent size={64} strokeWidth={1.2} />
        <div className="vehicles-card__type-badge">
          {isElectric ? (
            <span className="badge badge-mint">
              <Zap size={12} /> Electric
            </span>
          ) : (
            <span className="vehicles-card__badge-grey">{vehicle.type}</span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="vehicles-card__body">
        <h3 className="vehicles-card__name">{vehicle.name}</h3>

        <div className="vehicles-card__rating">
          <Star size={16} fill="#F59E0B" color="#F59E0B" />
          <span className="vehicles-card__rating-value">{vehicle.rating}</span>
          <span className="vehicles-card__rating-count">
            ({vehicle.reviews} reviews)
          </span>
        </div>

        <div className="vehicles-card__footer">
          <div className="vehicles-card__price">
            ₹{vehicle.price}<span>/day</span>
          </div>
          <button
            className={`btn btn-primary btn-sm ${!vehicle.available ? 'btn-disabled' : ''}`}
            onClick={handleBook}
            disabled={!vehicle.available}
          >
            {vehicle.available ? 'Book Now' : 'Unavailable'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// ── Vehicles Page ────────────────────────────────────────────
const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  // Fetch vehicles on mount with 400ms skeleton delay
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getVehicles()
        // Show skeleton for at least 400ms
        await new Promise((resolve) => setTimeout(resolve, 400))
        setVehicles(data)
      } catch (err) {
        setError('Failed to load vehicles. Please try again.')
        toast.error('Could not fetch vehicles')
      } finally {
        setLoading(false)
      }
    }
    fetchVehicles()
  }, [])

  // Filter vehicles
  const filteredVehicles =
    activeFilter === 'All'
      ? vehicles
      : vehicles.filter((v) => v.tag === activeFilter)

  const handleFilterChange = (tag) => {
    setActiveFilter(tag)
  }

  const handleLocationAccess = () => {
    toast.success('Location access granted!')
  }

  return (
    <div className="vehicles-page">
      {/* ── 1. Location Banner ──────────────────────────── */}
      <section className="vehicles-location-banner">
        <div className="container vehicles-location-inner">
          <div className="vehicles-location-info">
            <MapPin size={18} />
            <span>Showing vehicles near your location</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={handleLocationAccess}>
            Allow Access
          </button>
        </div>
      </section>

      {/* ── 2. Filter Tags ──────────────────────────────── */}
      <section className="vehicles-filters">
        <div className="container">
          <div className="vehicles-filters-row">
            {FILTER_TAGS.map((tag) => (
              <button
                key={tag}
                className={`vehicles-filter-tag ${
                  activeFilter === tag ? 'vehicles-filter-tag--active' : ''
                }`}
                onClick={() => handleFilterChange(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Vehicle Cards Grid ───────────────────────── */}
      <section className="vehicles-grid-section">
        <div className="container">
          <div className="vehicles-grid">
            <AnimatePresence mode="wait">
              {loading ? (
                // Skeleton loading state
                Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={`skeleton-${i}`} />
                ))
              ) : error ? (
                // Error state
                <motion.div
                  className="vehicles-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key="error"
                >
                  <Search className="vehicles-empty__icon" />
                  <h3>Oops, something went wrong</h3>
                  <p>{error}</p>
                </motion.div>
              ) : filteredVehicles.length === 0 ? (
                // Empty state
                <motion.div
                  className="vehicles-empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key="empty"
                >
                  <Search className="vehicles-empty__icon" />
                  <h3>No vehicles found</h3>
                  <p>Try selecting a different filter to see more rides.</p>
                </motion.div>
              ) : (
                // Vehicle cards
                filteredVehicles.map((vehicle, i) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} index={i} />
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── 6. Book in 3 Simple Steps ───────────────────── */}
      <section className="vehicles-steps">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <h2>Book in 3 Simple Steps</h2>
              <p>Getting on the road has never been easier</p>
            </div>
          </ScrollReveal>

          <div className="vehicles-steps-grid">
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.15}>
                <div className="vehicles-step-card">
                  <div className="vehicles-step-icon">
                    <step.icon size={24} />
                  </div>
                  <div className="vehicles-step-number">{step.number}</div>
                  <h3 className="vehicles-step-title">{step.title}</h3>
                  <p className="vehicles-step-desc">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. CTA Banner ───────────────────────────────── */}
      <section className="vehicles-cta">
        <div className="container">
          <ScrollReveal>
            <div className="vehicles-cta-inner">
              <h2>Own a bike? List it on WavyGo</h2>
              <p>
                Turn your idle bike into income. Join our growing host community today.
              </p>
              <Link to="/dashboard" className="btn btn-white btn-lg">
                Become a Host <ArrowRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

export default VehiclesPage
