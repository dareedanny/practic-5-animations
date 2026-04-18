import { motion } from 'framer-motion'
import { NumberWidget } from '../App'

const Home = () => {
  return (
    <div>
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-4"
        style={{ color: '#b13b3b' }}
      >
        Вэлком!
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="lead mb-5"
      >
      </motion.p>
      
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="mb-3"
        style={{ color: '#d44c4c' }}
      >
        Наши виджеты
      </motion.h3>
      
      <div className="row">
        {/* Виджеты с анимацией появления по очереди */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="col-md-6 col-lg-3 mb-3"
        >
          <NumberWidget initialValue={1} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="col-md-6 col-lg-3 mb-3"
        >
          <NumberWidget initialValue={100} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="col-md-6 col-lg-3 mb-3"
        >
          <NumberWidget initialValue={123} />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="col-md-6 col-lg-3 mb-3"
        >
          <NumberWidget initialValue={444} />
        </motion.div>
      </div>
    </div>
  )
}

export default Home