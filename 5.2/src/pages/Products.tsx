import { motion } from 'framer-motion'

const Products = () => {
  const products = [
    { id: 1, name: 'Умный виджет', price: '500 ₽', description: 'Интерактивный виджет для вашего сайта', color: '#ffe4e4' },
    { id: 2, name: 'Аналитика Pro', price: '1500 ₽', description: 'Сбор и анализ данных в реальном времени', color: '#fff0f0' },
    { id: 3, name: 'Дизайн-пакет', price: '800 ₽', description: 'Готовые стили и компоненты', color: '#ffe4e4' },
    { id: 4, name: 'Поддержка 24/7', price: '300 ₽/мес', description: 'Круглосуточная техническая поддержка', color: '#fff0f0' }
  ]

  // Варианты анимации для карточек
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.1, duration: 0.5 }
    })
  }

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4"
        style={{ color: '#b13b3b' }}
      >
        Наши услуги
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="lead mb-4"
      >
        Выберите то, что подходит именно вам!
      </motion.p>
      
      <div className="row">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            className="col-md-6 mb-4"
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="card p-3"
              style={{ 
                backgroundColor: product.color,
                border: '2px solid #ffb6c1',
                borderRadius: '12px',
                height: '100%',
                cursor: 'pointer'
              }}
              whileHover={{ 
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                borderColor: '#d44c4c'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <h3 style={{ color: '#d44c4c' }}>{product.name}</h3>
              <p className="display-6" style={{ color: '#b13b3b', fontWeight: 'bold' }}>
                {product.price}
              </p>
              <p>{product.description}</p>
              <motion.button 
                className="btn mt-auto"
                style={{ 
                  backgroundColor: '#ffb6c1', 
                  borderColor: '#d44c4c',
                  color: '#b13b3b'
                }}
                whileHover={{ scale: 1.05, backgroundColor: '#ffc0cb' }}
                whileTap={{ scale: 0.95 }}
              >
                Заказать
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Products