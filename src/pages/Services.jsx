import ServiceCard from '../components/ServiceCard'

function Services() {
  const services = [
    {
      id: 1,
      title: 'Стрижка и укладка',
      description: 'Профессиональная стрижка, укладка, консультация по уходу за волосами',
      price: 1500,
      icon: '✂️'
    },
    {
      id: 2,
      title: 'Окрашивание волос',
      description: 'Стойкое окрашивание, тонирование, мелирование, блондирование',
      price: 3000,
      icon: '🎨'
    },
    {
      id: 3,
      title: 'Маникюр',
      description: 'Аппаратный и классический маникюр, покрытие гель-лаком, дизайн',
      price: 1200,
      icon: '💅'
    },
    {
      id: 4,
      title: 'Педикюр',
      description: 'Медицинский и классический педикюр, уход за стопами',
      price: 1800,
      icon: '👣'
    },
    {
      id: 5,
      title: 'Макияж',
      description: 'Дневной, вечерний, свадебный макияж, уроки макияжа',
      price: 2500,
      icon: '💄'
    },
    {
      id: 6,
      title: 'SPA-процедуры',
      description: 'Уходовые процедуры для лица и тела, массаж, обертывания',
      price: 3500,
      icon: '🛁'
    },
  ]

  return (
    <div className="services-page">
      <div className="hero-small">
        <div className="container">
          <h1>Наши услуги</h1>
          <p>Широкий спектр услуг для вашей красоты и ухода</p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
      
      <style jsx>{`
        .hero-small {
          background:#e91e63;
          color: white;
          padding: 80px 0;
          text-align: center;
        }
        .hero-small h1 {
          font-size: 3rem;
          margin-bottom: 15px;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        @media (max-width: 768px) {
          .hero-small h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  )
}

export default Services