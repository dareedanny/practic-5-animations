import { useState, useRef, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import gsap from 'gsap'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Contacts from './pages/Contacts'
import Profile from './pages/Profile'
import './App.css'

// Интерфейс пропсов для виджета
interface NumberWidgetProps {
  initialValue: number;
}

// КОМПОНЕНТ ВИДЖЕТА (экспортируем для использования на других страницах)
export const NumberWidget: React.FC<NumberWidgetProps> = ({ initialValue }) => {
  const [value, setValue] = useState(initialValue);
  const widgetRef = useRef(null)

  const getButtonColor = (num: number): string => {
    if (num < 0) return 'btn-danger';
    if (num < 50) return 'btn-secondary';
    if (num < 100) return 'btn-primary';
    return 'btn-warning';
  };

  const transformValue = (num: number): string => {
    return `Результат: ${(num * 2.5 + 10).toFixed(2)}`;
  };

  const onMouseEnter = () => {
    gsap.to(widgetRef.current, { scale: 1.02, duration: 0.3, ease: "power2.out" })
  }

  const onMouseLeave = () => {
    gsap.to(widgetRef.current, { scale: 1, duration: 0.3 })
  }

  return (
    <div 
      ref={widgetRef}
      className="card p-3 m-2" 
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ 
        border: '2px solid #ffb6c1',
        borderRadius: '12px',               
        backgroundColor: '#fff0f0',          
        boxShadow: '0 4px 12px rgba(255, 182, 193, 0.3)',
        transition: 'transform 0.2s'
      }}
    >
      <h5 className="card-title">Виджет: {initialValue}</h5>

      <div className="mb-3">
        <input
          type="number"
          className="form-control"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          placeholder="Введите число"
          style={{
            border: '2px solid #ffb6c1',      
            borderRadius: '8px',
            backgroundColor: '#fff9f9'         
          }}
        />
      </div>

      <button
        className={`btn ${getButtonColor(value)} w-100`}
        style={{ 
          marginTop: '8px',
          borderRadius: '8px',
          fontWeight: 'bold'
        }}
      >
        Текущее значение: {value}
      </button>

      <p className="alert alert-info mt-2 p-2" style={{ 
        marginTop: '12px',
        backgroundColor: '#ffe4e4',         
        color: '#b13b3b',                   
        border: '2px solid #ffb6c1',
        borderRadius: '8px',
        textAlign: 'center',
        fontWeight: '500'
      }}>
        {transformValue(value)}
      </p>
    </div>
  );
};

// ГЛАВНЫЙ КОМПОНЕНТ APP С МАРШРУТИЗАЦИЕЙ
function App() {
  const navRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "bounce.out" }
    )
  }, [])

  const onLinkHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { scale: 1.1, duration: 0.2, ease: "power2.out" })
  }

  const onLinkLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })
  }

  return (
    <BrowserRouter>
      <div style={{ backgroundColor: '#fff9f9', minHeight: '100vh' }}>
        
        {/* НАВИГАЦИОННОЕ МЕНЮ */}
        <nav ref={navRef} className="navbar navbar-expand-lg" style={{ backgroundColor: '#ffe4e4', borderBottom: '2px solid #ffb6c1' }}>
          <div className="container">
            <a className="navbar-brand" href="/" style={{ color: '#b13b3b', fontWeight: 'bold' }}>
              Виджеты
            </a>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <NavLink 
                    to="/" 
                    className="nav-link"
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal',
                      display: 'inline-block',
                      transition: 'color 0.2s'
                    })}
                  >
                    Главная
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/about" 
                    className="nav-link"
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal',
                      display: 'inline-block'
                    })}
                  >
                    О нас
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/products" 
                    className="nav-link"
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal',
                      display: 'inline-block'
                    })}
                  >
                    Услуги
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/contacts" 
                    className="nav-link"
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal',
                      display: 'inline-block'
                    })}
                  >
                    Контакты
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/profile" 
                    className="nav-link"
                    onMouseEnter={onLinkHover}
                    onMouseLeave={onLinkLeave}
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal',
                      display: 'inline-block'
                    })}
                  >
                    Профиль
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* КОНТЕНТ СТРАНИЦ */}
        <div className="container py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App