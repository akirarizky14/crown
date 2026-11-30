import { useSearchParams } from 'react-router-dom'
import '../../css/views/MobilList/MobilList.css'
import Footer from '../../components/Footer/Footer'
import CarCatalog from '../../components/CarCatalog/CarCatalog'

function MobilList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('kategori') || 'Semua'

  const setCategory = (category: string) => {
    if (category === 'Semua') {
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
