import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Регистрируем плагин ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

const Products = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const titleRef = useRef<HTMLHeadingElement | null>(null)

  const products = [
    { id: 1, name: 'Умный виджет', price: '500 ₽', description: 'Интерактивный виджет для вашего сайта', color: '#ffe4e4' },
    { id: 2, name: 'Аналитика Pro', price: '1500 ₽', description: 'Сбор и анализ данных в реальном времени', color: '#fff0f0' },
    { id: 3, name: 'Дизайн-пакет', price: '800 ₽', description: 'Готовые стили и компоненты', color: '#ffe4e4' },
    { id: 4, name: 'Поддержка 24/7', price: '300 ₽/мес', description: 'Круглосуточная техническая поддержка', color: '#fff0f0' }
  ]

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(titleRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }
      )
    }

    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card,
          { opacity: 0, y: 50, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: index * 0.15,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 60%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Очистка ScrollTrigger при размонтировании
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const onCardHover = (index: number) => {
    const card = cardsRef.current[index]
    if (card) {
      gsap.to(card, { 
        scale: 1.03, 
        boxShadow: '0 10px 20px rgba(0,0,0,0.15)', 
        duration: 0.3,
        ease: "power2.out"
      })
    }
  }

  const onCardLeave = (index: number) => {
    const card = cardsRef.current[index]
    if (card) {
      gsap.to(card, { 
        scale: 1, 
        boxShadow: 'none', 
        duration: 0.3 
      })
    }
  }

  const onButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2 })
  }

  const onButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })
  }

  const setCardRef = (index: number) => (el: HTMLDivElement | null) => {
    cardsRef.current[index] = el
  }

  return (
    <div>
      <h1 ref={titleRef} className="mb-4" style={{ color: '#b13b3b' }}>Наши услуги</h1>
      <p className="lead mb-4">Выберите то, что подходит именно вам!</p>
      
      <div className="row">
        {products.map((product, index) => (
          <div 
            key={product.id} 
            className="col-md-6 mb-4"
          >
            <div 
              ref={setCardRef(index)}
              className="card p-3" 
              onMouseEnter={() => onCardHover(index)}
              onMouseLeave={() => onCardLeave(index)}
              style={{ 
                backgroundColor: product.color,
                border: '2px solid #ffb6c1',
                borderRadius: '12px',
                height: '100%',
                transition: 'box-shadow 0.3s'
              }}
            >
              <h3 style={{ color: '#d44c4c' }}>{product.name}</h3>
              <p className="display-6" style={{ color: '#b13b3b', fontWeight: 'bold' }}>
                {product.price}
              </p>
              <p>{product.description}</p>
              <button 
                className="btn mt-auto" 
                onMouseEnter={onButtonHover}
                onMouseLeave={onButtonLeave}
                style={{ 
                  backgroundColor: '#ffb6c1', 
                  borderColor: '#d44c4c',
                  color: '#b13b3b',
                  transition: 'transform 0.2s'
                }}
              >
                Заказать
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products