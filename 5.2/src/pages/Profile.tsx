import { useState } from 'react'

const Profile = () => {
  const [user, setUser] = useState({
    name: 'Даша Тимофеева',
    email: 'dasha@example.com',
    age: '21',
    city: 'СПБ'
  })
  
  const [isEditing, setIsEditing] = useState(false)

  const handleSave = () => {
    setIsEditing(false)
    alert('Данные сохранены!')
  }

  return (
    <div>
      <h1 className="mb-4" style={{ color: '#b13b3b' }}>Личный кабинет</h1>
      
      <div className="row">
        <div className="col-md-4">
          <div className="card p-4 text-center" style={{ 
            backgroundColor: '#fff0f0', 
            border: '2px solid #ffb6c1',
            borderRadius: '12px'
          }}>
            <div style={{ 
              width: '100px', 
              height: '100px', 
              backgroundColor: '#ffb6c1', 
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              fontSize: '48px'
            }}>
              😊
            </div>
            <h3 style={{ color: '#d44c4c' }}>{user.name}</h3>
            <p style={{ color: '#b13b3b' }}>{user.email}</p>
            <button 
              className="btn"
              onClick={() => setIsEditing(!isEditing)}
              style={{ 
                backgroundColor: '#ffb6c1', 
                borderColor: '#d44c4c',
                color: '#b13b3b'
              }}
            >
              {isEditing ? 'Отмена' : 'Редактировать'}
            </button>
          </div>
        </div>
        
        <div className="col-md-8">
          <div className="card p-4" style={{ 
            backgroundColor: '#ffe4e4', 
            border: '2px solid #ffb6c1',
            borderRadius: '12px'
          }}>
            <h3 style={{ color: '#d44c4c' }}>Информация о пользователе</h3>
            
            {isEditing ? (
              <form>
                <div className="mb-3">
                  <label className="form-label" style={{ color: '#b13b3b' }}>Имя</label>
                  <input
                    type="text"
                    className="form-control"
                    value={user.name}
                    onChange={(e) => setUser({...user, name: e.target.value})}
                    style={{ border: '2px solid #ffb6c1' }}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" style={{ color: '#b13b3b' }}>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={user.email}
                    onChange={(e) => setUser({...user, email: e.target.value})}
                    style={{ border: '2px solid #ffb6c1' }}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" style={{ color: '#b13b3b' }}>Возраст</label>
                  <input
                    type="number"
                    className="form-control"
                    value={user.age}
                    onChange={(e) => setUser({...user, age: e.target.value})}
                    style={{ border: '2px solid #ffb6c1' }}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" style={{ color: '#b13b3b' }}>Город</label>
                  <input
                    type="text"
                    className="form-control"
                    value={user.city}
                    onChange={(e) => setUser({...user, city: e.target.value})}
                    style={{ border: '2px solid #ffb6c1' }}
                  />
                </div>
                <button type="button" className="btn w-100" onClick={handleSave} style={{ 
                  backgroundColor: '#ffb6c1', 
                  borderColor: '#d44c4c',
                  color: '#b13b3b'
                }}>
                  Сохранить
                </button>
              </form>
            ) : (
              <div>
                <p><strong>Имя:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Возраст:</strong> {user.age} лет</p>
                <p><strong>Город:</strong> {user.city}</p>
                <p><strong>Дата регистрации:</strong> 20.02.2026</p>
                <p><strong>Статус:</strong> Активный пользователь</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile