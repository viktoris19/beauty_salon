import './ServiceCard.css'

function ServiceCard({ service }) {
  return (
    <div className="service-card">
      <div className="service-icon">
        {service.icon || '✨'}
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.description}</p>
      <div className="service-price">от {service.price} ₽</div>
      <div className="service-actions">
        <button className="btn btn-small">Подробнее</button>
        <button className="btn btn-small btn-secondary">Записаться</button>
      </div>
    </div>
  )
}

export default ServiceCard