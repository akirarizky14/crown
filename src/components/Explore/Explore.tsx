import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../../css/components/Explore/Explore.css'
import CarCatalog from '../CarCatalog/CarCatalog'
import { ALL_CATEGORY } from '../../data/cars'

const HOME_CAR_LIMIT = 6

function Explore() {
  const [category, setCategory] = useState(ALL_CATEGORY)

  return (
    <section id="mobil-list" className="container-explore">
      <div className="wrapper-explore">
        <div className="title-explore">
          <h1 className="section-title">Sewa Sesuai Kebutuhanmu</h1>
          <span className="section-subtitle">Dari jalan-jalan kota sampai acara spesial, kami punya mobilnya</span>
        </div>
        <CarCatalog category={category} onCategoryChange={setCategory} showSearch={false} limit={HOME_CAR_LIMIT} />
        <div className="more-explore">
          <Link
            to={category === ALL_CATEGORY ? '/mobil' : `/mobil?kategori=${encodeURIComponent(category)}`}
            className="more-btn-explore"
          >
            Lihat Semua Mobil &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Explore
