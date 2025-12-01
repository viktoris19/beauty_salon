import Gallery from '../components/Gallery'

function GalleryPage() {
  return (
    <div className="gallery-page">
      <div className="hero-small">
        <div className="container">
          <h1>Галерея работ</h1>
          <p>Посмотрите результаты работы наших мастеров</p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <Gallery />
        </div>
      </section>
    </div>
  )
}

export default GalleryPage