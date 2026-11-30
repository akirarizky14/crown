import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../css/components/CarCatalog/CarCatalog.css'
import { ALL_CATEGORY, type Car } from '../../data/cars'
import { useCategories } from '../../data/categoryApi'
import { fetchCars } from '../../data/carApi'
import Skeleton from '../Skeleton/Skeleton'

function FuelIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 20V6a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v14M5 20h11M15 9h2l2 2v5a1 1 0 0 1-1 1h-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SeatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="6" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

interface CarCatalogProps {
  /** Active category; 'Semua' shows every car. */
  category: string
  onCategoryChange: (category: string) => void
  /** Show the "Cari mobil..." box (default true). */
  showSearch?: boolean
  /** Show at most this many cars. */
  limit?: number
}

/** Search, category filter, and grid of the fleet cars from the CRM. */
function CarCatalog({ category, onCategoryChange, showSearch = true, limit }: CarCatalogProps) {
  const [search, setSearch] = useState('')
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const categories = useCategories()

  useEffect(() => {
    fetchCars()
      .then(setCars)
      .catch(() => setCars([]))
      .finally(() => setLoading(false))
  }, [])

  const filteredCars = useMemo(() => {
    const matches = cars.filter((car) => {
      const matchCategory = category === ALL_CATEGORY || car.category === category
      const matchSearch = car.name.toLowerCase().includes(search.toLowerCase())
      return matchCategory && matchSearch
    })
    return limit === undefined ? matches : matches.slice(0, limit)
  }, [cars, category, search, limit])

  return (
    <div className="catalog-mobillist">
      {showSearch && (
        <div className="search-mobillist">
          <input
            type="text"
            placeholder="Cari mobil..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      <div className="filter-mobillist">
        {categories === null
          ? [80, 90, 84, 92, 104].map((w, i) => <Skeleton key={i} width={w} height={36} radius={999} />)
          : [ALL_CATEGORY, ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-mobillist ${category === cat ? 'is-active' : ''}`}
                onClick={() => onCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
      </div>

      <div className="grid-mobillist" aria-busy={loading}>
        {loading &&
          Array.from({ length: limit ?? 6 }, (_, i) => (
            <div key={i} className="card-mobillist card-mobillist-skeleton">
              <div className="image-card-mobillist">
                <Skeleton height="100%" radius={0} />
              </div>
              <div className="info-card-mobillist">
                <Skeleton width="70%" height={15} />
                <Skeleton width="25%" height={11} />
                <div className="spec-row-mobillist">
                  <Skeleton width={60} height={11} />
                  <Skeleton width={60} height={11} />
                </div>
              </div>
            </div>
          ))}
        {filteredCars.map((car) => (
          <Link to={`/mobil/${car.slug}`} className="card-mobillist" key={car.slug}>
            <div className="image-card-mobillist">
              <img src={car.image} alt={car.name} />
              <span className="badge-mobillist">{car.category}</span>
            </div>
            <div className="info-card-mobillist">
              <h3>{car.name}</h3>
              {car.year > 0 && <span className="year-mobillist">{car.year}</span>}
              <div className="spec-row-mobillist">
                {car.fuel && (
                  <span>
                    <FuelIcon /> {car.fuel}
                  </span>
                )}
                <span>
                  <SeatIcon /> {car.seats} Kursi
                </span>
              </div>
            </div>
          </Link>
        ))}
        {!loading && filteredCars.length === 0 && (
          <p className="empty-mobillist">Tidak ada mobil yang cocok dengan pencarianmu.</p>
        )}
      </div>
    </div>
  )
}

export default CarCatalog
