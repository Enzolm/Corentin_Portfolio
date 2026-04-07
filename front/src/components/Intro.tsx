import { useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import CorentinLogo from "@/assets/logo_corentin.svg?react"

export default function Intro({ onDone }: { onDone: () => void }) {
  const controls = useAnimation()
  const glowControls = useAnimation()
  const overlayControls = useAnimation()

  useEffect(() => {
    async function runSequence() {
      await controls.start({
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        },
      })

      await new Promise((r) => setTimeout(r, 50))

      glowControls.start({
        scale: [1, 1.1, 1],
        opacity: [0.4, 0.7, 0.4],
        transition: {
          duration: 1.6,
          ease: "easeInOut",
        },
      })

      await controls.start({
        scale: 25,
        opacity: 0,
        transition: {
          duration: 1.8,
          ease: [0.4, 0, 0.2, 1],
        },
      })

      onDone()
    }

    runSequence()
  }, [])

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Glow propre */}
      <motion.div
        className="absolute h-70 w-150"
        style={{
          background:
            "radial-gradient(circle, rgba(229,9,20,0.25) 0%, transparent 70%)",
          filter: "blur(10px)",
        }}
        animate={glowControls}
      />

      {/* LOGO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={controls}
        style={{
          transformOrigin: "center",
          willChange: "transform",
        }}
      >
        <CorentinLogo
          style={{
            width: "clamp(320px, 50vw, 700px)",
            height: "auto",
            filter:
              "drop-shadow(0 0 25px rgba(229,9,20,0.9)) drop-shadow(0 0 80px rgba(229,9,20,0.4))",
          }}
        />
      </motion.div>

      {/* Flash léger */}
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={overlayControls}
      />
    </motion.div>
  )
}
