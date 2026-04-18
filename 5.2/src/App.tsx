import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Contacts from './pages/Contacts'
import Profile from './pages/Profile'
import './App.css'

interface NumberWidgetProps {
  initialValue: number;
}

// КОМПОНЕНТ ВИДЖЕТА
export const NumberWidget: React.FC<NumberWidgetProps> = ({ initialValue }) => {
  const [value, setValue] = useState(initialValue);

  const getButtonColor = (num: number): string => {
    if (num < 0) return 'btn-danger';
    if (num < 50) return 'btn-secondary';
    if (num < 100) return 'btn-primary';
    return 'btn-warning';
  };

  const transformValue = (num: number): string => {
    return `Результат: ${(num * 2.5 + 10).toFixed(2)}`;
  };

  return (
    <motion.div
      className="card p-3 m-2"
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      style={{ 
        border: '2px solid #ffb6c1',
        borderRadius: '12px',               
        backgroundColor: '#fff0f0',          
        boxShadow: '0 4px 12px rgba(255, 182, 193, 0.3)',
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

      <motion.button
        className={`btn ${getButtonColor(value)} w-100`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        style={{ 
          marginTop: '8px',
          borderRadius: '8px',
          fontWeight: 'bold'
        }}
      >
        Текущее значение: {value}
      </motion.button>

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
    </motion.div>
  );
};

// ГЛАВНЫЙ КОМПОНЕНТ APP С МАРШРУТИЗАЦИЕЙ
function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: '#fff9f9', minHeight: '100vh' }}>
        
        {/* НАВИГАЦИОННОЕ МЕНЮ */}
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="navbar navbar-expand-lg" 
          style={{ backgroundColor: '#ffe4e4', borderBottom: '2px solid #ffb6c1' }}
        >
          <div className="container">
            <motion.a 
              className="navbar-brand" 
              href="/" 
              style={{ color: '#b13b3b', fontWeight: 'bold', display: 'inline-block' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Виджеты
            </motion.a>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <NavLink 
                    to="/" 
                    className="nav-link"
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal'
                    })}
                  >
                    Главная
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/about" 
                    className="nav-link"
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal'
                    })}
                  >
                    О нас
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/products" 
                    className="nav-link"
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal'
                    })}
                  >
                    Услуги
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/contacts" 
                    className="nav-link"
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal'
                    })}
                  >
                    Контакты
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    to="/profile" 
                    className="nav-link"
                    style={({ isActive }) => ({ 
                      color: isActive ? '#b13b3b' : '#d44c4c', 
                      fontWeight: isActive ? 'bold' : 'normal'
                    })}
                  >
                    Профиль
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </motion.nav>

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