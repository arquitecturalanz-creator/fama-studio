'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Spotlight } from '@/components/ui/spotlight'
import { cn } from '@/lib/utils'

// ─── Types ────────────────────────────────────────────────────────────────────

type Service = {
  id: number
  title: string
  desc: string
  image: string
}

type CaseStudy = {
  id: number
  index: string
  title: string
  treatment: string
  image: string
}

type BlogPost = {
  id: number
  category: string
  date: string
  title: string
  excerpt: string
  image: string
  readTime: string
}

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut' as const,
      delay: (i as number) * 0.07,
    },
  }),
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Extensiones de Pestaña',
    desc: 'Volumen y curvatura perfectos para realzar tu mirada. Materiales certificados de larga duración con diseño 100% personalizado.',
    image:
      'https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/ddb4a1fb-68f4-4136-83c1-8c1878edc00a_rwc_132x0x810x1079x810.png?h=fc1837d56275a834f0815f76e1d11131',
  },
  {
    id: 2,
    title: 'Lifting de Pestañas',
    desc: 'Curvatura natural duradera sin extensiones. Resultado cinematográfico que realza tu mirada desde el primer tratamiento.',
    image:
      'https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/e7d36d6b-5a2d-420d-b820-b97cf16dee7a_rwc_318x60x556x741x556.png?h=df4601ed4a23cd38d76bc0b158442bac',
  },
  {
    id: 3,
    title: 'Diseño de Cejas',
    desc: 'Arquitectura personalizada según tu morfología facial. Definición, simetría y color perfectos para cada rostro.',
    image:
      'https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/8f0b2249-38b8-4ba6-9a73-495bfc7d4592_rwc_132x0x810x1079x810.png?h=f5a001eb6f7ea6d2c6c2c971ec55d75c',
  },
  {
    id: 4,
    title: 'Maderoterapia',
    desc: 'Drenaje linfático y modelado corporal con instrumentos de madera natural. Resultados visibles desde la primera sesión.',
    image:
      'https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/ade9b7f2-d695-455f-9293-8b7fcb2f5ea9_rwc_0x250x1126x1499x1126.jpg?h=171c54fe78d8172793a4887cae1e92a8',
  },
  {
    id: 5,
    title: 'Limpieza Facial',
    desc: 'Protocolo profundo de higiene cutánea con cosmética de alta gama para una piel luminosa, purificada y renovada.',
    image:
      'https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/be8c8c3b-1c3e-4663-91e6-92380301cabf_rwc_0x427x1920x2557x1920.jpg?h=8bcb3cf0bcdb8db846779c51fc0203ba',
  },
  {
    id: 6,
    title: 'Microdermoabrasión',
    desc: 'Exfoliación mecánica de precisión que elimina impurezas, reduce poros y restaura la textura natural de la piel.',
    image:
      'https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/f646d7a0-41e0-4bfe-bc0c-f0a454290f15_rwc_132x0x810x1080x810.png?h=306dfda53c54016a4b928c4f13eac6b5',
  },
]

const CASES: CaseStudy[] = [
  {
    id: 1,
    index: '01',
    title: 'Mirada Fama',
    treatment: 'Extensión Volumen Ruso',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&h=800&q=80',
  },
  {
    id: 2,
    index: '02',
    title: 'Lifting Natural',
    treatment: 'Lifting de Pestañas',
    image:
      'https://images.unsplash.com/photo-1583209814683-c81379428f32?auto=format&fit=crop&w=600&h=800&q=80',
  },
  {
    id: 3,
    index: '03',
    title: 'Armonía Total',
    treatment: 'Diseño de Cejas',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&h=800&q=80',
  },
]

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    category: 'Rutina',
    date: '05 Junio 2026',
    readTime: '4 min',
    title: 'Rutina nocturna para pestañas más fuertes y definidas',
    excerpt:
      'Aprende los pasos exactos para proteger tus extensiones y mantener las pestañas naturales sanas después de cada sesión.',
    image: '/blog-cell-image.png',
  },
  {
    id: 2,
    category: 'Consejo',
    date: '12 Mayo 2026',
    readTime: '5 min',
    title: 'Prepara tu piel antes del lifting de pestañas con estos trucos',
    excerpt:
      'La piel bien hidratada y libre de residuos mejora el resultado del lifting. Descubre qué hacer 24 horas antes de tu cita.',
    image: '/blog-image-2.png',
  },
  {
    id: 3,
    category: 'Tips',
    date: '28 Abril 2026',
    readTime: '3 min',
    title: '3 productos esenciales para cejas definidas y naturales',
    excerpt:
      'Desde el aceite de crecimiento hasta el gel fijador: estos productos son los básicos que siempre debes tener en tu neceser.',
    image: '/blog-image-3.png',
  },
]

type Review = {
  id: number
  name: string
  rating: number
  text: string
  date: string
  platform: string
  avatar: string
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Laia Álvarez Ortiz',
    rating: 5,
    date: 'Hace 7 meses',
    platform: 'Google',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80',
    text: 'Estoy encantada con mi visita a este sitio de estética, ¡no puedo dejar de mirarme las cejas y las pestañas! Me realicé un laminado de cejas y un lifting de pestañas en una experiencia muy profesional.',
  },
  {
    id: 2,
    name: 'Brisa Mora',
    rating: 5,
    date: 'Hace 8 meses',
    platform: 'Google',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80',
    text: 'Me encanta hacerme las pestañas en FAMA. Siempre me reciben con una sonrisa y un trato increíble, me ofrecen cafecito, agua o lo que necesite, y cuidan cada detalle.',
  },
  {
    id: 3,
    name: 'Alba Tabata',
    rating: 5,
    date: 'Hace 6 meses',
    platform: 'Google',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
    text: 'Tengo mucho tiempo atendiéndome con ella y vendrán muchos tiempos más, porque de verdad su trabajo en conjunto con su paciencia hacen el mejor resultado.',
  },
]

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#resultados', label: 'Resultados' },
    { href: '#blog', label: 'Blog' },
  ]

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-30 bg-white transition-shadow duration-300',
        scrolled
          ? 'shadow-[0_1px_16px_rgba(0,0,0,0.07)]'
          : 'border-b border-[#e5e5e5]'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="flex items-center select-none" aria-label="Fama Studio Barcelona">
          <div className="relative w-[180px] h-12 sm:w-[220px] sm:h-14">
            <Image
              src="https://cdn.myportfolio.com/b058502c-8ae4-48b7-94a1-33e516f60e06/fc3fea44-bf17-4016-a846-ddb375af89f6_rwc_725x461x2177x1544x4096.png?h=88422c4215bf51f116f23fd73e66c377"
              alt="Fama Studio logo"
              fill
              className="object-contain"
            />
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10 text-[11px] tracking-widest uppercase font-[family-name:var(--font-montserrat)] text-[#666]">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="hover:text-black transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://www.treatwell.es"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center text-[11px] tracking-widest uppercase font-medium font-[family-name:var(--font-montserrat)] border border-black text-black px-5 py-2.5 hover:bg-black hover:text-white transition-colors duration-300"
          >
            Reservar
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menú"
          >
            <span
              className={cn(
                'block w-5 h-px bg-black transition-all duration-300',
                menuOpen && 'rotate-45 translate-y-[7px]'
              )}
            />
            <span
              className={cn(
                'block w-5 h-px bg-black transition-all duration-300',
                menuOpen && 'opacity-0'
              )}
            />
            <span
              className={cn(
                'block w-5 h-px bg-black transition-all duration-300',
                menuOpen && '-rotate-45 -translate-y-[7px]'
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#e5e5e5] bg-white px-6 py-5 flex flex-col gap-5">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-[11px] tracking-widest uppercase font-[family-name:var(--font-montserrat)] text-[#666] hover:text-black transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="https://www.treatwell.es"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center text-[11px] tracking-widest uppercase font-medium font-[family-name:var(--font-montserrat)] border border-black text-black px-5 py-3 hover:bg-black hover:text-white transition-colors duration-300"
          >
            Reservar Cita
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 md:pt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
        {/* Text side */}
        <div
          className="relative flex flex-col justify-center px-6 md:px-12 lg:px-16 py-16 lg:py-24"
          style={{
            backgroundImage:
              'url("/hero-texture.svg"), linear-gradient(180deg, rgba(255,255,255,0.88), rgba(245,245,245,0.98))',
            backgroundSize: 'cover, cover',
            backgroundPosition: 'center center, center center',
            backgroundRepeat: 'no-repeat, no-repeat',
          }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,0,0,0.08),transparent_32%),radial-gradient(circle_at_85%_18%,rgba(255,255,255,0.92),transparent_20%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:32px_32px,32px_32px]" />
          </div>
          <Spotlight className="-top-20 -left-10 opacity-[0.18]" fill="#000000" />

          <div className="relative z-10 flex flex-col gap-8 max-w-lg">
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const }}
              className="flex items-center gap-3"
            >
              <div className="h-px w-8 bg-black" />
              <span className="text-[10px] tracking-[0.5em] uppercase font-[family-name:var(--font-montserrat)] text-black">
                Estudio Premium · Barcelona
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' as const, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-[4.5rem] font-[family-name:var(--font-montserrat)] font-light leading-[1.05] tracking-tight text-black"
            >
              Belleza<br />
              <span className="font-semibold">Profesional.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const, delay: 0.22 }}
              className="text-[#666] text-base leading-relaxed font-[family-name:var(--font-inter)] max-w-sm"
            >
              Tratamientos de estética avanzada en el corazón de Barcelona.
              Cada visita, una experiencia pensada para realzar tu belleza natural.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const, delay: 0.34 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="https://www.treatwell.es"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-black text-white text-[11px] tracking-widest uppercase font-medium font-[family-name:var(--font-montserrat)] px-8 py-4 hover:bg-[#222] transition-colors duration-300"
              >
                Reservar Cita
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
              <a
                href="#servicios"
                className="text-[11px] tracking-widest uppercase text-[#999] hover:text-black transition-colors duration-300 font-[family-name:var(--font-montserrat)]"
              >
                Ver Servicios ↓
              </a>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const, delay: 0.5 }}
              className="flex items-center gap-7 pt-4 border-t border-[#e5e5e5]"
            >
              {[
                { num: '500+', label: 'Clientas' },
                { num: '★★★★★', label: 'Valoración' },
                { num: '8 años', label: 'Experiencia' },
              ].map(({ num, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-base font-semibold font-[family-name:var(--font-montserrat)] text-black">
                    {num}
                  </span>
                  <span className="text-[9px] tracking-widest uppercase text-[#999] font-[family-name:var(--font-montserrat)]">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Image side */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' as const, delay: 0.1 }}
          className="relative min-h-[50vh] lg:min-h-0 bg-[#ececec]"
        >
          <Image
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&h=1100&q=80"
            alt="Modelo con pestañas perfectas — Fama Studio Barcelona"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center contrast-105 brightness-95"
            style={{ filter: 'contrast(1.05) brightness(0.96)' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.10),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.7),transparent_48%)] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/78 via-transparent to-transparent pointer-events-none hidden lg:block" />
        </motion.div>
      </div>
    </section>
  )
}

// ─── Service Card (mouse-tracking parallax + perspective zoom) ────────────────

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 180, damping: 24 })
  const springY = useSpring(mouseY, { stiffness: 180, damping: 24 })
  const imgX = useTransform(springX, [-1, 1], [-14, 14])
  const imgY = useTransform(springY, [-1, 1], [-10, 10])
  const imgScale = useSpring(1, { stiffness: 200, damping: 25 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    mouseX.set((e.clientX - left - width / 2) / (width / 2))
    mouseY.set((e.clientY - top - height / 2) / (height / 2))
    imgScale.set(1.08)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    imgScale.set(1)
  }

  return (
    <motion.div
      ref={cardRef}
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group bg-white border border-[#e5e5e5] overflow-hidden hover:border-black hover:shadow-[0_4px_28px_rgba(0,0,0,0.08)] transition-all duration-300 cursor-default"
    >
      {/* Parallax image */}
      <div className="relative h-64 overflow-hidden">
        <motion.div
          style={{ x: imgX, y: imgY, scale: imgScale }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/12 transition-colors duration-500 z-10 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3">
        <div className="w-5 h-px bg-black group-hover:w-full transition-all duration-500 ease-out" />
        <h3 className="text-sm font-semibold tracking-wide uppercase font-[family-name:var(--font-montserrat)] text-black mt-1">
          {service.title}
        </h3>
        <p className="text-[#666] text-sm leading-relaxed font-[family-name:var(--font-inter)]">
          {service.desc}
        </p>
        <span className="text-[10px] tracking-widest uppercase font-[family-name:var(--font-montserrat)] text-black opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 inline-block mt-1">
          Saber más →
        </span>
      </div>
    </motion.div>
  )
}

function ServicesSection() {
  return (
    <section id="servicios" className="bg-[#f5f5f5] py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-black" />
            <span className="text-[10px] tracking-[0.5em] uppercase font-[family-name:var(--font-montserrat)] text-black">
              Nuestros Servicios
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light font-[family-name:var(--font-montserrat)] text-black leading-tight">
            Rituales de<br />
            <span className="font-semibold">belleza avanzada</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Cases Section ────────────────────────────────────────────────────────────

function CaseCard({ item, index }: { item: CaseStudy; index: number }) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="group cursor-default"
    >
      <div className="relative h-[440px] md:h-[520px] overflow-hidden bg-[#f5f5f5]">
        <Image
          src={item.image}
          alt={item.treatment}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 z-10" />

        {/* Instagram placeholder badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className="text-[9px] tracking-widest uppercase bg-white/90 text-black px-2.5 py-1.5 font-[family-name:var(--font-montserrat)] font-semibold">
            📸 @famastudiobarcelona
          </span>
        </div>

        {/* Hover reveal label */}
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out">
          <p className="text-white text-xs tracking-widest uppercase font-[family-name:var(--font-montserrat)]">
            {item.treatment}
          </p>
          <div className="h-px w-8 bg-white/50 mt-2" />
        </div>
      </div>

      <div className="pt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold font-[family-name:var(--font-montserrat)] text-black">
            {item.title}
          </h3>
          <p className="text-xs text-[#666] mt-1 font-[family-name:var(--font-inter)] tracking-wide">
            {item.treatment}
          </p>
        </div>
        <span className="text-5xl font-light text-[#e0e0e0] font-[family-name:var(--font-montserrat)] leading-none select-none">
          {item.index}
        </span>
      </div>
    </motion.div>
  )
}

function CasesSection() {
  return (
    <section id="resultados" className="bg-white py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 md:mb-20"
        >
          <span className="text-[10px] tracking-[0.5em] uppercase font-[family-name:var(--font-montserrat)] text-[#999] block mb-4">
            Resultados Reales
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light font-[family-name:var(--font-montserrat)] text-black leading-[1.02] tracking-tight">
            Casos de<br />
            <span className="font-semibold">Éxito</span>
          </h2>
          <p className="text-[#666] text-sm mt-5 max-w-md font-[family-name:var(--font-inter)] leading-relaxed">
            Fotografías temporales de muestra. Se actualizarán con imágenes
            reales del Instagram de{' '}
            <a
              href="https://www.instagram.com/famastudiobarcelona"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-2 hover:no-underline"
            >
              @famastudiobarcelona
            </a>
            .
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {CASES.map((item, i) => (
            <CaseCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="group bg-white border border-[#e5e5e5] p-6 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.05)]"
    >
      <div className="flex items-start gap-4 mb-5">
        <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#DDD]">
          <Image src={review.avatar} alt={review.name} fill className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <p className="text-sm font-semibold font-[family-name:var(--font-montserrat)] text-black truncate">
              {review.name}
            </p>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E0E0E0] bg-[#fafafa] px-2.5 py-1 text-[10px] uppercase tracking-[0.35em] text-[#666] font-[family-name:var(--font-montserrat)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.32 7.54l-2.2.2a5.43 5.43 0 00-.23-.58 3.43 3.43 0 01.8-1.7 1.35 1.35 0 011.06-.44c.43 0 .77.14 1.08.45.28.28.42.68.36 1.1a2.92 2.92 0 01-.57 1.13 5.27 5.27 0 00-.2.24z" fill="#4285F4"/>
              </svg>
              Google
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-[0.45em] text-[#999] font-[family-name:var(--font-montserrat)]">
            {review.date}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-1">
          {Array.from({ length: review.rating }, (_, i) => (
            <span key={i} className="text-[#D4AF37] text-sm">★</span>
          ))}
          {Array.from({ length: 5 - review.rating }, (_, i) => (
            <span key={i} className="text-[#e5e5e5] text-sm">★</span>
          ))}
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[#666]">
          {review.rating}/5
        </span>
      </div>

      <p className="text-[#444] text-sm leading-relaxed font-[family-name:var(--font-inter)]">
        {review.text}
      </p>
    </motion.article>
  )
}

function ReviewsSection() {
  return (
    <section id="reseñas" className="bg-[#f5f5f5] py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-black" />
            <span className="text-[10px] tracking-[0.5em] uppercase font-[family-name:var(--font-montserrat)] text-black">
              Reseñas de Google
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-light font-[family-name:var(--font-montserrat)] text-black leading-tight"
          >
            Confianza real<br />
            <span className="font-semibold">de nuestras clientas</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            viewport={{ once: true }}
            className="text-[#666] text-sm mt-5 max-w-2xl font-[family-name:var(--font-inter)] leading-relaxed"
          >
            Opiniones de quienes ya vivieron la experiencia Fama Studio. Un respaldo honesto y transparente para tu próxima visita.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Blog Section ─────────────────────────────────────────────────────────────

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="group flex flex-col"
    >
      <div className="relative h-52 overflow-hidden bg-[#e5e5e5]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      <div className="pt-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[9px] tracking-widest uppercase font-[family-name:var(--font-montserrat)] font-semibold text-black">
            {post.category}
          </span>
          <span className="text-[#ccc]">·</span>
          <span className="text-[9px] text-[#999] font-[family-name:var(--font-inter)] tracking-wide">
            {post.date}
          </span>
          <span className="text-[#ccc]">·</span>
          <span className="text-[9px] text-[#999] font-[family-name:var(--font-inter)]">
            {post.readTime} lectura
          </span>
        </div>

        <h3 className="text-base font-semibold font-[family-name:var(--font-montserrat)] text-black leading-snug group-hover:underline group-hover:underline-offset-2 transition-all flex-1">
          {post.title}
        </h3>

        <p className="text-[#666] text-sm leading-relaxed font-[family-name:var(--font-inter)]">
          {post.excerpt}
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-2 text-[10px] tracking-widest uppercase font-medium font-[family-name:var(--font-montserrat)] text-black border-b border-black pb-0.5 w-fit hover:gap-4 transition-all duration-300 mt-1"
        >
          Leer más
          <span>→</span>
        </a>
      </div>
    </motion.article>
  )
}

function BlogSection() {
  return (
    <section id="blog" className="bg-[#f5f5f5] py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-[10px] tracking-[0.5em] uppercase font-[family-name:var(--font-montserrat)] text-[#999] block mb-4">
              Blog
            </span>
            <h2 className="text-3xl md:text-5xl font-light font-[family-name:var(--font-montserrat)] text-black leading-tight">
              Consejos de<br />
              <span className="font-semibold">Belleza</span>
            </h2>
          </div>
          <a
            href="#"
            className="text-[11px] tracking-widest uppercase font-[family-name:var(--font-montserrat)] text-black border-b border-black pb-0.5 hover:pb-1 transition-all duration-200 self-start md:self-auto"
          >
            Ver todos los artículos →
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {BLOG_POSTS.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Booking ──────────────────────────────────────────────────────────────────

function BookingSection() {
  return (
    <section
      id="reservar"
      className="relative bg-white py-20 md:py-36 px-6 md:px-10 overflow-hidden"
    >
      <Spotlight
        className="-top-60 left-1/2 -translate-x-1/2 opacity-[0.1]"
        fill="#D4AF37"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <div className="h-px w-10 bg-black/20" />
          <span className="text-[10px] tracking-[0.5em] uppercase font-[family-name:var(--font-montserrat)] text-black">
            Reserva Online · Treatwell
          </span>
          <div className="h-px w-10 bg-black/20" />
        </motion.div>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-montserrat)] font-light text-black leading-tight"
        >
          Tu momento de<br />
          <em className="font-semibold not-italic">pura belleza.</em>
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#666] text-base leading-relaxed max-w-md font-[family-name:var(--font-inter)]"
        >
          Reserva tu cita en minutos a través de Treatwell. Disponibilidad en
          tiempo real y confirmación instantánea.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.a
            href="https://www.treatwell.es"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="inline-flex items-center gap-3 bg-black text-white text-[11px] tracking-widest uppercase font-medium font-[family-name:var(--font-montserrat)] px-12 py-5 hover:bg-[#222] transition-colors duration-300"
          >
            Agendar mi Cita
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-[#bbb] text-[10px] tracking-widest uppercase font-[family-name:var(--font-montserrat)]"
        >
          Sin compromiso · Confirmación inmediata
        </motion.p>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-black text-white pt-14 pb-8 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div>
              <span className="font-[family-name:var(--font-montserrat)] text-sm font-semibold tracking-[0.3em] uppercase">
                Fama Studio
              </span>
              <p className="text-[10px] tracking-widest text-[#555] mt-0.5">
                Barcelona, España
              </p>
            </div>
            <p className="text-[#666] text-sm leading-relaxed max-w-xs font-[family-name:var(--font-inter)]">
              Estudio de belleza profesional especializado en extensiones de
              pestaña, lifting y tratamientos faciales y corporales.
            </p>
              <div className="flex items-center gap-4 mt-2">
                <a
                  href="https://www.instagram.com/famastudiobarcelona"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-[#555] hover:text-white transition-colors w-fit"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/famastudiobarcelona"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-[#555] hover:text-white transition-colors w-fit"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="mailto:info@famastudio.es"
                  aria-label="Email"
                  className="text-[#555] hover:text-white transition-colors w-fit"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </div>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#555] font-[family-name:var(--font-montserrat)]">
              Servicios
            </span>
            <div className="flex flex-col gap-2.5">
              {[
                'Extensiones de Pestaña',
                'Lifting de Pestañas',
                'Diseño de Cejas',
                'Maderoterapia',
                'Limpieza Facial',
              ].map((s) => (
                <a
                  key={s}
                  href="#servicios"
                  className="text-[#555] hover:text-white text-xs transition-colors font-[family-name:var(--font-inter)]"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <span className="text-[9px] tracking-[0.4em] uppercase text-[#555] font-[family-name:var(--font-montserrat)]">
              Contacto
            </span>
            <div className="flex flex-col gap-2.5 text-xs font-[family-name:var(--font-inter)] text-[#555]">
              <span>Barcelona, España</span>
              <a
                href="https://www.instagram.com/famastudiobarcelona"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                @famastudiobarcelona
              </a>
              <a
                href="https://www.treatwell.es"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Reservas vía Treatwell
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-[#444] text-[10px] tracking-wider font-[family-name:var(--font-inter)]">
            © 2024 Fama Studio · Todos los derechos reservados
          </p>
          <div className="flex items-center gap-6 text-[10px] tracking-wider text-[#444] font-[family-name:var(--font-inter)]">
            {['Aviso Legal', 'Privacidad', 'Cookies'].map((label) => (
              <a key={label} href="#" className="hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="bg-white text-black min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ReviewsSection />
      <BlogSection />
      <BookingSection />
      <Footer />
    </div>
  )
}
