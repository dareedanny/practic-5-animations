import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { NumberWidget } from '../App'

const Home = () => {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const widgetsRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    )
    
    gsap.fromTo(titleRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)", delay: 0.3 }
    )
    
    gsap.fromTo(widgetsRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, delay: 0.5 }
    )
  }, [])

  return (
    <div ref={containerRef}>
      <h1 ref={titleRef} className="mb-4" style={{ color: '#b13b3b' }}>Вэлком!</h1>
      <p className="lead mb-5">
        Это наше приложение с умными виджетами. Здесь вы можете поиграть с числами и посмотреть,
        как меняются цвета кнопок!
      </p>
      
      <h3 className="mb-3" style={{ color: '#d44c4c' }}>Наши виджеты</h3>
      <div ref={widgetsRef} className="row">
        <div className="col-md-6 col-lg-3 mb-3">
          <NumberWidget initialValue={1} />
        </div>
        <div className="col-md-6 col-lg-3 mb-3">
          <NumberWidget initialValue={100} />
        </div>
        <div className="col-md-6 col-lg-3 mb-3">
          <NumberWidget initialValue={123} />
        </div>
        <div className="col-md-6 col-lg-3 mb-3">
          <NumberWidget initialValue={444} />
        </div>
      </div>
    </div>
  )
}

export default Home