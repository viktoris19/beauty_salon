import { useState } from 'react'
import Modal from './Modal'
import './Gallery.css'

function Gallery({ images }) {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = images || [
    { id: 1, url: '/gallery/1.jpg', category: 'Стрижки', title: 'Креативная стрижка' },
    { id: 2, url: '/gallery/2.jpg', category: 'Маникюр', title: 'Ногтевой дизайн' },
    { id: 3, url: '/gallery/3.jpg', category: 'Макияж', title: 'Вечерний макияж' },
    { id: 4, url: '/gallery/4.jpg', category: 'Уход', title: 'SPA-процедуры' },
    { id: 5, url: '/gallery/5.jpg', category: 'Окрашивание', title: 'Балаяж' },
    { id: 6, url: '/gallery/6.jpg', category: 'Наращивание', title: 'Ресницы' },
  ]

  return (
    <>
      <div className="gallery">
        {galleryImages.map((image) => (
          <div 
            key={image.id} 
            className="gallery-item"
            onClick={() => setSelectedImage(image)}
          >
            <img src={image.url} alt={image.title} />
            <div className="gallery-overlay">
              <div className="gallery-category">{image.category}</div>
              <div className="gallery-title">{image.title}</div>
            </div>
          </div>
        ))}
      </div>
      
      {selectedImage && (
        <Modal isOpen={true} onClose={() => setSelectedImage(null)}>
          <div className="modal-image">
            <img src={selectedImage.url} alt={selectedImage.title} />
            <div className="modal-caption">
              <h3>{selectedImage.title}</h3>
              <p>Категория: {selectedImage.category}</p>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}

export default Gallery