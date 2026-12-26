import { useState } from 'react';
import { Check, Copy, ExternalLink, Send, Sparkles } from 'lucide-react';
import {
  ALL_INVITE_EVENTS,
  INVITE_EVENT_META,
  buildInviteUrl,
  type InviteEventId,
} from '../utils/inviteConfig';

export function InviteBuilder() {
  const [selected, setSelected] = useState<InviteEventId[]>(ALL_INVITE_EVENTS);
  const [copied, setCopied] = useState(false);

  const toggleEvent = (id: InviteEventId) => {
    setSelected((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least 1 event selected
        return prev.filter((item) => item !== id);
      }
      return ALL_INVITE_EVENTS.filter((item) => item === id || prev.includes(item));
    });
    setCopied(false);
  };

  const applyPreset = (events: InviteEventId[]) => {
    setSelected(events);
    setCopied(false);
  };

  const inviteUrl = buildInviteUrl(selected);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement('input');
      input.value = inviteUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `॥ શ્રી ગણેશાય નમઃ ॥\nYou are cordially invited to the wedding celebrations of Divyesh & Vriti.\n\nOpen your digital E-Kankotri:\n${inviteUrl}`
  )}`;

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(ellipse_at_top,#4A0A18_0%,#24050C_60%,#140206_100%)] px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-[430px] rounded-2xl border border-[#D4AF37]/45 bg-[#FAF4EC] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] text-[#4A1C24]">
        <div className="text-center mb-5">
          <p className="font-royal text-[10px] tracking-[0.28em] uppercase text-[#8E2440]/80 font-semibold flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#B68438]" />
            Private Link Builder
          </p>
          <h1 className="mt-1 font-guj-serif text-xl font-bold text-[#7A1C33]">
            ॥ કસ્ટમ આમંત્રણ લિંક ॥
          </h1>
          <p className="mt-1 text-xs text-[#6D3B32]/80">
            Select which ceremonies to include. Both the invitation pages and RSVP options will update automatically.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            type="button"
            onClick={() => applyPreset(['sangeet', 'manglik', 'haldi', 'wedding'])}
            className="rounded-lg border border-[#C59B5F]/50 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-[#6D3B32] hover:bg-[#F3E6D3] transition cursor-pointer"
          >
            All Events
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['sangeet', 'manglik', 'wedding'])}
            className="rounded-lg border border-[#C59B5F]/50 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-[#6D3B32] hover:bg-[#F3E6D3] transition cursor-pointer"
          >
            Without Haldi
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['manglik', 'haldi', 'wedding'])}
            className="rounded-lg border border-[#C59B5F]/50 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-[#6D3B32] hover:bg-[#F3E6D3] transition cursor-pointer"
          >
            Without Sangeet
          </button>
          <button
            type="button"
            onClick={() => applyPreset(['wedding'])}
            className="rounded-lg border border-[#C59B5F]/50 bg-white/80 px-2.5 py-1.5 text-[11px] font-semibold text-[#6D3B32] hover:bg-[#F3E6D3] transition cursor-pointer"
          >
            Wedding Only
          </button>
        </div>

        {/* Event Checkboxes */}
        <div className="space-y-2.5 mb-5">
          {INVITE_EVENT_META.map((ev) => {
            const checked = selected.includes(ev.id);
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => toggleEvent(ev.id)}
                className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                  checked
                    ? 'border-[#8E2440] bg-[#8E2440]/10 shadow-sm'
                    : 'border-[#C59B5F]/40 bg-white/60 opacity-70'
                }`}
              >
                <div>
                  <p className="font-guj-serif text-sm font-bold text-[#7A1C33]">{ev.guj}</p>
                  <p className="text-[11px] font-medium text-[#6D3B32]/85">{ev.label}</p>
                </div>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                    checked
                      ? 'border-[#8E2440] bg-[#8E2440] text-white'
                      : 'border-[#C59B5F] bg-white'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Generated Link */}
        <div className="rounded-xl border border-[#C59B5F]/60 bg-white p-3 mb-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8E2440]/75 mb-1">
            Generated Invite Link
          </p>
          <p className="text-xs font-mono text-[#4A1C24] break-all select-all">{inviteUrl}</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8E2440] to-[#6B152C] px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:opacity-95 transition cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Link Copied!' : 'Copy Invite Link'}
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#15803D] bg-[#15803D]/10 px-3 py-2 text-xs font-semibold text-[#15803D] hover:bg-[#15803D]/15 transition"
            >
              <Send className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href={inviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#C59B5F] bg-white px-3 py-2 text-xs font-semibold text-[#6D3B32] hover:bg-[#F3E6D3] transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Preview
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
