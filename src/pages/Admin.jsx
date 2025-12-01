import { useState } from 'react'

function Admin() {
  const [activeTab, setActiveTab] = useState('bookings')
  
  // Пример данных
  const bookings = [
    { id: 1, client: 'Иванова Мария', service: 'Маникюр', date: '2024-12-20', time: '14:00', status: 'confirmed' },
    { id: 2, client: 'Петров Иван', service: 'Стрижка', date: '2024-12-20', time: '16:30', status: 'pending' },
    { id: 3, client: 'Сидорова Анна', service: 'Окрашивание', date: '2024-12-21', time: '11:00', status: 'confirmed' },
  ]

  return (
    <div className="admin-page">
      <div className="container">
        <h1>Панель администратора</h1>
        
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Записи
          </button>
          <button 
            className={`tab-btn ${activeTab === 'masters' ? 'active' : ''}`}
            onClick={() => setActiveTab('masters')}
          >
            Мастера
          </button>
          <button 
            className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            Услуги
          </button>
          <button 
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            Аналитика
          </button>
        </div>
        
        {activeTab === 'bookings' && (
          <div className="tab-content">
            <div className="admin-header">
              <h2>Ближайшие записи</h2>
              <button className="btn">+ Новая запись</button>
            </div>
            
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Клиент</th>
                  <th>Услуга</th>
                  <th>Дата</th>
                  <th>Время</th>
                  <th>Статус</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td>#{booking.id}</td>
                    <td>{booking.client}</td>
                    <td>{booking.service}</td>
                    <td>{booking.date}</td>
                    <td>{booking.time}</td>
                    <td>
                      <span className={`status-badge status-${booking.status}`}>
                        {booking.status === 'confirmed' ? 'Подтверждена' : 'Ожидание'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-small">Изменить</button>
                      <button className="btn-small btn-secondary">Отменить</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {activeTab === 'masters' && (
          <div className="tab-content">
            <h2>Управление мастерами</h2>
            <p>Раздел в разработке</p>
          </div>
        )}
      </div>
      
      <style jsx>{`
        .admin-page {
          padding: 40px 0;
          min-height: calc(100vh - 200px);
        }
        .admin-tabs {
          display: flex;
          gap: 10px;
          margin: 30px 0;
          border-bottom: 2px solid #e0e0e0;
          padding-bottom: 5px;
        }
        .tab-btn {
          padding: 10px 25px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }
        .tab-btn.active {
          border-bottom-color: #e91e63;
          color: #e91e63;
          font-weight: 600;
        }
        .tab-content {
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
        }
        .admin-table th,
        .admin-table td {
          padding: 15px;
          text-align: left;
          border-bottom: 1px solid #e0e0e0;
        }
        .admin-table th {
          background: #f8f9fa;
          font-weight: 600;
          color: #2c3e50;
        }
        .status-badge {
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .status-confirmed {
          background: #d4edda;
          color: #155724;
        }
        .status-pending {
          background: #fff3cd;
          color: #856404;
        }
        .admin-table button {
          margin-right: 5px;
        }
      `}</style>
    </div>
  )
}

export default Admin