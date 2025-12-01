import MasterCard from '../components/MasterCard'

function Masters() {
  const masters = [
    {
      id: 1,
      name: 'Анна Петрова',
      specialty: 'Топ-стилист',
      experience: 8,
      skills: ['Стрижки', 'Окрашивание', 'Укладки'],
      rating: 4.9,
      image: '/masters/anna.jpg'
    },
    {
      id: 2,
      name: 'Мария Иванова',
      specialty: 'Визажист-профессионал',
      experience: 6,
      skills: ['Макияж', 'Брови', 'Ресницы'],
      rating: 4.8,
      image: '/masters/maria.jpg'
    },
    {
      id: 3,
      name: 'Елена Сидорова',
      specialty: 'Мастер ногтевого сервиса',
      experience: 10,
      skills: ['Маникюр', 'Педикюр', 'Наращивание'],
      rating: 5.0,
      image: '/masters/elena.jpg'
    },
  ]

  return (
    <div className="masters-page">
      <div className="hero-small">
        <div className="container">
          <h1>Наши мастера</h1>
          <p>Профессионалы с большим опытом и любовью к своему делу</p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="masters-grid">
            {masters.map(master => (
              <MasterCard key={master.id} master={master} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Masters