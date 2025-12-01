// src/pages/Home.jsx
import { Link } from 'react-router-dom'
import '../App.css'

function Home() {
  const services = [
    {
      id: 1,
      title: 'Парикмахерские услуги',
      description: 'Стрижки, окрашивание, укладки, лечение волос',
      icon: '💇‍♀️',
      features: ['Модные стрижки', 'Колорирование', 'Кератиновое выпрямление']
    },
    {
      id: 2,
      title: 'Маникюр и педикюр',
      description: 'Аппаратный маникюр, дизайн ногтей, уход за стопами',
      icon: '💅',
      features: ['Гель-лак', 'Наращивание', 'SPA-процедуры']
    },
    {
      id: 3,
      title: 'Косметология',
      description: 'Уход за лицом, чистки, пилинги, омолаживающие процедуры',
      icon: '✨',
      features: ['Чистка лица', 'Биоревитализация', 'Пилинги']
    }
  ]

  const advantages = [
    {
      title: 'Профессиональные мастера',
      description: 'Сертифицированные специалисты с опытом от 5 лет',
      icon: '👩‍🎓'
    },
    {
      title: 'Качественные материалы',
      description: 'Используем только премиальную косметику от мировых брендов',
      icon: '⭐'
    },
    {
      title: 'Стерильность и безопасность',
      description: 'Полное соблюдение санитарных норм, одноразовые инструменты',
      icon: '🧼'
    },
    {
      title: 'Удобное расположение',
      description: 'Центр города, удобная парковка, метро в 5 минутах',
      icon: '📍'
    },
    {
      title: 'Индивидуальный подход',
      description: 'Консультация перед процедурой, учет всех пожеланий',
      icon: '❤️'
    },
    {
      title: 'Доступные цены',
      description: 'Гибкая система скидок, акции, подарочные сертификаты',
      icon: '💎'
    }
  ]

  const masters = [
    {
      name: 'Анна Петрова',
      specialty: 'Топ-стилист',
      experience: '8 лет',
      image: '/masters/anna.jpg',
      quote: 'Красота в деталях, детали создаю я'
    },
    {
      name: 'Мария Иванова',
      specialty: 'Визажист-профессионал',
      experience: '6 лет',
      image: '/masters/maria.jpg',
      quote: 'Сделаю ваш образ неповторимым'
    },
    {
      name: 'Елена Сидорова',
      specialty: 'Мастер ногтевого сервиса',
      experience: '10 лет',
      image: '/masters/elena.jpg',
      quote: 'Идеальный маникюр - моя визитная карточка'
    }
  ]

  return (
    <div className="home">
      {/* Герой секция */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Идеальная красота <br />
              <span className="highlight">начинается здесь</span>
            </h1>
            <p className="hero-subtitle">
              Премиальный салон красоты в центре города, где каждая деталь создана для вашего комфорта
            </p>
            <div className="hero-buttons">
              <Link to="/booking" className="btn btn-primary">
                📅 Записаться онлайн
              </Link>
              <Link to="/services" className="btn btn-outline">
                ✨ Наши услуги
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">1500+</div>
                <div className="stat-label">Довольных клиентов</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Профессиональных услуг</div>
              </div>
              <div className="stat">
                <div className="stat-number">8</div>
                <div className="stat-label">Лет успешной работы</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Популярные услуги */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Популярные услуги</h2>
            <p className="section-subtitle">Мы предлагаем полный спектр услуг для вашей красоты</p>
          </div>
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>✓ {feature}</li>
                  ))}
                </ul>
                <Link to={`/services#${service.title}`} className="btn btn-small">
                  Подробнее
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-50">
            <Link to="/services" className="btn btn-secondary">
              Посмотреть все услуги →
            </Link>
          </div>
        </div>
      </section>

      {/* Наши преимущества */}
      <section className="section advantages-section bg-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Почему выбирают нас</h2>
            <p className="section-subtitle">Мы заботимся о каждом клиенте</p>
          </div>
          <div className="advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="advantage-card">
                <div className="advantage-icon">{advantage.icon}</div>
                <h3 className="advantage-title">{advantage.title}</h3>
                <p className="advantage-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Наши мастера */}
      <section className="section masters-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Наши мастера</h2>
            <p className="section-subtitle">Профессионалы с любовью к своему делу</p>
          </div>
          <div className="masters-grid">
            {masters.map((master, index) => (
              <div key={index} className="master-card">
                <div className="master-image">
                  <div className="master-avatar">
                    {master.image ? (
                      <img src={master.image} alt={master.name} />
                    ) : (
                      <div className="avatar-placeholder">
                        {master.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  <div className="master-badge">Опыт: {master.experience}</div>
                </div>
                <div className="master-info">
                  <h3 className="master-name">{master.name}</h3>
                  <p className="master-specialty">{master.specialty}</p>
                  <p className="master-quote">"{master.quote}"</p>
                  <Link to={`/masters#${master.name}`} className="btn btn-small">
                    Записаться
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-50">
            <Link to="/masters" className="btn btn-outline">
              Знакомьтесь со всеми мастерами →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA секция */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Готовы преобразиться?</h2>
            <p className="cta-text">
              Запишитесь на бесплатную консультацию и получите 10% скидку на первую процедуру
            </p>
            <div className="cta-buttons">
              <Link to="/booking" className="btn btn-primary btn-large">
                📞 Записаться на консультацию
              </Link>
              <Link to="/contacts" className="btn btn-outline btn-large">
                📍 Наши контакты
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Отзывы */}
      <section className="section reviews-section bg-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Отзывы клиентов</h2>
            <p className="section-subtitle">Что говорят о нас</p>
          </div>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="review-rating">★★★★★</div>
              <p className="review-text">
                Лучший салон в городе! Мастера - настоящие профессионалы. Всегда ухожу довольная!
              </p>
              <div className="review-author">
                <div className="author-name">Екатерина Смирнова</div>
                <div className="author-service">Клиент 3 года</div>
              </div>
            </div>
            <div className="review-card">
              <div className="review-rating">★★★★★</div>
              <p className="review-text">
                Спасибо мастеру Анне за идеальную стрижку! Уже год хожу только к ней.
              </p>
              <div className="review-author">
                <div className="author-name">Ольга Иванова</div>
                <div className="author-service">Клиент 2 года</div>
              </div>
            </div>
            <div className="review-card">
              <div className="review-rating">★★★★★</div>
              <p className="review-text">
                Чисто, уютно, профессионально. Рекомендую всем подругам!
              </p>
              <div className="review-author">
                <div className="author-name">Мария Петрова</div>
                <div className="author-service">Клиент 1 год</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home