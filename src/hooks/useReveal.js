import { useEffect } from 'react'

// Adds .visible to elements with .reveal / .stagger / .profile-card
// when they scroll into view (drives reveal animations + rating bars)
export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    document
      .querySelectorAll('.reveal, .stagger, .profile-card')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
