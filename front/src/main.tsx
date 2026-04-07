import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Routes, Route, BrowserRouter, useLocation } from "react-router"
import { AnimatePresence } from "framer-motion"

import "./index.css"
import Home from "@/Home"
import { ThemeProvider } from "@/components/theme-provider"
import Profile from "@/Profile"

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/mon-profile" element={<Profile />} />
      </Routes>
    </AnimatePresence>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)
