const About = () => {
  return (
    <div>
      <h1 className="mb-4" style={{ color: '#b13b3b' }}>О компании</h1>
      
      <div className="row">
        <div className="col-md-6">
          <div className="card p-4" style={{ 
            backgroundColor: '#fff0f0', 
            border: '2px solid #ffb6c1',
            borderRadius: '12px'
          }}>
            <h3 style={{ color: '#d44c4c' }}>Кто мы?</h3>
            <p>Мы - команда разработчиков, создающих умные и красивые веб-приложения.</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-4" style={{ 
            backgroundColor: '#fff0f0', 
            border: '2px solid #ffb6c1',
            borderRadius: '12px'
          }}>
            <h3 style={{ color: '#d44c4c' }}>Наши ценности</h3>
            <ul>
              <li>Качество и надежность</li>
              <li>Красивый дизайн</li>
              <li>Удобство для пользователя</li>
              <li>Инновации</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="card mt-4 p-4" style={{ 
        backgroundColor: '#ffe4e4', 
        border: '2px solid #ffb6c1',
        borderRadius: '12px'
      }}>
        <h3 style={{ color: '#b13b3b' }}>Наша команда</h3>
        <p>Тимофеева Даша и Орлова Маша — единственные и неповторимые разработчики. 😊</p>
        <button className="btn" style={{ 
          backgroundColor: '#ffb6c1', 
          borderColor: '#d44c4c',
          color: '#b13b3b'
        }}>
          Узнать больше
        </button>
      </div>
    </div>
  )
}

export default About