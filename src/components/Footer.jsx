function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>BeautySalon</h3>
            <p>Ваша красота - наша страсть!</p>
          </div>
          <div className="footer-section">
            <h4>Контакты</h4>
            <p>📞 +7 (999) 123-45-67</p>
            <p>📍 г. Москва, ул. Красоты, 1</p>
            <p>🕒 Ежедневно 9:00 - 21:00</p>
          </div>
          <div className="footer-section">
            <h4>Социальные сети</h4>
            <div className="social-links">
              <a href="#">Instagram</a>
              <a href="#">WhatsApp</a>
              <a href="#">Telegram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 BeautySalon. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer