import { Link } from 'react-router-dom'
import Navigation from './Navigation'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          <div className="logo">
            <Link to="/">
              <h1>Beauty<span>Salon</span></h1>
            </Link>
          </div>
          <Navigation />
          <div className="header-actions">
            <Link to="/booking" className="btn">Записаться</Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header