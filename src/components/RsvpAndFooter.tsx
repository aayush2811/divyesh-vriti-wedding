import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarPlus,
  Check,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';
import { CornerFiligree, GaneshaIcon, GoldDivider, MandalaSVG } from './OrnamentalSVGs';
import { downloadAllEventsIcs } from '../utils/calendarAndLinks';

interface RsvpAndFooterProps {
  onReplayEnvelope: () => void;
}

const TARGET_DATE = new Date('2027-01-24T18:30:00+05:30').getTime();

function computeTimeLeft() {
  const now = Date.now();
  const diff = Math.max(0, TARGET_DATE - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: diff === 0,
  };
}

const EVENT_OPTIONS = [
  { id: 'sangeet', label: 'Sangeet & Ring Ceremony', guj: 'સંગીત સંધ્યા', date: '24 Jan' },
  { id: 'haldi', label: 'Haldi (Shades of Blue)', guj: 'હલ્દી', date: '25 Jan' },
  { id: 'wedding', label: 'Shubh Lagnotshav (Wedding)', guj: 'શુભ લગ્નોત્સવ', date: '26 Jan' },
] as const;

export function RsvpAndFooter({ onReplayEnvelope }: RsvpAndFooterProps) {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['sangeet', 'haldi', 'wedding']);
  const [blessing, setBlessing] = useState('');
  const [error, setError] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so the family knows who is attending.');
      return;
    }
    if (selectedEvents.length === 0) {
      setError('Please select at least one celebration event.');
      return;
    }
    setError('');

    const eventLabels = EVENT_OPTIONS.filter((ev) => selectedEvents.includes(ev.id))
      .map((ev) => `• ${ev.guj} (${ev.label} - ${ev.date})`)
      .join('\n');

    const msgLines = [
      `॥ શ્રી ગણેશાય નમઃ ॥`,
      `RSVP — Divyesh & Vriti Wedding Celebration`,
      ``,
      `Name: ${name.trim()}`,
      `Number of Guests: ${guests}`,
      `Attending Events:`,
      eventLabels,
    ];
    if (blessing.trim()) {
      msgLines.push(``, `Blessings: ${blessing.trim()}`);
    }
    msgLines.push(``, `Warm regards! 💐`);

    const waUrl = `https://wa.me/?text=${encodeURIComponent(msgLines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your RSVP message ✨');
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Divyesh & Vriti — Wedding E-Kankotri',
      text: '॥ શુભ લગ્નોત્સવ ॥ You are warmly invited to the wedding celebration of ચિ. દિવ્યેશ weds ચિ. વિર્તિ (Jan 24–26, 2027, Ahmedabad).',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        showToast('Invitation link copied to clipboard 💌');
      }
    } catch {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Invitation link copied to clipboard 💌');
      } catch {
        showToast('Copy the URL from your browser to share!');
      }
    }
  };

  const countdownUnits = [
    { label: 'Days', guj: 'દિવસ', value: timeLeft.days },
    { label: 'Hours', guj: 'કલાક', value: timeLeft.hours },
    { label: 'Mins', guj: 'મિનિટ', value: timeLeft.minutes },
    { label: 'Secs', guj: 'સેકન્ડ', value: timeLeft.seconds },
  ];

  return (
    <section
      id="rsvp"
      className="relative w-full overflow-hidden heritage-canvas-bg pt-14 pb-14 px-4 sm:pt-18"
    >
      <MandalaSVG
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80"
        stroke="#D4AF37"
        opacity={0.14}
      />

      <div className="relative z-10 mx-auto max-w-[520px]">
        {/* LIVE COUNTDOWN CLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#5B0E1E]/5 px-4 py-1 text-[10px] font-royal tracking-[0.26em] uppercase text-[#5B0E1E]">
            <Sparkles className="w-3 h-3 text-[#B08620]" /> Counting Down To Jan 24, 2027
          </span>

          <h2 className="mt-4 font-guj-serif text-2xl sm:text-3xl font-bold text-[#5B0E1E]">
            શુભ પ્રસંગની ક્ષણો નજીક આવી રહી છે
          </h2>
          <GoldDivider className="my-4" tone="maroon" />

          {timeLeft.isLive ? (
            <div className="rounded-2xl border border-[#D4AF37]/60 bg-[#5B0E1E] py-6 px-4 text-[#F3DF9B] shadow-lg">
              <p className="font-guj-serif text-xl font-bold">
                ॥ શુભ પ્રસંગની શુભ શરૂઆત થઈ ચૂકી છે ॥
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-5">
              {countdownUnits.map((u) => (
                <div
                  key={u.label}
                  className="rounded-2xl border border-[#D4AF37]/55 bg-gradient-to-b from-[#5B0E1E] to-[#3B0712] py-3.5 px-1 sm:py-4 text-center shadow-[0_14px_26px_-10px_rgba(91,14,30,0.45),inset_0_1px_0_rgba(243,223,155,0.3)]"
                >
                  <motion.span
                    key={u.value}
                    initial={{ y: -4, opacity: 0.6 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="block font-royal text-2xl sm:text-3xl font-bold text-[#F3DF9B] tabular-nums"
                  >
                    {String(u.value).padStart(2, '0')}
                  </motion.span>
                  <span className="block font-ui text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-[#FAF6EE]/85 mt-1">
                    {u.label}
                  </span>
                  <span className="block font-guj-sans text-[10px] text-[#F3DF9B]/75">
                    {u.guj}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* INTERACTIVE RSVP FORM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="relative mt-12 rounded-2xl ivory-paper-bg gold-embossed-card px-5 py-8 sm:px-8 sm:py-10 overflow-hidden"
        >
          <CornerFiligree className="pointer-events-none absolute top-2.5 left-2.5 w-8 h-8 opacity-75" color="#B08620" />
          <CornerFiligree className="pointer-events-none absolute top-2.5 right-2.5 w-8 h-8 -scale-x-100 opacity-75" color="#B08620" />

          <div className="text-center mb-6">
            <p className="font-royal text-[10px] tracking-[0.3em] uppercase text-[#9A7418]">
              Confirm Your Presence
            </p>
            <h3 className="mt-1 font-guj-serif text-2xl font-bold text-[#5B0E1E]">
              RSVP • સ્નેહભર્યું નિમંત્રણ
            </h3>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-ui text-xs font-semibold tracking-wider uppercase text-[#5B0E1E] mb-1.5"
              >
                Your Name / આપનું નામ
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Patel Family / શ્રી રાજેશભાઈ શાહ"
                className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFDF8] px-4 py-3 text-sm text-[#3A151B] placeholder:text-[#9C7B7E] shadow-inner focus:border-[#5B0E1E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
              />
            </div>

            {/* Number of Guests Stepper */}
            <div>
              <span className="block font-ui text-xs font-semibold tracking-wider uppercase text-[#5B0E1E] mb-1.5">
                Number of Guests / મહેમાનોની સંખ્યા
              </span>
              <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/55 bg-[#FFFDF8] px-3 py-2 shadow-inner">
                <div className="flex items-center gap-2 text-sm text-[#5B0E1E] font-medium pl-1">
                  <Users className="w-4 h-4 text-[#B08620]" />
                  <span>{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/60 bg-[#FAF6EE] text-[#5B0E1E] hover:bg-[#F1E8D6]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-7 text-center font-ui font-bold text-[#5B0E1E] tabular-nums">
                    {guests}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/60 bg-[#5B0E1E] text-[#F3DF9B] hover:bg-[#741528]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Event Checklist */}
            <div>
              <span className="block font-ui text-xs font-semibold tracking-wider uppercase text-[#5B0E1E] mb-2">
                Select Events / પ્રસંગો પસંદ કરો
              </span>
              <div className="space-y-2.5">
                {EVENT_OPTIONS.map((ev) => {
                  const checked = selectedEvents.includes(ev.id);
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => toggleEvent(ev.id)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                        checked
                          ? 'border-[#5B0E1E] bg-[#5B0E1E]/[0.06] shadow-sm'
                          : 'border-[#D4AF37]/40 bg-[#FFFDF8]/70 hover:border-[#D4AF37]'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          checked
                            ? 'border-[#5B0E1E] bg-[#5B0E1E] text-[#F3DF9B]'
                            : 'border-[#B08620]/60 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-guj-serif text-sm font-bold text-[#5B0E1E] leading-tight">
                          {ev.guj}{' '}
                          <span className="font-ui text-xs font-normal text-[#7B4B20]">
                            • {ev.label}
                          </span>
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#D4AF37]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#7C5B0B]">
                        {ev.date}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Blessing Message */}
            <div>
              <label
                htmlFor="rsvp-blessing"
                className="block font-ui text-xs font-semibold tracking-wider uppercase text-[#5B0E1E] mb-1.5"
              >
                Wishes &amp; Blessings (Optional)
              </label>
              <textarea
                id="rsvp-blessing"
                rows={2}
                value={blessing}
                onChange={(e) => setBlessing(e.target.value)}
                placeholder="Write your blessings for Divyesh & Vriti..."
                className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFDF8] px-4 py-2.5 text-sm text-[#3A151B] placeholder:text-[#9C7B7E] shadow-inner focus:border-[#5B0E1E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 resize-none"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700 font-medium">
                {error}
              </p>
            )}

            {/* Submit via WhatsApp */}
            <motion.button
              type="submit"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#15803D] px-6 py-4 font-ui text-sm font-bold tracking-wide text-white shadow-[0_12px_26px_rgba(21,128,61,0.34),inset_0_1px_0_rgba(255,255,255,0.28)]"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Submit via WhatsApp</span>
            </motion.button>
          </form>

          {/* Utility Buttons: Add to Calendar & Share Invitation */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <motion.button
              type="button"
              onClick={() => {
                downloadAllEventsIcs();
                showToast('All 4 events saved as .ics calendar file 📅');
              }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/70 bg-[#5B0E1E] px-4 py-3 font-ui text-xs font-semibold tracking-wider uppercase text-[#F3DF9B] shadow-md hover:bg-[#741528]"
            >
              <CalendarPlus className="w-4 h-4" />
              Add to Calendar
            </motion.button>

            <motion.button
              type="button"
              onClick={handleShare}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#B08620]/65 bg-gradient-to-r from-[#F3DF9B] via-[#E5C153] to-[#F3DF9B] px-4 py-3 font-ui text-xs font-bold tracking-wider uppercase text-[#3B0712] shadow-md"
            >
              <Share2 className="w-4 h-4" />
              Share Invitation
            </motion.button>
          </div>
        </motion.div>

        {/* FINAL BLESSING FOOTER */}
        <footer className="mt-14 text-center px-2">
          <GaneshaIcon className="w-12 h-12 mx-auto mb-3 opacity-90" />
          <p className="font-guj-serif text-lg sm:text-xl font-bold leading-[1.9] text-[#5B0E1E]">
            તમામ પ્રસંગોએ પધારી નવદંપતીને આશીર્વાદ આપવા સ્નેહભર્યું આમંત્રણ.
          </p>
          <GoldDivider className="my-5" tone="maroon" />
          <p className="font-guj-serif text-xl font-bold text-[#5B0E1E]">
            ચિ. દિવ્યેશ{' '}
            <span className="font-script text-3xl text-[#B08620] px-1 font-normal">
              weds
            </span>{' '}
            ચિ. વિર્તિ
          </p>
          <p className="mt-1 font-royal text-[10px] tracking-[0.28em] uppercase text-[#9A7418]">
            24 • 25 • 26 January 2027 • Ahmedabad
          </p>

          <button
            type="button"
            onClick={onReplayEnvelope}
            className="mt-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#FFFDF8] px-4 py-2 text-[11px] font-ui font-semibold text-[#5B0E1E] shadow-sm hover:bg-[#F3DF9B]/30"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay Palace Doors
          </button>
        </footer>
      </div>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D4AF37]/80 bg-[#3B0712]/95 px-5 py-2.5 text-xs font-ui font-medium text-[#F3DF9B] shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
