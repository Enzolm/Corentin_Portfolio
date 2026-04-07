import { useState, useEffect } from "react"
import { useHashScroll } from "@/hook/useHashScroll"
import bg_1 from "@/assets/bg_1.png"
import Navbar from "@/components/Navbar"
import {
  IoMdPlay,
  IoMdInformationCircleOutline,
  IoMdClose,
} from "react-icons/io"
import { IoCheckmark, IoThumbsUp } from "react-icons/io5"
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion"
import { useRef } from "react"
import { AboutModal } from "./About"

// --- Types ---
interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  images?: string[]
  videoUrl?: string
  year: string
  duration: string
  tags: string[]
  techStack: string[]
  role: string
}

// --- Données fictives ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Portfolio Netflix",
    description: "Site portfolio style Netflix en React + Tailwind CSS.",
    longDescription:
      "Conception et développement d'un portfolio interactif reprenant les codes visuels de Netflix. Navigation fluide, animations soignées et responsive design pour une expérience utilisateur optimale sur tous les supports. Le projet inclut un système de routing dynamique, des composantes réutilisables et une architecture modulaire.",
    image: bg_1,
    images: [bg_1, bg_1, bg_1],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    year: "2024",
    duration: "3 mois",
    tags: ["React", "Tailwind", "Portfolio"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "React Router"],
    role: "Développeur Front-end",
  },
  {
    id: 2,
    title: "E-commerce App",
    description: "Boutique en ligne full-stack avec panier et paiement.",
    longDescription:
      "Développement complet d'une plateforme e-commerce avec gestion de produits, panier d'achat, système de paiement Stripe et tableau de bord administrateur.",
    image: bg_1,
    images: [bg_1, bg_1],
    year: "2024",
    duration: "4 mois",
    tags: ["Full-stack", "E-commerce", "Stripe"],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Prisma"],
    role: "Développeur Full-stack",
  },
  {
    id: 3,
    title: "Dashboard Analytics",
    description: "Tableau de bord interactif avec graphiques temps réel.",
    longDescription:
      "Création d'un dashboard de visualisation de données en temps réel avec des graphiques interactifs, filtres dynamiques et export de rapports.",
    image: bg_1,
    images: [bg_1],
    year: "2023",
    duration: "2 mois",
    tags: ["Data", "Dashboard", "Charts"],
    techStack: ["React", "D3.js", "Chart.js", "Firebase"],
    role: "Développeur Front-end",
  },
  {
    id: 4,
    title: "App Mobile Fitness",
    description: "Application React Native de suivi d'entraînements.",
    longDescription:
      "Application mobile cross-platform pour le suivi d'entraînements sportifs avec programmes personnalisés, historique des sessions et statistiques de progression.",
    image: bg_1,
    images: [bg_1, bg_1],
    year: "2023",
    duration: "5 mois",
    tags: ["Mobile", "React Native", "Fitness"],
    techStack: ["React Native", "Expo", "Firebase", "Redux"],
    role: "Développeur Mobile",
  },
  {
    id: 5,
    title: "API Microservices",
    description: "Architecture microservices avec Node.js et Docker.",
    longDescription:
      "Conception d'une architecture microservices avec gateway API, message broker et containerisation Docker. Mise en place de CI/CD et monitoring.",
    image: bg_1,
    year: "2022",
    duration: "6 mois",
    tags: ["Backend", "Docker", "Microservices"],
    techStack: ["Node.js", "Docker", "RabbitMQ", "MongoDB", "Kubernetes"],
    role: "Développeur Back-end",
  },
  {
    id: 6,
    title: "Chatbot IA",
    description: "Assistant conversationnel avec intégration OpenAI.",
    longDescription:
      "Développement d'un chatbot intelligent intégrant l'API OpenAI avec mémoire de contexte, fine-tuning et interface conversationnelle fluide.",
    image: bg_1,
    year: "2022",
    duration: "2 mois",
    tags: ["IA", "OpenAI", "Chatbot"],
    techStack: ["Python", "FastAPI", "OpenAI API", "React"],
    role: "Développeur Full-stack",
  },
]

const EXPERIENCES = [
  {
    id: 1,
    role: "Serveur",
    company: "Restaurant Le Gourmet",
    period: "2021 - 2023",
    description:
      "Service en salle, gestion des commandes, relation client. Développement de compétences en communication, gestion du stress et travail d'équipe.",
  },
  {
    id: 2,
    role: "Serveur / Barman",
    company: "Café de la Place",
    period: "2019 - 2021",
    description:
      "Préparation des boissons, accueil des clients, encaissement. Capacité à gérer plusieurs tâches simultanément.",
  },
]

const EDUCATION = [
  {
    id: 1,
    diploma: "Bachelor Développement Web",
    school: "École Multimédia",
    period: "2023 - 2026",
    description:
      "Formation complète en développement web front-end et back-end, UX/UI design et gestion de projet agile.",
  },
  {
    id: 2,
    diploma: "Baccalauréat Général",
    school: "Lycée Jean Moulin",
    period: "2020 - 2023",
    description:
      "Spécialités Mathématiques et Numérique & Sciences Informatiques (NSI).",
  },
]

const PROJECT_COUNT = PROJECTS.length

// --- Animation variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.06, duration: 0.4, ease: "easeOut" },
  }),
}

// --- Composant Section animée au scroll ---
function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

// --- Composant Modale Projet ---
function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  // Lock body scroll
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
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-black/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative z-10 w-full max-w-3xl overflow-hidden rounded-lg bg-[#181818] shadow-2xl"
        initial={{ opacity: 0, scale: 0.85, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ type: "spring", damping: 30, stiffness: 350 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero image / Video */}
        <div className="relative aspect-video w-full overflow-hidden">
          {project.videoUrl ? (
            <iframe
              src={project.videoUrl}
              title={project.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <motion.img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          )}
          <div className="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-[#181818] to-transparent" />

          {/* Close button */}
          <motion.button
            onClick={onClose}
            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818] text-foreground transition hover:bg-[#282828] sm:h-9 sm:w-9"
            whileHover={{ scale: 1.15, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <IoMdClose size={20} />
          </motion.button>

          {/* Title + actions */}
          <motion.div
            className="absolute right-4 bottom-4 left-4 sm:right-6 sm:bottom-6 sm:left-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              {project.title}
            </h2>
            <div className="mt-3 flex items-center gap-2 sm:mt-4">
              <motion.button
                className="flex items-center gap-2 rounded bg-white px-4 py-1.5 text-sm font-semibold text-black sm:px-5 sm:py-2 sm:text-base"
                whileHover={{ scale: 1.05, backgroundColor: "#e0e0e0" }}
                whileTap={{ scale: 0.95 }}
              >
                <IoMdPlay size={18} />
                Voir le projet
              </motion.button>
              <motion.button
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-400 text-white sm:h-9 sm:w-9"
                whileHover={{ scale: 1.15, borderColor: "#fff" }}
                whileTap={{ scale: 0.9 }}
              >
                <IoCheckmark size={18} />
              </motion.button>
              <motion.button
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-400 text-white sm:h-9 sm:w-9"
                whileHover={{ scale: 1.15, borderColor: "#fff" }}
                whileTap={{ scale: 0.9 }}
              >
                <IoThumbsUp size={16} />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Content body */}
        <motion.div
          className="px-4 pt-2 pb-6 sm:px-6 sm:pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {/* Meta row */}
          <motion.div
            className="flex flex-wrap items-center gap-2 text-sm sm:gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
          >
            <span className="font-semibold text-green-500">Projet terminé</span>
            <span className="text-zinc-400">{project.year}</span>
            <span className="rounded border border-zinc-500 px-1.5 py-0.5 text-xs text-zinc-400">
              {project.duration}
            </span>
            <span className="rounded border border-zinc-500 px-1.5 py-0.5 text-xs text-zinc-400">
              HD
            </span>
          </motion.div>

          {/* Two columns */}
          <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_200px] sm:gap-6">
            <motion.p
              className="text-sm leading-relaxed text-zinc-300 sm:text-base"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {project.longDescription}
            </motion.p>

            <motion.div
              className="space-y-3 text-sm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <div>
                <span className="text-zinc-500">Rôle : </span>
                <span className="text-zinc-300">{project.role}</span>
              </div>
              <div>
                <span className="text-zinc-500">Technologies : </span>
                <span className="text-zinc-300">
                  {project.techStack.join(", ")}
                </span>
              </div>
              <div>
                <span className="text-zinc-500">Tags : </span>
                <span className="text-zinc-300">{project.tags.join(", ")}</span>
              </div>
            </motion.div>
          </div>

          {/* Gallery */}
          {project.images && project.images.length > 0 && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <h3 className="mb-3 text-lg font-bold text-white sm:text-xl">
                Galerie
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                {project.images.map((img, index) => (
                  <motion.div
                    key={index}
                    className="overflow-hidden rounded-md"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.55 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <motion.img
                      src={img}
                      alt={`${project.title} - image ${index + 1}`}
                      className="aspect-video w-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Video embed */}
          {project.videoUrl && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <h3 className="mb-3 text-lg font-bold text-white sm:text-xl">
                Démo vidéo
              </h3>
              <div className="overflow-hidden rounded-md">
                <iframe
                  src={project.videoUrl}
                  title={`${project.title} - démo`}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// --- Page Profile ---
export function Profile() {
  useHashScroll() // Hook pour le scroll vers les sections
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showAbout, setShowAbout] = useState(false)

  // Parallax hero
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 200])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroScale = useTransform(scrollY, [0, 600], [1, 1.1])

  return (
    <>
      <Navbar />
      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
      {/* ===== HERO SECTION ===== */}
      <div className="relative h-[85vh] min-h-[500px] w-full overflow-hidden">
        {/* Parallax background */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bg_1})`,
            y: heroY,
            scale: heroScale,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </motion.div>

        {/* Hero content */}
        <motion.div
          id="hero"
          className="relative flex h-full items-end pb-16 sm:pb-24 md:pb-32"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-2xl px-6 sm:px-10 md:px-16">
            <motion.h1
              className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="text-primary">Corentin</span>{" "}
              <span className="text-foreground">Agnelli</span>
            </motion.h1>

            <motion.div
              className="mt-4 flex flex-wrap items-center gap-3 text-sm sm:text-base"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <motion.span
                className="rounded bg-primary px-2 py-0.5 font-bold text-primary-foreground"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.6,
                  type: "spring",
                  stiffness: 400,
                  damping: 15,
                }}
              >
                +20 ans
              </motion.span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">2005</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">
                {PROJECT_COUNT} saison{PROJECT_COUNT > 1 ? "s" : ""}
              </span>
            </motion.div>

            <motion.p
              className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg md:leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Créatif et passionné de musique, doté d'un excellent relationnel.
              Après son bac STMG, il se lance dans la communication avec des
              amis — conception, production et montage vidéo. Une partie de
              billard plus tard, il réalise que le monde adulte est bien plus
              complexe qu'il ne l'imaginait.
            </motion.p>

            <motion.div
              className="mt-6 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <motion.button
                className="flex items-center gap-2 rounded bg-foreground px-5 py-2 text-sm font-semibold text-background sm:px-6 sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IoMdPlay size={20} />
                Lecture
              </motion.button>
              <motion.button
                className="flex items-center gap-2 rounded bg-muted/60 px-5 py-2 text-sm font-semibold text-foreground sm:px-6 sm:text-base"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(100,100,100,0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAbout(true)}
              >
                <IoMdInformationCircleOutline size={20} />
                Plus d'infos
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ===== PROJECTS SECTION ===== */}
      <div id="projets" className="-mt-20 pt-20" />
      <AnimatedSection className="relative z-10 -mt-12 px-6 sm:px-10 md:px-16">
        <motion.h2
          className="mb-4 text-xl font-bold text-foreground sm:text-2xl"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Projets
        </motion.h2>
        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative cursor-pointer overflow-hidden rounded-md bg-muted/30"
              // variants={scaleIn}
              custom={index}
              whileHover={{
                scale: 1.08,
                zIndex: 10,
                transition: { duration: 0.25 },
              }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedProject(project)}
              layout
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-all duration-300 group-hover:brightness-125"
                />
                <motion.div
                  className="absolute bottom-2 left-2 flex h-6 w-6 items-center justify-center rounded bg-background/70 text-xs font-bold text-foreground sm:h-7 sm:w-7 sm:text-sm"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.3 + index * 0.05,
                    type: "spring",
                    stiffness: 400,
                  }}
                >
                  {index + 1}
                </motion.div>
                {/* Hover overlay with play icon */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90"
                  >
                    <IoMdPlay size={20} className="ml-0.5 text-black" />
                  </motion.div>
                </motion.div>
              </div>
              <div className="p-2 sm:p-3">
                <div className="flex items-center justify-between">
                  <p className="truncate text-xs font-semibold text-foreground sm:text-sm">
                    {project.title}
                  </p>
                  <span className="ml-2 shrink-0 text-[10px] text-muted-foreground sm:text-xs">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-muted-foreground sm:text-xs">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>

      {/* ===== EXPERIENCE SECTION ===== */}
      <div id="experience" className="-mt-20 pt-20" />
      <AnimatedSection className="mt-12 px-6 sm:px-10 md:px-16">
        <motion.h2
          className="mb-4 text-xl font-bold text-foreground sm:text-2xl"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Expérience
        </motion.h2>
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="group rounded-md border border-border/30 bg-muted/20 p-4 sm:p-5"
              // variants={fadeUp}
              custom={index}
              whileHover={{
                y: -5,
                borderColor: "rgba(var(--primary), 0.5)",
                backgroundColor: "rgba(100,100,100,0.15)",
                transition: { duration: 0.25 },
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-foreground sm:text-base">
                    {exp.role}
                  </p>
                  <p className="text-xs text-primary sm:text-sm">
                    {exp.company}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-muted/50 px-2 py-0.5 text-[10px] text-muted-foreground sm:text-xs">
                  {exp.period}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>

      {/* ===== EDUCATION SECTION ===== */}
      <div id="" className="-mt-20 pt-20" />
      <AnimatedSection className="mt-12 px-6 pb-16 sm:px-10 md:px-16">
        <motion.h2
          className="mb-4 text-xl font-bold text-foreground sm:text-2xl"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Études
        </motion.h2>
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              className="group rounded-md border border-border/30 bg-muted/20 p-4 sm:p-5"
              // variants={fadeUp}
              custom={index}
              whileHover={{
                y: -5,
                borderColor: "rgba(var(--primary), 0.5)",
                backgroundColor: "rgba(100,100,100,0.15)",
                transition: { duration: 0.25 },
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-foreground sm:text-base">
                    {edu.diploma}
                  </p>
                  <p className="text-xs text-primary sm:text-sm">
                    {edu.school}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-muted/50 px-2 py-0.5 text-[10px] text-muted-foreground sm:text-xs">
                  {edu.period}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>

      {/* ===== PROJECT MODAL ===== */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

export default Profile
