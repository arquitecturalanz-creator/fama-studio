// Snippet to replace in ReviewsSection function
// Find this section around line 720 and replace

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
