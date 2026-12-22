import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CornerFiligree, GaneshaIcon, GoldDivider, MandalaSVG, TiltCard } from './OrnamentalSVGs';

export function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="relative w-full overflow-hidden heritage-canvas-bg py-14 px-4 sm:py-20"
    >
      {/* Subtle watermark mandalas */}
      <MandalaSVG
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72"
        stroke="#B08620"
        opacity={0.14}
      />
      <MandalaSVG
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72"
        stroke="#5B0E1E"
        opacity={0.09}
      />

      <div className="relative z-10 mx-auto max-w-[520px]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <TiltCard className="rounded-2xl ivory-paper-bg gold-embossed-card px-6 py-10 sm:px-9 sm:py-12 text-center overflow-hidden">
            {/* Corner filigrees */}
            <CornerFiligree className="pointer-events-none absolute top-2.5 left-2.5 w-9 h-9 opacity-75" color="#B08620" />
            <CornerFiligree className="pointer-events-none absolute top-2.5 right-2.5 w-9 h-9 -scale-x-100 opacity-75" color="#B08620" />
            <CornerFiligree className="pointer-events-none absolute bottom-2.5 left-2.5 w-9 h-9 -scale-y-100 opacity-75" color="#B08620" />
            <CornerFiligree className="pointer-events-none absolute bottom-2.5 right-2.5 w-9 h-9 -scale-x-100 -scale-y-100 opacity-75" color="#B08620" />

            {/* Top Ganesha Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#5B0E1E]/5 shadow-inner"
            >
              <GaneshaIcon className="w-12 h-12" />
            </motion.div>

            {/* Header */}
            <h2 className="font-guj-serif text-2xl sm:text-3xl font-bold text-[#5B0E1E] tracking-wide">
              ॥ શુભ લગ્નોત્સવ ॥
            </h2>
            <p className="mt-1 font-royal text-[10px] tracking-[0.3em] uppercase text-[#9A7418]">
              Shubh Lagnotshav • Family Blessings
            </p>

            {/* Royal Peacock & Ceremonial Elephant Heritage Archway */}
            <motion.div
              initial={{ opacity: 0, filter: 'blur(6px)', scale: 0.96 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9 }}
              className="my-5 mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#FAF3E8] shadow-sm"
            >
              <img
                src="/assets/royal-peacock-elephant-arch.jpg"
                alt="Royal Indian peacock and ceremonial painted elephants beneath carved sandstone Jharokha archway"
                loading="lazy"
                className="w-full h-auto block mix-blend-multiply"
              />
            </motion.div>

            <GoldDivider className="my-4" tone="maroon" />

            {/* Traditional Gujarati Blessing */}
            <p className="font-guj-serif text-[15px] sm:text-base leading-[1.9] text-[#4A1B23] font-medium">
              બે હૃદય, બે પરિવાર અને એક સુંદર સફરની શરૂઆત...
              <br />
              <span className="text-[#5B0E1E] font-semibold">
                શ્રી બહુચર માતાજીની અસીમ કૃપાથી તથા વડીલોના આશીર્વાદથી
              </span>
            </p>

            {/* BRIDE & GROOM HIGHLIGHT BOX */}
            <div className="my-8 relative rounded-xl border border-[#D4AF37]/50 bg-gradient-to-b from-[#5B0E1E]/[0.04] via-[#D4AF37]/[0.08] to-[#5B0E1E]/[0.04] px-4 py-7 sm:px-6">
              {/* Groom */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <p className="font-royal text-[10px] tracking-[0.28em] uppercase text-[#9A7418] mb-1">
                  The Groom
                </p>
                <h3 className="font-guj-serif text-4xl sm:text-[42px] font-extrabold text-[#5B0E1E] drop-shadow-[0_2px_0_rgba(212,175,55,0.28)]">
                  ચિ. દિવ્યેશ
                </h3>
                <p className="mt-2 font-guj-sans text-[13px] sm:text-sm leading-relaxed text-[#5C2B33]">
                  (સુપુત્ર સૌ. ભાવિકાબેન તથા શ્રી રાકેશભાઈ કાંતિલાલ શાહ — કોબા)
                </p>
              </motion.div>

              {/* Connecting Heart / weds */}
              <div className="my-5 flex items-center justify-center gap-3">
                <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                <motion.div
                  animate={{ scale: [1, 1.09, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-1.5 rounded-full border border-[#D4AF37]/65 bg-[#5B0E1E] px-4 py-1 text-[#F3DF9B] shadow-md"
                >
                  <Heart className="w-3 h-3 fill-[#F3DF9B]" />
                  <span className="font-script text-2xl leading-none px-0.5">
                    weds
                  </span>
                  <Heart className="w-3 h-3 fill-[#F3DF9B]" />
                </motion.div>
                <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
              </div>

              {/* Bride */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <p className="font-royal text-[10px] tracking-[0.28em] uppercase text-[#9A7418] mb-1">
                  The Bride
                </p>
                <h3 className="font-guj-serif text-4xl sm:text-[42px] font-extrabold text-[#5B0E1E] drop-shadow-[0_2px_0_rgba(212,175,55,0.28)]">
                  ચિ. વિર્તિ
                </h3>
                <p className="mt-2 font-guj-sans text-[13px] sm:text-sm leading-relaxed text-[#5C2B33]">
                  (સુપુત્રી સૌ. જુગીશાબેન તથા શ્રી યતીનભાઈ ચિનુભાઈ શાહ — બહિયલ)
                </p>
              </motion.div>
            </div>

            {/* ELDERS & FAMILY BLESSINGS */}
            <div className="rounded-xl border border-[#D4AF37]/40 bg-[#FFFDF8] px-4 py-5 sm:px-6 text-center shadow-sm">
              <p className="font-royal text-[10px] tracking-[0.26em] uppercase text-[#9A7418] mb-2">
                With Blessings Of Elders &amp; Family
              </p>
              <p className="font-guj-serif text-sm sm:text-[15px] font-semibold text-[#5B0E1E] leading-relaxed">
                સ્વ. કાંતિલાલ ભોગીલાલ શાહ પરિવાર,
                <br className="sm:hidden" /> ગં. સરલાબેન કાંતિલાલ શાહ
              </p>
              <GoldDivider className="my-3.5" tone="maroon" />
              <p className="font-guj-sans text-[13px] sm:text-sm leading-[1.85] text-[#4E232A]">
                <span className="font-semibold text-[#5B0E1E]">સ્નેહાધીન:</span>{' '}
                શ્રી રાકેશભાઈ કાંતિલાલ શાહ, શ્રી મેહુલભાઈ કાંતિલાલ શાહ, સૌ. ભાવિકાબેન, સૌ. શિલ્પાબેન, ધ્રુવી, પૂજા
              </p>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
