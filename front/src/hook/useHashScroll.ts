import { useEffect } from "react"
import { useLocation } from "react-router"

export function useHashScroll() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return

    // Petit délai pour laisser le DOM se rendre
    const timeout = setTimeout(() => {
      const element = document.querySelector(hash)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 100)

    return () => clearTimeout(timeout)
  }, [hash])
}
