import { useState, useEffect } from "react"
import logo_corentin from "@/assets/logo_corentin.svg"
import corentin_photo from "@/assets/corentin_photo.svg"
import { useNavigate } from "react-router"
import { motion } from "framer-motion"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [show, setShow] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setShow(currentScrollY < lastScrollY || currentScrollY === 0)
      setLastScrollY(currentScrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full bg-background transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex flex-nowrap items-center justify-between px-4 py-4 md:py-6">
        <img src={logo_corentin} alt="Logo texte Corentin" className="w-30" />

        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#about"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            A propos
          </a>
          <a
            href="#projects"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Projets
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Contact
          </a>

          <button
            className="flex items-center gap-2 rounded-lg px-3 py-1 transition-colors hover:border-foreground"
            onClick={() => navigate("/")}
          >
            {/* ✨ Même layoutId que sur la page Home → animation fluide */}
            <motion.div
              className="relative h-8 w-8 overflow-hidden rounded-lg"
              layoutId="avatar-corentin"
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 30,
                mass: 1,
              }}
            >
              <img
                src={corentin_photo}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <span className="block text-sm font-medium text-muted-foreground hover:text-foreground md:hidden">
              Profile
            </span>
          </button>
        </div>

        <button
          className="flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {isOpen && (
          <motion.div
            className="absolute top-full left-0 z-50 flex w-full flex-col items-center gap-4 bg-background py-4 shadow-md md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <a
              className="text-normal font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              A propos
            </a>
            <a
              className="text-normal font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              Projets
            </a>
            <a
              className="text-normal font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>

            <button
              className="flex items-center gap-2 rounded-lg px-3 py-1 transition-colors hover:border-foreground"
              onClick={() => {
                setIsOpen(false)
                navigate("/")
              }}
            >
              <span className="text-normal font-medium text-muted-foreground hover:text-foreground">
                Profile
              </span>
              {/* ✨ Avatar animé aussi en mobile */}
              <motion.div
                className="relative h-8 w-8 overflow-hidden rounded-lg"
                layoutId="avatar-corentin-mobile"
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 30,
                }}
              >
                <img
                  src={corentin_photo}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
