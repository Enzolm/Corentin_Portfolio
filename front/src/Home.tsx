import { useState } from "react"
import { Button } from "@/components/ui/button"
import corentin_photo from "@/assets/corentin_photo.svg"
import { useNavigate } from "react-router"
import embauche_photo from "@/assets/embauche.svg"
import { IoMdAddCircle } from "react-icons/io"
import { motion } from "framer-motion"
import Intro from "./components/Intro"

export function Home() {
  const [introFinish, setIntroFinish] = useState(false)
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleProfileClick = (profileId: string, route: string) => {
    setSelectedProfile(profileId)
    // Laisse le temps à l'animation de layout de démarrer avant de naviguer
    setTimeout(() => navigate(route), 600)
  }

  return (
    <>
      {introFinish ? (
        <motion.div
          className="flex min-h-svh items-center justify-center p-4 text-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="flex min-w-0 flex-col items-center justify-center gap-4 text-sm leading-loose"
            // Fade out les autres éléments quand un profil est sélectionné
            animate={
              selectedProfile
                ? { opacity: 0, scale: 0.95 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.4 }}
          >
            <p className="text-base sm:text-lg">Qui est-ce ?</p>
            <div className="flex flex-wrap items-center justify-center gap-4 align-middle sm:gap-6 md:gap-8">
              {/* Corentin CARD */}
              <div
                className="group relative flex flex-col items-center hover:cursor-pointer"
                onClick={() => handleProfileClick("corentin", "/mon-profile")}
              >
                <motion.div
                  className="relative h-28 w-28 overflow-hidden rounded-lg sm:h-36 sm:w-36 md:h-42.5 md:w-42.5"
                  layoutId="avatar-corentin"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 30,
                    mass: 1,
                  }}
                >
                  <img
                    className="h-full w-full object-cover"
                    src={corentin_photo}
                    alt="Corentin"
                  />
                  <div className="absolute inset-0 rounded-lg group-hover:shadow-[inset_0_0_0_4px_rgb(252,252,252)]"></div>
                </motion.div>
                <p className="mt-2 text-sm font-medium text-muted-foreground group-hover:text-foreground sm:text-lg md:text-2xl">
                  Corentin
                </p>
              </div>

              {/* Embauche CARD */}
              <div className="group relative flex flex-col items-center hover:cursor-pointer">
                <motion.div
                  className="relative h-28 w-28 overflow-hidden rounded-lg sm:h-36 sm:w-36 md:h-42.5 md:w-42.5"
                  layoutId="avatar-embauche"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 30,
                    mass: 1,
                  }}
                >
                  <img
                    className="h-full w-full object-cover"
                    src={embauche_photo}
                    alt="Image du profile Embauche"
                  />
                  <div className="absolute inset-0 rounded-lg group-hover:shadow-[inset_0_0_0_4px_rgb(252,252,252)]"></div>
                </motion.div>
                <p className="mt-2 text-sm font-medium text-muted-foreground group-hover:text-foreground sm:text-lg md:text-2xl">
                  Recherche d'emploi
                </p>
              </div>

              {/* Contact & CV CARD */}
              <div className="group relative flex flex-col items-center hover:cursor-pointer">
                <motion.div
                  className="relative h-28 w-28 overflow-hidden rounded-lg sm:h-36 sm:w-36 md:h-42.5 md:w-42.5"
                  layoutId="avatar-contact"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 30,
                    mass: 1,
                  }}
                >
                  <img
                    className="h-full w-full object-cover"
                    src={embauche_photo}
                    alt="Image du profile Embauche"
                  />
                  <div className="absolute inset-0 rounded-lg group-hover:shadow-[inset_0_0_0_4px_rgb(252,252,252)]"></div>
                </motion.div>
                <p className="mt-2 text-sm font-medium text-muted-foreground group-hover:text-foreground sm:text-lg md:text-2xl">
                  Me contacter
                </p>
              </div>

              {/* Ajouter un profil CARD */}
              <div className="group relative flex flex-col items-center hover:cursor-pointer">
                <div className="align-center relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-lg group-hover:bg-foreground sm:h-36 sm:w-36 md:h-42.5 md:w-42.5">
                  <IoMdAddCircle className="text-6xl text-muted-foreground sm:text-7xl md:text-[120px]" />
                </div>
                <p className="mt-2 text-sm font-medium text-muted-foreground group-hover:text-foreground sm:text-lg md:text-2xl">
                  Ajouter un profil
                </p>
              </div>
            </div>
            <button className="w-28 border-4 border-border text-xs sm:w-36 sm:text-sm md:w-42.5 md:text-base">
              Gerer les profils
            </button>
          </motion.div>
        </motion.div>
      ) : (
        <Intro onDone={() => setIntroFinish(true)} />
      )}
    </>
  )
}

export default Home
