import bg_2 from "@/assets/bg_2.png"
import { IoMdClose } from "react-icons/io"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { GiDart, GiEightBall } from "react-icons/gi"
import {
  IoMusicalNotes,
  IoBasketball,
  IoFootball,
  IoPeople,
  IoSyncCircle,
  IoHandRight,
  IoHeart,
} from "react-icons/io5"
import { FaBowlingBall } from "react-icons/fa"

export function AboutModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 pt-8 sm:pt-12 md:pt-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div className="fixed inset-0 bg-black/70" />

      <motion.div
        className="relative z-10 w-full max-w-3xl overflow-hidden rounded-lg bg-[#181818] shadow-2xl"
        initial={{ opacity: 0, scale: 0.85, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ type: "spring", damping: 30, stiffness: 350 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero image */}
        <div className="relative aspect-video w-full overflow-hidden">
          <motion.img
            src={bg_2}
            alt="Corentin Agnelli"
            className="h-full w-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

          {/* Close */}
          <motion.button
            onClick={onClose}
            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818] text-foreground transition hover:bg-[#282828] sm:h-9 sm:w-9"
            whileHover={{ scale: 1.15, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <IoMdClose size={20} />
          </motion.button>

          {/* Title overlay */}
          <motion.div
            className="absolute right-4 bottom-4 left-4 sm:bottom-6 sm:left-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <p className="text-sm font-semibold tracking-wider text-primary uppercase">
              À propos
            </p>
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Corentin Agnelli
            </h2>
          </motion.div>
        </div>

        {/* Content */}
        <div className="px-4 pt-4 pb-6 sm:px-6 sm:pb-8">
          {/* Tags rapides */}
          <motion.div
            className="flex flex-wrap items-center gap-2 text-sm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <span className="font-semibold text-green-500">+20 ans</span>
            <span className="text-zinc-400">•</span>
            <span className="text-zinc-400">2005</span>
            <span className="text-zinc-400">•</span>
            <span className="rounded border border-zinc-500 px-1.5 py-0.5 text-xs text-zinc-400">
              STMG
            </span>
          </motion.div>

          {/* Two columns */}
          <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_220px] sm:gap-6">
            {/* Left: description */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                Créatif et passionné de musique, mais également doté d'un
                excellent relationnel, Corentin Agnelli a développé une solide
                culture musicale et cinématographique. Après l'obtention de son
                baccalauréat STMG, et fort de son intérêt pour le cinéma et la
                publicité, il s'est lancé avec des amis dans un projet de
                communication. Il y a conçu, produit et monté plusieurs vidéos,
                découvrant ainsi un véritable attrait pour ce domaine. En
                réfléchissant à un nouveau concept de communication autour d'une
                partie de billard entre amis, il prend conscience que le monde
                adulte s'avère bien plus complexe qu'il ne l'avait imaginé.
              </p>
            </motion.div>

            {/* Right: metadata */}
            <motion.div
              className="space-y-4 text-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <div>
                <span className="text-zinc-500">Langues : </span>
                <span className="text-zinc-300">Anglais A2, Espagnol A1</span>
              </div>
              <div>
                <span className="text-zinc-500">Qualités : </span>
                <span className="text-zinc-300">
                  Travail en équipe, adaptabilité, diplomatie, empathie
                </span>
              </div>
            </motion.div>
          </div>

          {/* Centres d'intérêt */}
          <motion.div
            className="mt-8 grid gap-4 sm:grid-cols-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {/* Musique */}
            <div className="rounded-md border border-zinc-700/50 bg-zinc-800/30 p-4">
              <div className="mb-3 flex items-center gap-2">
                <IoMusicalNotes className="text-lg text-primary" />
                <h4 className="text-sm font-bold text-white sm:text-base">
                  Musique
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Rock", "Jazz", "Rap FR", "Rap US", "Classique"].map(
                  (genre, i) => (
                    <motion.span
                      key={genre}
                      className="rounded-full bg-zinc-700/50 px-3 py-1 text-xs text-zinc-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.6 + i * 0.05,
                        type: "spring",
                        stiffness: 400,
                      }}
                    >
                      {genre}
                    </motion.span>
                  )
                )}
              </div>
            </div>

            {/* Sport */}
            <div className="rounded-md border border-zinc-700/50 bg-zinc-800/30 p-4">
              <div className="mb-3 flex items-center gap-2">
                <IoBasketball className="text-lg text-primary" />
                <h4 className="text-sm font-bold text-white sm:text-base">
                  Sport
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Basketball", icon: <IoBasketball /> },
                  { label: "Football", icon: <IoFootball /> },
                  { label: "Pétanque", icon: <FaBowlingBall /> },
                  { label: "Billard", icon: <GiEightBall /> },
                  { label: "Fléchettes", icon: <GiDart /> },
                ].map((sport, i) => (
                  <motion.span
                    key={sport.label}
                    className="flex items-center gap-1.5 rounded-full bg-zinc-700/50 px-3 py-1 text-xs text-zinc-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.6 + i * 0.05,
                      type: "spring",
                      stiffness: 400,
                    }}
                  >
                    <span className="text-primary">{sport.icon}</span>
                    {sport.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
          >
            <h4 className="mb-3 text-sm font-bold text-white sm:text-base">
              Soft Skills
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Travail d'équipe", icon: <IoPeople size={22} /> },
                { label: "Adaptabilité", icon: <IoSyncCircle size={22} /> },
                { label: "Diplomatie", icon: <IoHandRight size={22} /> },
                { label: "Empathie", icon: <IoHeart size={22} /> },
              ].map((skill, i) => (
                <motion.div
                  key={skill.label}
                  className="flex flex-col items-center gap-1.5 rounded-md border border-zinc-700/50 bg-zinc-800/30 p-3 text-center"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08, duration: 0.4 }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: "rgba(255,255,255,0.2)",
                  }}
                >
                  <span className="text-primary">{skill.icon}</span>
                  <span className="text-xs text-zinc-300">{skill.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
