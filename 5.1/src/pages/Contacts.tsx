import { useState } from 'react'

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Спасибо за сообщение! Мы свяжемся с вами скоро!')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div>
      <h1 className="mb-4" style={{ color: '#b13b3b' }}>Контакты</h1>
      
      <div className="row">
        <div className="col-md-5">
          <div className="card p-4 mb-4" style={{ 
            backgroundColor: '#fff0f0', 
            border: '2px solid #ffb6c1',
            borderRadius: '12px'
          }}>
            <h3 style={{ color: '#d44c4c' }}>Свяжитесь с нами</h3>
            <p><strong>📞 Телефон:</strong> +7 (999) 123-45-67</p>
            <p><strong>✉️ Email:</strong> bestofthebest@mail.ru</p>
            <p><strong>📍 Адрес:</strong> г. KissLoveodsk, ул. Cool, д. 1</p>
            <p><strong>⏰ Часы работы:</strong> Пн-Пт, 10:00 - 11:00</p>
          </div>
        </div>
        
        <div className="col-md-7">
          <div className="card p-4" style={{ 
            backgroundColor: '#ffe4e4', 
            border: '2px solid #ffb6c1',
            borderRadius: '12px'
          }}>
            <h3 style={{ color: '#d44c4c' }}>Напишите нам</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" style={{ color: '#b13b3b' }}>Ваше имя</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ border: '2px solid #ffb6c1' }}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label" style={{ color: '#b13b3b' }}>Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{ border: '2px solid #ffb6c1' }}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label" style={{ color: '#b13b3b' }}>Сообщение</label>
                <textarea
                  className="form-control"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  style={{ border: '2px solid #ffb6c1' }}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn w-100" style={{ 
                backgroundColor: '#ffb6c1', 
                borderColor: '#d44c4c',
                color: '#b13b3b'
              }}>
                Отправить
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contacts