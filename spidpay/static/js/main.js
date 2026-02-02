// Small UI enhancements
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({behavior:'smooth', block:'start'})
      }
    })
  })

  // Auto-collapse navbar on link click (bootstrap)
  const navLinks = document.querySelectorAll('.navbar-collapse .nav-link')
  const bsCollapse = document.querySelector('.navbar-collapse')
  if (bsCollapse && navLinks.length) {
    navLinks.forEach(link => link.addEventListener('click', () => {
      const collapse = new bootstrap.Collapse(bsCollapse, {toggle:false})
      collapse.hide()
    }))
  }

  // Initialize Bootstrap tooltips if available
  try {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl)
    })
  } catch (e) {
    // ignore if bootstrap not present
  }

  // Simple count-up animation for numeric elements with .count-up
  function animateCount(el, to, duration=900) {
    const start = 0
    const startTime = performance.now()
    function tick(now){
      const progress = Math.min((now - startTime) / duration, 1)
      const value = start + (to - start) * progress
      // display with thousand separators and no trailing zeros for integers
      const formatted = Number(value).toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 2})
      el.textContent = formatted
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  // Trigger count-ups when elements are visible
  const counters = document.querySelectorAll('.count-up')
  if (counters.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target
          const to = parseFloat(el.getAttribute('data-value')) || 0
          animateCount(el, to)
          io.unobserve(el)
        }
      })
    }, {threshold: 0.2})
    counters.forEach(c => io.observe(c))
  }
})
