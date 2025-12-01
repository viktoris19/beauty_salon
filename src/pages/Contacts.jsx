import ContactForm from '../components/ContactForm'

function Contacts() {
  return (
    <div className="contacts-page">
      <div className="hero-small">
        <div className="container">
          <h1>Контакты</h1>
          <p>Свяжитесь с нами удобным для вас способом</p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="contacts-grid">
            <div className="contact-info">
              <h2>Наши контакты</h2>
              
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h3>Адрес</h3>
                  <p>г. Москва, ул. Красоты, 1</p>
                  <p>Метро "Красивое"</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h3>Телефоны</h3>
                  <p>+7 (999) 123-45-67</p>
                  <p>+7 (495) 987-65-43</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <p>info@beautysalon.ru</p>
                  <p>booking@beautysalon.ru</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div>
                  <h3>Часы работы</h3>
                  <p>Пн-Пт: 9:00 - 21:00</p>
                  <p>Сб-Вс: 10:00 - 20:00</p>
                </div>
              </div>
              
              <div className="social-links">
                <h3>Мы в соцсетях</h3>
                <div className="social-icons">
                  <a href="#" className="social-icon">Instagram</a>
                  <a href="#" className="social-icon">WhatsApp</a>
                  <a href="#" className="social-icon">Telegram</a>
                  <a href="#" className="social-icon">VK</a>
                </div>
              </div>
            </div>
            
            <div className="contact-form-wrapper">
              <h2>Написать нам</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      
      <section className="section">
        <div className="container">
          <div className="map-container">
            <h2>Как нас найти</h2>
            <div className="map-placeholder">
              <div style={{
                background: '#f0f0f0',
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '15px'
              }}>
                <p>Здесь будет карта</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <style jsx>{`
        .contacts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
        }
        .contact-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 30px;
          gap: 20px;
        }
        .contact-icon {
          font-size: 1.5rem;
          background: #f8f9fa;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .contact-item h3 {
          margin-bottom: 5px;
          color: #2c3e50;
        }
        .contact-item p {
          margin: 3px 0;
          color: #666;
        }
        .social-icons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        .social-icon {
          background: #e91e63;
          color: white;
          padding: 10px 20px;
          border-radius: 25px;
          transition: all 0.3s;
        }
        .social-icon:hover {
          background: #d81b60;
          transform: translateY(-2px);
        }
        @media (max-width: 992px) {
          .contacts-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}

export default Contacts