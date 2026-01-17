import './style.css'

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
})

function setupCrystallineRefraction() {
  const canvas = document.getElementById('crystalline-canvas')
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect()
    canvas.width = rect.width * 0.45
    canvas.height = rect.height
  }
  
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
  
  let time = 0
  let lastTime = 0

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  }

  function animate(timestamp) {
    if (!lastTime) lastTime = timestamp
    const deltaTime = timestamp - lastTime
    lastTime = timestamp
    time += deltaTime * 0.08

    const width = canvas.width
    const height = canvas.height
    
    ctx.clearRect(0, 0, width, height)

    const spacing = 28
    const cols = Math.ceil(width / spacing) + 2
    const rows = Math.ceil(height / spacing) + 2
    
    const cycleLength = width * 1.1
    const waveX = (time * 1.8) % cycleLength - width * 0.05
    const waveWidth = 60

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * spacing
        const y = row * spacing
        
        const distToWave = Math.abs(x - waveX)
        
        let waveIntensity = 0
        if (distToWave < waveWidth) {
          waveIntensity = 1 - (distToWave / waveWidth)
          waveIntensity = waveIntensity * waveIntensity
        }
        
        const fadeStart = width * 0.25
        let baseOpacity = x < fadeStart ? (x / fadeStart) : 1
        
        const finalOpacity = baseOpacity * (0.1 + waveIntensity * 0.9)
        
        const size = 1.5 + waveIntensity * 3
        
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 108, 75, ${finalOpacity})`
        ctx.fill()
      }
    }

    requestAnimationFrame(animate)
  }

  requestAnimationFrame(animate)
}

function setupFloatingGrid() {
  const canvas = document.getElementById('grid-canvas')
  if (!canvas) return

  const container = canvas.parentElement
  const ctx = canvas.getContext('2d')
  const dpr = window.devicePixelRatio || 1

  let dots = []
  const numDots = 50
  const connectionDistance = 100

  function resize() {
    const rect = container.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = rect.width + 'px'
    canvas.style.height = rect.height + 'px'
    ctx.scale(dpr, dpr)
    initDots(rect.width, rect.height)
  }
  
  function initDots(w, h) {
    dots = []
    for (let i = 0; i < numDots; i++) {
      dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2.5 + 1.5
      })
    }
  }

  resize()
  window.addEventListener('resize', resize)

  function animate() {
    const w = container.getBoundingClientRect().width
    const h = container.getBoundingClientRect().height
    
    ctx.clearRect(0, 0, w, h)

    dots.forEach(dot => {
      dot.x += dot.vx
      dot.y += dot.vy

      if (dot.x < 0 || dot.x > w) dot.vx *= -1
      if (dot.y < 0 || dot.y > h) dot.vy *= -1

      dot.x = Math.max(0, Math.min(w, dot.x))
      dot.y = Math.max(0, Math.min(h, dot.y))

      ctx.beginPath()
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 108, 75, 0.9)'
      ctx.fill()
    })

    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x
        const dy = dots[i].y - dots[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < connectionDistance) {
          const opacity = (1 - distance / connectionDistance) * 0.5
          ctx.beginPath()
          ctx.moveTo(dots[i].x, dots[i].y)
          ctx.lineTo(dots[j].x, dots[j].y)
          ctx.strokeStyle = `rgba(255, 108, 75, ${opacity})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
    }

    requestAnimationFrame(animate)
  }

  animate()
}

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  document.querySelectorAll('.slide-up, .slide-left, .slide-right').forEach(el => {
    observer.observe(el)
  })
}

document.addEventListener('DOMContentLoaded', () => {
  setupCrystallineRefraction()
  setupFloatingGrid()
  setupScrollAnimations()
})
