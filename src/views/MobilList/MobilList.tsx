import { useSearchParams } from 'react-router-dom'
import '../../css/views/MobilList/MobilList.css'
import Footer from '../../components/Footer/Footer'
import CarCatalog from '../../components/CarCatalog/CarCatalog'
import { ALL_CATEGORY } from '../../data/cars'

function MobilList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('kategori') || ALL_CATEGORY

  const setCategory = (category: string) => {
    if (category === ALL_CATEGORY) {
      searchParams.delete('kategori')
    } else {
      searchParams.set('kategori', category)
    }
    setSearchParams(searchParams)
  }

  return (
    <>
      <section className="container-mobillist">
        <div className="wrapper-mobillist">
          <CarCatalog category={activeCategory} onCategoryChange={setCategory} />
        </div>
      </section>
      <Footer />
    </>
  )
}

export default MobilList
