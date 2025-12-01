import { useState } from 'react'
import './BookingForm.css'

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    master: '',
    date: '',
    time: '',
    comment: ''
  })

  const services = [
    { id: 1, name: 'Женская стрижка', duration: '1.5 часа' },
    { id: 2, name: 'Мужская стрижка', duration: '1 час' },
    { id: 3, name: 'Окрашивание волос', duration: '3 часа' },
    { id: 4, name: 'Маникюр', duration: '1.5 часа' },
    { id: 5, name: 'Педикюр', duration: '2 часа' },
    { id: 6, name: 'Макияж', duration: '1.5 часа' },
  ]

  const masters = [
    { id: 1, name: 'Анна Петрова', specialty: 'Стилист' },
    { id: 2, name: 'Мария Иванова', specialty: 'Визажист' },
    { id: 3, name: 'Елена Сидорова', specialty: 'Мастер ногтевого сервиса' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Запись отправлена:', formData)
    alert('Запись успешно отправлена! Мы свяжемся с вами для подтверждения.')
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      master: '',
      date: '',
      time: '',
      comment: ''
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Имя *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Ваше имя"
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Телефон *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+7 (999) 123-45-67"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="email@example.com"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="service">Услуга *</label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Выберите услугу</option>
            {services.map(service => (
              <option key={service.id} value={service.id}>
                {service.name} ({service.duration})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="master">Мастер</label>
          <select
            id="master"
            name="master"
            value={formData.master}
            onChange={handleChange}
          >
            <option value="">Любой доступный</option>
            {masters.map(master => (
              <option key={master.id} value={master.id}>
                {master.name} ({master.specialty})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Дата *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Время *</label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="comment">Комментарий</label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Дополнительные пожелания..."
          rows="3"
        />
      </div>

      <div className="form-submit">
        <button type="submit" className="btn">
          Записаться на прием
        </button>
        <p className="form-note">
          * Обязательные поля. После отправки формы наш администратор свяжется с вами для подтверждения записи.
        </p>
      </div>
    </form>
  )
}

export default BookingForm