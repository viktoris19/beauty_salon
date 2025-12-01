import BookingForm from '../components/BookingForm'

function Booking() {
  return (
    <div className="booking-page">
      <div className="hero-small">
        <div className="container">
          <h1>Онлайн запись</h1>
          <p>Запишитесь на удобное время без ожидания</p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="booking-info">
            <div className="info-card">
              <h3>📞 Телефон для записи</h3>
              <p>+7 (999) 123-45-67</p>
            </div>
            <div className="info-card">
              <h3>🕒 Часы работы</h3>
              <p>Пн-Пт: 9:00 - 21:00</p>
              <p>Сб-Вс: 10:00 - 20:00</p>
            </div>
            <div className="info-card">
              <h3>📍 Адрес</h3>
              <p>г. Москва, ул. Красоты, 1</p>
              <p>Метро "Красивое"</p>
            </div>
          </div>
          
          <BookingForm />
        </div>
      </section>
      
      <style jsx>{`
        .booking-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 50px;
        }
        .info-card {
          background: white;
          padding: 25px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          text-align: center;
        }
        .info-card h3 {
          margin-bottom: 15px;
          color: #2c3e50;
        }
        .info-card p {
          margin: 5px 0;
          color: #666;
        }
      `}</style>
    </div>
  )
}

export default Booking